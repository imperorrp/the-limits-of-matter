import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type LatticeKind = "fcc" | "bcc" | "diamond" | "hcp";

const KINDS: { id: LatticeKind; label: string; note: string }[] = [
  { id: "fcc", label: "FCC", note: "Al, Cu, γ-Fe, many superalloy matrices" },
  { id: "bcc", label: "BCC", note: "α-Fe, many refractories at RT" },
  { id: "diamond", label: "Diamond cubic", note: "Si, Ge, diamond" },
  { id: "hcp", label: "HCP", note: "Ti, Mg, Zn (idealized)" },
];

function cellPositions(kind: LatticeKind): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const add = (x: number, y: number, z: number) => pts.push(new THREE.Vector3(x, y, z));

  if (kind === "fcc") {
    // conventional cube corners + face centers
    for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) add(x, y, z);
    add(0.5, 0.5, 0); add(0.5, 0.5, 1);
    add(0.5, 0, 0.5); add(0.5, 1, 0.5);
    add(0, 0.5, 0.5); add(1, 0.5, 0.5);
  } else if (kind === "bcc") {
    for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) add(x, y, z);
    add(0.5, 0.5, 0.5);
  } else if (kind === "diamond") {
    // two FCC interpenetrating (simplified conventional cell sites)
    const fcc = (ox: number, oy: number, oz: number) => {
      for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) add(x + ox, y + oy, z + oz);
      add(0.5 + ox, 0.5 + oy, oz); add(0.5 + ox, 0.5 + oy, 1 + oz);
      add(0.5 + ox, oy, 0.5 + oz); add(0.5 + ox, 1 + oy, 0.5 + oz);
      add(ox, 0.5 + oy, 0.5 + oz); add(1 + ox, 0.5 + oy, 0.5 + oz);
    };
    fcc(0, 0, 0);
    // second sublattice offset
    const off = 0.25;
    add(off, off, off); add(off + 0.5, off + 0.5, off);
    add(off + 0.5, off, off + 0.5); add(off, off + 0.5, off + 0.5);
  } else {
    // simple HCP-like bilayer in a box
    add(0, 0, 0); add(1, 0, 0); add(0.5, 0, Math.sqrt(3) / 2);
    add(0, 0.8, 0); add(1, 0.8, 0); add(0.5, 0.8, Math.sqrt(3) / 2);
  }
  return pts;
}

export default function LatticeViewer() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [kind, setKind] = useState<LatticeKind>("fcc");
  const kindRef = useRef(kind);
  kindRef.current = kind;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth || 320;
    const h = 280;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf5f2eb);

    const camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 100);
    camera.position.set(2.8, 2.2, 3.2);
    camera.lookAt(0.5, 0.5, 0.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    mount.appendChild(renderer.domElement);

    const light = new THREE.DirectionalLight(0xffffff, 1.1);
    light.position.set(3, 5, 4);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));

    const group = new THREE.Group();
    scene.add(group);

    const atomGeo = new THREE.SphereGeometry(0.09, 24, 16);
    const atomMat = new THREE.MeshStandardMaterial({
      color: 0x4a4a4a,
      metalness: 0.35,
      roughness: 0.45,
    });
    const edgeMat = new THREE.LineBasicMaterial({ color: 0xb0aaa0 });

    const rebuild = (k: LatticeKind) => {
      while (group.children.length) {
        const c = group.children.pop()!;
        group.remove(c);
      }
      const pts = cellPositions(k);
      // center
      const box = new THREE.Box3();
      pts.forEach((p) => box.expandByPoint(p));
      const center = box.getCenter(new THREE.Vector3());
      pts.forEach((p) => {
        const m = new THREE.Mesh(atomGeo, atomMat);
        m.position.copy(p).sub(center);
        group.add(m);
      });
      // unit box edges for cubic-like
      if (k !== "hcp") {
        const egeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1));
        const edges = new THREE.LineSegments(egeo, edgeMat);
        edges.position.sub(center);
        // box is 0..1; shift to center of original
        edges.position.set(0.5 - center.x, 0.5 - center.y, 0.5 - center.z);
        group.add(edges);
      }
    };

    rebuild(kindRef.current);

    let frame = 0;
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
      renderer.render(scene, camera);
    };
    tick();

    const onResize = () => {
      const nw = mount.clientWidth || 320;
      camera.aspect = nw / h;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, h);
    };
    window.addEventListener("resize", onResize);

    // rebuild when kind changes via custom event from React state below
    const onKind = (e: Event) => {
      const k = (e as CustomEvent).detail as LatticeKind;
      rebuild(k);
    };
    mount.addEventListener("lattice-kind", onKind);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      mount.removeEventListener("lattice-kind", onKind);
      renderer.dispose();
      atomGeo.dispose();
      atomMat.dispose();
      edgeMat.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    mount.dispatchEvent(new CustomEvent("lattice-kind", { detail: kind }));
  }, [kind]);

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
      <div className="lattice-view" ref={mountRef} />
      <p className="lattice-cap">
        Idealized unit-cell sketch (not a measured CIF). Drag is not required — slow orbit for
        orientation. Three.js island, lazy-friendly.
      </p>
    </div>
  );
}
