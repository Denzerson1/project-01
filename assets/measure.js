import { r as React } from "./index-DSwxsKp-.js";
import {
  a as useThree,
  c as useFrame,
  bk as Raycaster,
  V as Vector3,
} from "./OrbitControls-CEAfwZsD.js";

const h = (...args) => React.createElement(...args);
const metres = (value, unit = "m") =>
  value.toLocaleString("de-AT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " " + unit;

export function useTools() {
  const [points, setPoints] = React.useState(null);
  const [immersive, setImmersive] = React.useState(false);
  const [labels, setLabels] = React.useState(true);
  const overlay = React.useRef(null);
  const root = React.useRef(null);
  const native = React.useRef(false);
  function exit() {
    setImmersive(false);
    if (document.fullscreenElement === root.current) document.exitFullscreen().catch(() => {});
  }
  function toggle() {
    if (immersive) return exit();
    setPoints(null);
    setImmersive(true);
    // Keep an uncluttered in-page view on phones without the Fullscreen API.
    root.current.requestFullscreen?.().catch(() => {});
  }
  React.useEffect(() => {
    function changed() {
      if (native.current && !document.fullscreenElement) setImmersive(false);
      native.current = document.fullscreenElement === root.current;
    }
    document.addEventListener("fullscreenchange", changed);
    return () => document.removeEventListener("fullscreenchange", changed);
  }, []);
  return { root, points, setPoints, immersive, toggle, exit, labels, setLabels, overlay };
}

export function ToolButtons({ tools: t, closeSun }) {
  const measuring = !!t.points;
  const icon = (path) =>
    h(
      "svg",
      {
        width: 18,
        height: 18,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.75,
        strokeLinejoin: "round",
        "aria-hidden": true,
      },
      h("path", { d: path }),
    );
  return h(
    React.Fragment,
    null,
    h(
      "button",
      {
        className: "tool measure-toggle",
        "aria-pressed": measuring,
        onClick: () => {
          closeSun();
          t.setPoints(measuring ? null : []);
        },
      },
      icon("M2 16L16 2l6 6L8 22z M6 12l3 3m0-6 2 2m1-5 3 3"),
      "Messen",
    ),
    h(
      "button",
      {
        className: "tool icon-tool",
        title: "Raumnamen",
        "aria-label": "Raumnamen",
        "aria-pressed": t.labels,
        onClick: () => t.setLabels(!t.labels),
      },
      icon("M3 4h11l8 8-10 10-9-9z M7 8h2v2H7z"),
    ),
    h(
      "button",
      {
        className: "tool icon-tool fullscreen",
        title: "Vollbild",
        "aria-label": t.immersive ? "Vollbild beenden" : "Vollbild",
        onClick: t.toggle,
      },
      icon(t.immersive ? "M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6" : "M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"),
    ),
  );
}

// Project onto the selected surface, so vertical and sloping faces keep their full area.
function measureArea(points) {
  const offsets = points.map((p) => p.clone().sub(points[0]));
  const longest = (a, b) => (a.lengthSq() > b.lengthSq() ? a : b);
  const axis = offsets.reduce(longest).clone().normalize();
  const across = offsets.map((v) => new Vector3().crossVectors(axis, v));
  const normal = across.reduce(longest);
  if (normal.length() < 0.001) return { error: "Ecke außerhalb der Linie wählen" };
  normal.normalize();
  // Allow for small offsets in the model's plaster and flooring.
  if (offsets.some((v) => Math.abs(v.dot(normal)) > 0.015))
    return { error: "Punkte auf derselben Ebene wählen" };

  const up = new Vector3().crossVectors(normal, axis);
  const flat = offsets.map((v) => ({ x: v.dot(axis), y: v.dot(up) }));
  const count = flat.length;
  const side = (a, b, p) => (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
  let twiceArea = 0,
    perimeter = 0;
  for (let i = 0; i < count; i++) {
    const a = flat[i],
      b = flat[(i + 1) % count];
    twiceArea += a.x * b.y - a.y * b.x;
    perimeter += Math.hypot(b.x - a.x, b.y - a.y);
    // Crossing edges would cancel parts of the signed area.
    for (let j = i + 2; j < count; j++) {
      if (i === 0 && j === count - 1) continue;
      const c = flat[j],
        d = flat[(j + 1) % count];
      if (side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0)
        return { error: "Umriss kreuzt sich" };
    }
  }
  return { area: Math.abs(twiceArea) / 2, perimeter };
}

export function Ruler({ tools }) {
  const { points, setPoints } = tools;
  const [a, b] = points;
  const surface = React.useMemo(() => (points.length > 2 ? measureArea(points) : null), [points]);
  let result = a ? "Endpunkt wählen" : "Startpunkt wählen";
  let detail = "Punkt am Modell antippen · Ziehen zum Drehen";
  if (surface?.error) {
    result = surface.error;
    detail = "Letzten Punkt zurücknehmen";
  } else if (surface) {
    result = "ca. " + metres(surface.area, "m²");
    detail = "Umfang " + metres(surface.perimeter) + " · " + points.length + "\u00a0Punkte";
  } else if (b) {
    result = "ca. " + metres(a.distanceTo(b));
    const height = Math.abs(a.y - b.y);
    detail =
      height > 0.01
        ? "Horizontal " + metres(Math.hypot(a.x - b.x, a.z - b.z)) + " · Höhe " + metres(height)
        : "Modellmaß · unverbindlich";
  }
  return h(
    React.Fragment,
    null,
    h(
      "svg",
      { className: "ruler", ref: tools.overlay, "aria-hidden": true },
      h("polyline", { className: "outline" }),
      h("polyline", { className: surface?.error ? "invalid" : surface ? "area" : "" }),
      points.map((_, i) => h("circle", { key: i, r: 6 })),
    ),
    h(
      "div",
      { className: "ruler-card" },
      h(
        "div",
        { "aria-live": "polite" },
        h("b", null, result),
        h("small", null, detail),
        b && !surface && h("small", null, "Für m² weitere Ecken antippen"),
      ),
      a && h("button", { onClick: () => setPoints([]) }, "Neu"),
      b &&
        h(
          "button",
          {
            title: "Letzten Punkt entfernen",
            "aria-label": "Letzten Punkt entfernen",
            onClick: () => setPoints(points.slice(0, -1)),
          },
          h(
            "svg",
            {
              width: 18,
              height: 18,
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: 2,
              "aria-hidden": true,
            },
            h("path", { d: "M9 4 3 10l6 6M3 10h12a6 6 0 0 1 0 12h-4" }),
          ),
        ),
      h("button", { onClick: () => setPoints(null), "aria-label": "Messung beenden" }, "×"),
    ),
  );
}

// Points stay in world space. Only update the SVG projection on a rendered frame.
export function MeasureScene({ tools, architecture }) {
  const { gl, camera, scene, invalidate } = useThree();
  const projector = React.useMemo(() => new Vector3(), []);
  const { points, setPoints, overlay } = tools;
  React.useEffect(() => {
    const canvas = gl.domElement,
      ray = new Raycaster();
    let start = null;
    function down(e) {
      start = e.isPrimary && e.button === 0 ? [e.pointerId, e.clientX, e.clientY] : null;
    }
    function up(e) {
      if (
        !start ||
        e.pointerId !== start[0] ||
        Math.hypot(e.clientX - start[1], e.clientY - start[2]) > 5
      )
        return;
      start = null;
      const rect = canvas.getBoundingClientRect();
      ray.setFromCamera(
        {
          x: (2 * (e.clientX - rect.left)) / rect.width - 1,
          y: 1 - (2 * (e.clientY - rect.top)) / rect.height,
        },
        camera,
      );
      const surfaces = [];
      const collect = (obj) => {
        if (obj.isMesh && !obj.isInstancedMesh && !/-glass/.test(obj.name)) surfaces.push(obj);
      };
      architecture.traverseVisible(collect);
      scene.getObjectByName("furnishings")?.traverseVisible(collect);
      const hit = ray.intersectObjects(surfaces, false)[0];
      if (hit)
        setPoints((prev) => {
          if (!prev || prev.some((p) => p.distanceTo(hit.point) < 0.005)) return prev;
          return [...prev, hit.point];
        });
    }
    canvas.addEventListener("pointerdown", down, true);
    canvas.addEventListener("pointerup", up, true);
    return () => {
      canvas.removeEventListener("pointerdown", down, true);
      canvas.removeEventListener("pointerup", up, true);
    };
  }, [gl, camera, scene, architecture, setPoints]);
  React.useLayoutEffect(() => {
    invalidate();
  }, [invalidate, points]);
  useFrame(({ size }) => {
    if (!overlay.current) return;
    const elements = overlay.current.children;
    camera.updateMatrixWorld();
    const projected = [];
    for (let i = 0; i < points.length; i++) {
      const dot = elements[2 + i];
      if (!dot) return;
      projector.copy(points[i]).project(camera);
      const visible = Math.abs(projector.z) < 1;
      dot.style.display = visible ? "" : "none";
      if (!visible) continue;
      const x = ((1 + projector.x) * size.width) / 2,
        y = ((1 - projector.y) * size.height) / 2;
      dot.setAttribute("cx", x);
      dot.setAttribute("cy", y);
      projected.push(x + "," + y);
    }
    const visible = projected.length === points.length && points.length >= 2;
    if (points.length > 2) projected.push(projected[0]);
    const coords = visible ? projected.join(" ") : "";
    elements[0].setAttribute("points", coords);
    elements[1].setAttribute("points", coords);
  });
  return null;
}
