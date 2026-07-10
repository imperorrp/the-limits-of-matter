import { useEffect, useRef, useState } from "react";

type LatticeKind = "fcc" | "bcc" | "diamond" | "hcp";

const KINDS: { id: LatticeKind; label: string; note: string }[] = [
  { id: "fcc", label: "FCC", note: "Al, Cu, γ-Fe, many superalloy matrices" },
  { id: "bcc", label: "BCC", note: "α-Fe, many refractories at RT" },
  { id: "diamond", label: "Diamond cubic", note: "Si, Ge, diamond" },
  { id: "hcp", label: "HCP", note: "Ti, Mg, Zn (idealized)" },
];

function cellPositions(kind: LatticeKind): [number, number, number][] {
  const pts: [number, number, number][] = [];
  const add = (x: number, y: number, z: number) => pts.push([x, y, z]);

  if (kind === "fcc") {
    for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) add(x, y, z);
    add(0.5, 0.5, 0);
    add(0.5, 0.5, 1);
    add(0.5, 0, 0.5);
    add(0.5, 1, 0.5);
    add(0, 0.5, 0.5);
    add(1, 0.5, 0.5);
  } else if (kind === "bcc") {
    for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) add(x, y, z);
    add(0.5, 0.5, 0.5);
  } else if (kind === "diamond") {
    for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) add(x, y, z);
    add(0.5, 0.5, 0);
    add(0.5, 0.5, 1);
    add(0.5, 0, 0.5);
    add(0.5, 1, 0.5);
    add(0, 0.5, 0.5);
    add(1, 0.5, 0.5);
    const off = 0.25;
    add(off, off, off);
    add(off + 0.5, off + 0.5, off);
    add(off + 0.5, off, off + 0.5);
    add(off, off + 0.5, off + 0.5);
  } else {
    add(0, 0, 0);
    add(1, 0, 0);
    add(0.5, 0, Math.sqrt(3) / 2);
    add(0, 0.8, 0);
    add(1, 0.8, 0);
    add(0.5, 0.8, Math.sqrt(3) / 2);
  }
  return pts;
}

export default function LatticeViewer() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [kind, setKind] = useState<LatticeKind>("fcc");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const kindRef = useRef(kind);
  kindRef.current = kind;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let cancelled = false;
    let frame = 0;
    // cancelled flipped in cleanup below
    let renderer: { dispose: () => void; domElement: HTMLCanvasElement; setSize: (w: number, h: number) => void; setPixelRatio: (n: number) => void; render: (s: unknown, c: unknown) => void } | null = null;
    let rebuild: ((k: LatticeKind) => void) | null = null;
    let onResize: (() => void) | null = null;

    (async () => {
      try {
        const THREE = await import("three");
        if (cancelled || !mountRef.current) return;

        const el = mountRef.current;
        const w = el.clientWidth || 320;
        const h = 280;
        const dark =
          document.documentElement.getAttribute("data-theme") === "dark";
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(dark ? 0x141414 : 0xf5f2eb);

        const camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 100);
        camera.position.set(2.8, 2.2, 3.2);
        camera.lookAt(0.5, 0.5, 0.5);

        const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        gl.setSize(w, h);
        el.appendChild(gl.domElement);
        renderer = gl;

        const light = new THREE.DirectionalLight(0xffffff, 1.1);
        light.position.set(3, 5, 4);
        scene.add(light);
        scene.add(new THREE.AmbientLight(0xffffff, 0.45));

        const group = new THREE.Group();
        scene.add(group);

        const atomGeo = new THREE.SphereGeometry(0.09, 20, 14);
        const atomMat = new THREE.MeshStandardMaterial({
          color: dark ? 0xb8b8b8 : 0x4a4a4a,
          metalness: 0.35,
          roughness: 0.45,
        });
        const edgeMat = new THREE.LineBasicMaterial({ color: dark ? 0x555555 : 0xb0aaa0 });

        rebuild = (k: LatticeKind) => {
          while (group.children.length) {
            const c = group.children.pop()!;
            group.remove(c);
          }
          const pts = cellPositions(k);
          let minX = Infinity,
            minY = Infinity,
            minZ = Infinity,
            maxX = -Infinity,
            maxY = -Infinity,
            maxZ = -Infinity;
          for (const [x, y, z] of pts) {
            minX = Math.min(minX, x);
            minY = Math.min(minY, y);
            minZ = Math.min(minZ, z);
            maxX = Math.max(maxX, x);
            maxY = Math.max(maxY, y);
            maxZ = Math.max(maxZ, z);
          }
          const cx = (minX + maxX) / 2;
          const cy = (minY + maxY) / 2;
          const cz = (minZ + maxZ) / 2;
          for (const [x, y, z] of pts) {
            const m = new THREE.Mesh(atomGeo, atomMat);
            m.position.set(x - cx, y - cy, z - cz);
            group.add(m);
          }
          if (k !== "hcp") {
            const egeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1));
            const edges = new THREE.LineSegments(egeo, edgeMat);
            edges.position.set(0.5 - cx, 0.5 - cy, 0.5 - cz);
            group.add(edges);
          }
        };

        rebuild(kindRef.current);
        setReady(true);

        let rott = 0;
        const reduce =
          typeof matchMedia !== "undefined" &&
          matchMedia("(prefers-reduced-motion: reduce)").matches;

        const tick = () => {
          frame = requestAnimationFrame(tick);
          if (!reduce) {
            rott += 0.006;
            group.rotation.y = rott;
            group.rotation.x = 0.25 + Math.sin(rott * 0.5) * 0.05;
          }
          gl.render(scene, camera);
        };
        tick();

        onResize = () => {
          const nw = el.clientWidth || 320;
          camera.aspect = nw / h;
          camera.updateProjectionMatrix();
          gl.setSize(nw, h);
        };
        window.addEventListener("resize", onResize);

        const onKind = (e: Event) => {
          const k = (e as CustomEvent).detail as LatticeKind;
          rebuild?.(k);
        };
        el.addEventListener("lattice-kind", onKind);

        // stash cleanup extras on mount
        (el as HTMLDivElement & { __lomCleanup?: () => void }).__lomCleanup = () => {
          el.removeEventListener("lattice-kind", onKind);
          atomGeo.dispose();
          atomMat.dispose();
          edgeMat.dispose();
        };
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "WebGL unavailable");
      }
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      if (onResize) window.removeEventListener("resize", onResize);
      const el = mountRef.current as (HTMLDivElement & { __lomCleanup?: () => void }) | null;
      el?.__lomCleanup?.();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || !ready) return;
    mount.dispatchEvent(new CustomEvent("lattice-kind", { detail: kind }));
  }, [kind, ready]);

  const meta = KINDS.find((k) => k.id === kind)!;

  return (
    <div className="lattice">
      <div className="lattice-top">
        <div className="lattice-switch" role="group" aria-label="Lattice type">
          {KINDS.map((k) => (
            <button
              key={k.id}
              type="button"
              aria-pressed={kind === k.id}
              onClick={() => setKind(k.id)}
            >
              {k.label}
            </button>
          ))}
        </div>
        <p className="lattice-note">{meta.note}</p>
      </div>
      <div className="lattice-view" ref={mountRef} role="img" aria-label={`${meta.label} unit cell`}>
        {!ready && !error && <p className="lattice-loading">Loading 3D…</p>}
        {error && <p className="lattice-loading">3D unavailable ({error})</p>}
      </div>
      <p className="lattice-cap">
        Idealized unit-cell sketch (not a measured CIF). Slow orbit for orientation; paused when
        reduced motion is preferred. Three.js loaded on demand.
      </p>
    </div>
  );
}
