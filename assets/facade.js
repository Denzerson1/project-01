import { q as Geometry, t as Attribute, f as Mesh } from "./OrbitControls-CEAfwZsD.js";

// Coordinates are metres in building.glb. Only adjust exterior cladding, never apartment floors.
const rimHeights = [
  [2.85, 3],
  [5.77, 5.85],
  [8.62, 8.7],
  [11.47, 11.55],
];
const prepared = new WeakSet();

export function finishFacade(scene, unit, info) {
  if (prepared.has(scene)) return;
  prepared.add(scene);
  const core = scene.getObjectByName("core-facade");
  const [offsetX, offsetY, offsetZ] = info
    ? [info.origin[0], info.levels[0].above ?? 0, -info.origin[1]]
    : [0, 0, 0];
  const cladding = unit ? /^L\d+-facade(_lid)?$/ : /^(core|top-\d+)-facade(_lid|_cover)?$/;
  scene.traverse((mesh) => {
    if (!mesh.isMesh || !cladding.test(mesh.name)) return;
    if (unit && !mesh.name.endsWith("_lid") && unit !== "top-17" && unit !== "top-19") return;
    const { position: pos, uv, normal } = mesh.geometry.attributes;
    const id = unit ?? mesh.name.slice(0, 6);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) + offsetX,
        y = pos.getY(i) + offsetY,
        z = pos.getZ(i) + offsetZ;
      // Match the two dormer corners in both the building and the local apartment coordinates.
      if (mesh.name === "core-facade_cover") {
        if (y > 11.5 && z > 11.98 && x > 2.6 && x < 15.6) pos.setZ(i, 12);
        continue;
      }
      if ((id === "top-17" || id === "top-19") && Math.abs(z - 12) < 0.001) {
        const corner = id === "top-17" ? 3.855 : 14.47561;
        if (Math.abs(x - corner) < 0.001) pos.setXYZ(i, corner - offsetX, y - offsetY, 12 - offsetZ);
      }
      // Join the panels of the long courtyard wall in the same plane on every floor.
      if (mesh === core && x >= 7.94 && x <= 11.46 && Math.abs(z - 11.995) < 0.016) {
        pos.setZ(i, 11.995 - offsetZ);
        if (y >= 11.35) {
          if (Math.abs(x - 8.345) < 0.009) pos.setX(i, 8.345);
          if (Math.abs(x - 10.068) < 0.009) {
            pos.setX(i, 10.068);
            // Skip the old joint shadow in the 2048 px baked light map.
            if (x < 10.068 && uv && normal?.getZ(i) > 0.99) uv.setX(i, uv.getX(i) - 1.5 / 2048);
          }
        }
      }
      // The courtyard wing stops at 2.42 m. Fit only the lower edge of the apron to
      // the walls below, leaving the window reveals and overlapping corners intact.
      if (!unit && (id === "top-09" || id === "top-10") && z < 24.49) {
        if (Math.abs(y - 2.65) < 0.001) {
          pos.setY(i, 2.42);
          if (Math.abs(x - 5.415) < 0.001) pos.setX(i, z < 17.34 ? 5.42 : 5.425);
          // Top 03's garden wall runs slightly diagonally under the rounded corner.
          if (Math.abs(x - 15.58) < 0.01 && z < 17.32) pos.setX(i, 15.5719 - (z - 15) * 0.00172);
        }
      } else if (mesh !== core && z < 14.6 && (!unit || mesh.name.endsWith("_lid"))) {
        for (const [rim, slab] of rimHeights) {
          if (Math.abs(y - rim) < 0.001) pos.setY(i, slab - offsetY);
        }
      }
    }
    pos.needsUpdate = true;
    mesh.geometry.computeBoundingSphere();
    mesh.geometry.computeBoundingBox();
  });
  if (!core) return;

  // The simplified neighbouring flats have doors but no reveals between wall and door frame.
  for (const [id, left, right] of [
    ["10", 8.765, 9.87],
    ["09", 11.14, 12.245],
  ]) {
    const xyz = [];
    function face(a, b, c, d) {
      xyz.push(...a, ...b, ...c, ...a, ...c, ...d);
    }
    const front = 14.999,
      back = 15.227,
      sill = 2.848,
      head = 4.951;
    face([left, sill, front], [left, head, front], [left, head, back], [left, sill, back]);
    face([right, sill, back], [right, head, back], [right, head, front], [right, sill, front]);
    face([left, head, front], [right, head, front], [right, head, back], [left, head, back]);
    face([left, sill, back], [right, sill, back], [right, sill, front], [left, sill, front]);
    const geometry = new Geometry();
    geometry.setAttribute("position", new Attribute(new Float32Array(xyz), 3));
    geometry.computeVertexNormals();
    const reveals = new Mesh(geometry, core.material);
    reveals.name = "top-" + id + "-facade-reveals";
    scene.add(reveals);
  }
}

// Dormer shells close the ends of the building outdoors. Inside the lofts the
// apartment's own window and ceiling geometry must remain unobstructed.
export function showExterior(scene, id, indoors) {
  const useCover = !indoors || (id !== "top-17" && id !== "top-19");
  scene.traverse((mesh) => {
    if (mesh.isMesh)
      mesh.visible =
        !mesh.name.startsWith(id + "-") &&
        ((useCover && mesh.name === "core-facade_cover") || !/_(back|skin|cover)$/.test(mesh.name));
  });
}
