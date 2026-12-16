

// FLORAVIE
import { r as n, j as t, s as oe, a as X } from "./index-DSwxsKp-.js";
import { finishFacade } from "./facade.js";
import {
  C as ie,
  N as re,
  P as ce,
  u as le,
  a as Y,
  B as ue,
  V as z,
  b as K,
  M as Q,
  c as de,
  D as me,
  d as V,
  G as pe,
  e as fe,
  f as he,
  O as xe,
} from "./OrbitControls-CEAfwZsD.js";
import {
  Town,
  S as G,
  u as ge,
  d as Me,
  s as ye,
  c as C,
  a as be,
  b as je,
  t as we,
  e as ve,
  f as Se,
  H as Ee,
  O as ke,
} from "./Viewer-ClDr4nWs.js";
const R = new URLSearchParams(window.location.search),
  D = typeof matchMedia < "u" && matchMedia("(pointer: coarse)").matches,
  ee = typeof matchMedia < "u" && matchMedia("(prefers-reduced-motion: reduce)").matches,
  Pe = (c) => 1 - Math.pow(1 - c, 3),
  H = new V("#E8C468"),
  te = new V("#ffffff"),
  ze = new V("#ffcf8f"),
  Z = (c) => /^top-\d+/.exec(c)?.[0] ?? null;
