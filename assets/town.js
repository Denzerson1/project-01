import { r as React, j as jsx, a as asset } from "./index-DSwxsKp-.js";
import {
  u as useGLTF,
  I as InstancedMesh,
  b as Object3D,
  d as Color,
  bh as Sphere,
  X as Standard,
  bf as CanvasTexture,
  R as Repeat,
  S as SRGB,
  Y as DoubleSide,
} from "./OrbitControls-CEAfwZsD.js";

let facades;
function streetFacade() {
  if (facades) return facades;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d");
  const rect = (color, x, y, w, h) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  rect("#e7e0d4", 0, 0, 512, 512);
  rect("#c4bbac", 0, 0, 512, 7);
  rect("#fcf6ed", 0, 7, 512, 5);
  rect("#c9bfaf", 141, 88, 242, 331);
  rect("#f4efe7", 137, 81, 238, 330);
  rect("#817c74", 150, 93, 212, 303);
  const glass = ctx.createLinearGradient(0, 94, 0, 390);
  glass.addColorStop(0, "#677584");
  glass.addColorStop(0.58, "#8897a4");
  glass.addColorStop(1, "#495360");
  rect(glass, 157, 101, 198, 292);
  rect("#29374c40", 157, 101, 198, 18);
  rect("#29374c40", 157, 101, 10, 292);
  rect("#eee8dc", 252, 101, 8, 292);
  rect("#eee8dc", 153, 184, 207, 9);
  rect("#b3a998", 129, 413, 255, 12);
  rect("#fffaf3", 126, 400, 260, 14);
  const recess = ctx.createLinearGradient(0, 100, 0, 162);
  recess.addColorStop(0, "#202a3877");
  recess.addColorStop(1, "#202a3800");
  rect(recess, 157, 101, 198, 62);
  const shadow = ctx.createLinearGradient(0, 414, 0, 451);
  shadow.addColorStop(0, "#4b433c44");
  shadow.addColorStop(1, "#4b433c00");
  rect(shadow, 132, 414, 250, 37);
  facades = new CanvasTexture(canvas);
  facades.colorSpace = SRGB;
  facades.wrapS = facades.wrapT = Repeat;
  facades.anisotropy = 4;
  return facades;
}

// Vegetated patches sampled from basemap.at orthophotos, outside surveyed building footprints.
// These are illustrative canopies, not measured tree heights.
const canopy = [
  [-27.6, 22.4, 3.3],
  [-18.2, 21.6, 3.2],
  [-2.6, 18.5, 3.4],
  [-11.6, 22.9, 3.3],
  [-38.7, 35, 2.7],
  [-7.7, 30, 3.3],
  [-2.2, 31.7, 3.3],
  [-29.1, 47.1, 3.2],
  [13.1, -37.6, 3.3],
  [18.2, -31.7, 3.3],
  [39.6, -35.3, 3.2],
  [52.4, -30.2, 3.3],
  [50.6, 15.4, 3.3],
  [27.5, 29.6, 3.2],
  [22.1, 36.3, 3],
  [31.5, 34.2, 2.6],
  [41.9, 38.5, 3],
];
function greenery() {
  const count = 64;
  const group = new InstancedMesh(
    new Sphere(1, 6, 4),
    new Standard({ roughness: 1 }),
    canopy.length * (count + 1),
  );
  const object = new Object3D(),
    color = new Color();
  let seed = 139,
    index = 0;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const add = () => {
    object.updateMatrix();
    group.setMatrixAt(index, object.matrix);
    group.setColorAt(index++, color);
  };
  for (const [x, z, r] of canopy) {
    const height = r * (1.4 + random() * 0.72);
    object.position.set(x, height / 2 - 0.6, z);
    object.scale.set(0.2, height / 2 + 0.5, 0.2);
    color.set("#5f523a");
    add();
    for (let i = 0; i < count; i++) {
      const a = i * 2.4,
        vertical = random() * 2 - 1;
      const radius = r * Math.sqrt(1 - vertical * vertical) * Math.sqrt(random()) * 0.84;
      object.position.set(
        x + Math.cos(a) * radius,
        height + vertical * r * 0.92,
        z + Math.sin(a) * radius,
      );
      object.scale.setScalar(r * (0.21 + random() * 0.18));
      color.setHSL(
        0.21 + random() * 0.055,
        0.23 + random() * 0.1,
        0.085 + random() * 0.062 + vertical * 0.04,
      );
      add();
    }
  }
  group.name = "courtyard-canopies";
  group.castShadow = group.receiveShadow = true;
  group.raycast = () => {};
  return group;
}

// Survey geometry is in the same frame as the exterior. No network map requests at runtime.
function finishTown(scene) {
  if (scene.userData.fitted) return scene;
  const colors = { street: "#f6f7fa", plain: "#e5dfd9", roof: "#8f7770", streetbed: "#63676c" };
  scene.traverse((m) => {
    if (!m.isMesh || m.userData.finished) return;
    m.userData.finished = true;
    // Both the depth/normal pass and the lighting pass need hard edges at roof ridges.
    if (!m.geometry.attributes.normal) {
      m.geometry = m.geometry.toNonIndexed();
      m.geometry.computeVertexNormals();
    }
    m.material = new Standard({
      color: colors[m.name],
      side: DoubleSide,
      flatShading: true,
      vertexColors: true,
      map: m.name === "street" ? streetFacade() : null,
      roughness: 0.89,
    });
    m.castShadow = m.name !== "streetbed";
    m.receiveShadow = true;
    m.raycast = () => {};
  });
  scene.add(greenery());
  scene.userData.fitted = true;
  return scene;
}

// Loaded on demand, with a separate scene instance for each canvas.
export default function Town({ position, onShown }) {
  const town = useGLTF(asset("models/hernals.glb"));
  const scene = React.useMemo(() => finishTown(town.scene).clone(true), [town]);
  React.useEffect(() => {
    onShown();
    return onShown;
  }, [scene, onShown]);
  return jsx.jsx("primitive", { object: scene, position });
}