function Ne({ context, sun: c, shown: p, selected: M, hovered: k, onHover: y, onPick: W, lite: _ }) {
  const A = le(X("models/building.glb")),
    { camera: f, size: d, invalidate: i, gl: P, advance: L } = Y(),
    U = n.useRef(null),
    u = n.useMemo(() => be(c.elevation), [c]),
    w = n.useMemo(() => {
      finishFacade(A.scene);
      const e = A.scene.clone(!0),
        a = new Map(),
        s = new Map(),
        r = [];
      e.traverse((x) => {
        const m = x;
        if (!m.isMesh) return;
        m.visible = !0;
        const O = m.material.clone();
        if (((m.material = O), /-pane/.test(m.name))) r.push(O);
        else {
          const v = Z(m.name);
          v && a.set(v, [...(a.get(v) ?? []), O]),
            v &&
              !/_back$|_skin$|_cover$|-rail|-plant|-pot|-soil/.test(m.name) &&
              s.set(v, [...(s.get(v) ?? []), m]);
        }
      }),
        je(e),
        we(e, 0.3);
      const j = new ue();
      return (
        e.traverse((x) => {
          x.isMesh && !/-(lawn|paving|shadow)_cover$/.test(x.name) && j.expandByObject(x);
        }),
        {
          root: e,
          parts: a,
          panes: r,
          bodies: s,
          box: j,
          centre: j.getCenter(new z()),
          round: j.getSize(new z()).length() / 2,
        }
      );
    }, [A.scene]),
    { root: S, parts: N, panes: T, bodies: o, box: h, centre: l, round: b } = w,
    E = ve();
  n.useEffect(() => Se(S, X("models/building-light.webp"), E), [S, E]), n.useEffect(E, [E, S, p]);
  const $ = n.useMemo(() => {
      const e = new z(-0.56, 0.4, -0.72).normalize(),
        a = new z().crossVectors(e, K.DEFAULT_UP).normalize().negate(),
        s = new z().crossVectors(e, a).normalize().negate(),
        r = Math.tan(Q.degToRad(32 / 2)) * 0.74,
        j = Math.tan(Q.degToRad(32 / 2)) * (d.width / d.height) * 0.86;
      let x = 0;
      for (const m of [h.min.x, h.max.x])
        for (const O of [h.min.y, h.max.y])
          for (const v of [h.min.z, h.max.z]) {
            const F = new z(m, O, v).sub(l);
            x = Math.max(x, Math.abs(F.dot(a)) / j + F.dot(e), Math.abs(F.dot(s)) / r + F.dot(e));
          }
      return e.multiplyScalar(x).add(l);
    }, [h, l, Math.round((d.width / d.height) * 4)]),
    B = n.useRef(null),
    q = n.useRef({ at: 0, to: 0 });
  n.useEffect(() => {
    (q.current.to = M && d.width > 900 ? 215 : 0), i();
  }, [M, d.width, i]),
    n.useEffect(() => {
      p &&
        (f.position.copy($),
        f.lookAt(l),
        (B.current = ee || R.get("still") !== null ? null : { t: 0 }),
        i());
    }, [p, $, f, l, i]),
    de((e, a) => {
      const s = q.current;
      if (Math.abs(s.to - s.at) > 0.4 || (s.at && f.view?.fullWidth !== d.width)) {
        (s.at = ee ? s.to : s.at + (s.to - s.at) * (1 - Math.exp(-Math.min(a, 0.05) * 7))),
          Math.abs(s.to - s.at) <= 0.4 && (s.at = s.to);
        const m = f;
        s.at ? m.setViewOffset(d.width, d.height, s.at, 0, d.width, d.height) : m.clearViewOffset(), i();
      }
      const r = B.current;
      if (!r) return;
      r.t = Math.min(1, r.t + Math.min(a, 0.05) / 1.6);
      const j = 1 - Pe(r.t),
        x = $.clone()
          .sub(l)
          .applyAxisAngle(K.DEFAULT_UP, -0.55 * j)
          .multiplyScalar(1 + 0.22 * j);
      f.position.copy(l).add(x), f.lookAt(l), r.t >= 1 && ((B.current = null), U.current?.update()), i();
    });
  const g = n.useMemo(() => {
    const e = new me("#fff1dd", 3);
    return (
      (e.castShadow = !0),
      e.shadow.mapSize.setScalar(D ? 2048 : 4096),
      (e.shadow.bias = -5e-4),
      (e.shadow.normalBias = 0.05),
      (e.shadow.radius = 4),
      (e.shadow.autoUpdate = !1),
      e
    );
  }, []);
  n.useLayoutEffect(() => {
    const e = c.direction.clone();
    (e.y = Math.max(e.y, 0.06)),
      g.position.copy(l).addScaledVector(e.normalize(), 90),
      g.target.position.copy(l),
      g.target.updateMatrixWorld(),
      g.color.copy(u.sunColor),
      (g.intensity = u.sunIntensity);
    const a = g.shadow.camera;
    (a.left = a.bottom = -b * 1.5),
      (a.right = a.top = b * 1.5),
      (a.near = 1),
      (a.far = 200),
      a.updateProjectionMatrix(),
      (g.shadow.needsUpdate = !0);
    for (const s of T) s.emissive.copy(ze), (s.emissiveIntensity = (1 - u.day) * 0.9);
    i();
  }, [g, c, u, l, b, T, i]);
  const { scene: J } = Y();
  n.useEffect(() => {
    J.environmentIntensity = 0.3;
  }, [J]),
    n.useEffect(() => {
      for (const [e, a] of N) {
        const s = e === M ? H : e === k ? te : null;
        for (const r of a)
          r.emissive.copy(s ?? te), (r.emissiveIntensity = s === H ? 0.6 : s ? 0.16 : 0);
      }
      i();
    }, [N, M, k, i]);
  const I = n.useMemo(() => {
    const e = new pe(),
      a = new fe({
        color: H,
        transparent: !0,
        opacity: 0.2,
        depthTest: !1,
        depthWrite: !1,
        toneMapped: !1,
      });
    for (const s of (M && o.get(M)) || []) {
      const r = new he(s.geometry, a);
      s.updateWorldMatrix(!0, !1),
        r.applyMatrix4(s.matrixWorld),
        (r.renderOrder = 20),
        (r.raycast = () => {}),
        e.add(r);
    }
    return e;
  }, [o, M]);
  n.useEffect(
    () => (
      i(),
      () => {
        const e = I.children[0];
        e && e.material.dispose();
      }
    ),
    [I, i],
  ),
    n.useEffect(() => {
      P.domElement.style.cursor = k ? "pointer" : "grab";
    }, [P, k]),
    n.useEffect(() => {}, [f, i, h, S, P, L]);
  const se = (e) => {
      e.stopPropagation(), !e.buttons && y(Z(e.object.name), e.clientX, e.clientY);
    },
    ne = (e) => {
      e.stopPropagation();
      const a = Z(e.object.name);
      a && e.delta < 5 && W(a);
    },
    ae = h.min.y + 0.1;
  const refresh = n.useCallback(() => {
    g.shadow.needsUpdate = true;
    i();
  }, [g, i]);
  return t.jsxs(t.Fragment, {
    children: [
      t.jsx("primitive", {
        object: S,
        onPointerMove: se,
        onPointerOut: () => y(null, 0, 0),
        onClick: ne,
      }),
      t.jsx("primitive", { object: I }),
      context &&
        t.jsx(n.Suspense, {
          fallback: null,
          children: t.jsx(Town, { position: [0, 0, 0], onShown: refresh }),
        }),
      context &&
        t.jsxs("mesh", {
          "rotation-x": -Math.PI / 2,
          position: [0, -0.42, 0],
          receiveShadow: true,
          children: [
            t.jsx("circleGeometry", { args: [230, 48] }),
            t.jsx("meshStandardMaterial", { color: "#c9c5bb" }),
          ],
        }),
      t.jsx(Ee, { sun: c, seen: !1 }),
      t.jsx("hemisphereLight", {
        args: [u.skyColor.clone().lerp(new V("#fff3e2"), 0.6), "#dccfbd", 1.05 * u.skyIntensity],
      }),
      t.jsx("ambientLight", { intensity: 0.5 * (0.25 + 0.75 * u.day) }),
      t.jsx("primitive", { object: g }),
      t.jsx("primitive", { object: g.target }),
      t.jsxs("mesh", {
        "rotation-x": -Math.PI / 2,
        position: [l.x, ae, l.z],
        receiveShadow: !0,
        renderOrder: -1,
        children: [
          t.jsx("circleGeometry", { args: [b * 6, 72] }),
          t.jsx("shadowMaterial", { transparent: !0, opacity: 0.26 * (0.3 + 0.7 * u.day) }),
        ],
      }),
      t.jsx(xe, {
        ref: U,
        makeDefault: !0,
        target: l,
        enabled: p,
        enablePan: !1,
        enableDamping: !0,
        dampingFactor: 0.08,
        rotateSpeed: 0.6,
        zoomSpeed: 0.7,
        minDistance: b * 1.1,
        maxDistance: b * 6,
        minPolarAngle: 0.2,
        maxPolarAngle: 1.5,
      }),
      !D && !_ && t.jsx(ke, {}),
    ],
  });
}
function Ae({ context, setContext, data: c, shown: p, selected: M, onSelect: k }) {
  const [y, W] = n.useState(G.find((o) => o.id === R.get("season")) ?? G[0]),
    [_, A] = n.useState(Number(R.get("time")) || 900),
    [f, d] = n.useState(!1),
    [i, P] = n.useState(null),
    L = R.get("lite") !== null,
    U = ge(L),
    u = n.useMemo(() => Me(c.site, y), [c.site, y]),
    w = Math.min(u[1], Math.max(u[0], _)),
    S = n.useMemo(() => ye(c.site, y, w), [c.site, y, w]),
    N = n.useMemo(() => new Map(c.units.map((o) => [o.id, o])), [c.units]);
  n.useEffect(() => {
    p || P(null);
  }, [p]);
  const T = (o, h, l) => {
    const b = o ? N.get(o) : void 0;
    P((E) => (b ? { unit: b, x: h, y: l } : E && null));
  };
  return t.jsxs("div", {
    className: `house ${p ? "shown" : ""}`,
    "aria-hidden": !p,
    children: [
      t.jsx(ie, {
        shadows: { type: ce },
        frameloop: "demand",
        dpr: U,
        camera: { fov: 32, near: 0.5, far: 900 },
        gl: { antialias: !0, alpha: !0, toneMapping: re, toneMappingExposure: 0.95 },
        style: { pointerEvents: p ? "auto" : "none" },
        children: t.jsx(n.Suspense, {
          fallback: null,
          children: t.jsx(Ne, {
            context,
            sun: S,
            shown: p,
            selected: M,
            hovered: D ? null : (i?.unit.id ?? null),
            onHover: T,
            onPick: (o) => N.has(o) && k(o),
            lite: L,
          }),
        }),
      }),
      t.jsxs("div", {
        className: "house-tools",
        children: [
          t.jsx("button", {
            className: "tool",
            "aria-pressed": context,
            onClick: () => setContext(!context),
            children: "Umgebung",
          }),
          t.jsxs("button", {
            className: `tool ${f ? "on" : ""}`,
            "aria-expanded": f,
            onClick: () => d((o) => !o),
            children: [t.jsx("span", { className: "sun-dot", "aria-hidden": !0 }), "Sonne · ", C(w)],
          }),
          f &&
            t.jsxs("div", {
              className: "sun-card",
              children: [
                t.jsxs("label", {
                  htmlFor: "house-time",
                  children: [
                    t.jsx("span", { children: "Sonnenstand" }),
                    t.jsxs("b", { children: [C(w), " Uhr"] }),
                  ],
                }),
                t.jsx("input", {
                  id: "house-time",
                  type: "range",
                  min: u[0],
                  max: u[1],
                  step: 5,
                  value: w,
                  onChange: (o) => A(Number(o.target.value)),
                  "aria-valuetext": `${C(w)} Uhr`,
                }),
                t.jsxs("div", {
                  className: "sun-ends",
                  "aria-hidden": !0,
                  children: [t.jsx("span", { children: C(u[0]) }), t.jsx("span", { children: C(u[1]) })],
                }),
                t.jsx("div", {
                  className: "segment",
                  role: "group",
                  "aria-label": "Jahreszeit",
                  children: G.map((o) =>
                    t.jsx(
                      "button",
                      { className: o.id === y.id ? "on" : "", onClick: () => W(o), children: o.label },
                      o.id,
                    ),
                  ),
                }),
                t.jsxs("small", { children: [y.date, " · Sonnenstand für Blumengasse 31 berechnet"] }),
              ],
            }),
        ],
      }),
      t.jsx("p", {
        className: "house-hint",
        children: D
          ? "Ziehen zum Drehen · Wohnung antippen"
          : "Ziehen zum Drehen · Scrollen zum Zoomen · Wohnung anklicken",
      }),
      i &&
        p &&
        !D &&
        t.jsx("div", {
          className: "tip",
          style: { left: i.x, top: i.y },
          children: oe(i.unit, c.project),
        }),
    ],
  });
}
export { Ae as House };
