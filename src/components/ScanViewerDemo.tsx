'use client';

// Interactive preview of DLabMate's in-app 3D scan viewer.
// The sample upper and lower arches are generated in code (no patient scan is shipped), and a visitor
// can open their own STL / PLY / OBJ file, which is read in the browser only and never uploaded.
// three.js is loaded only when the viewer scrolls into view, so it doesn't slow the rest of the page.
import { useCallback, useEffect, useRef, useState } from 'react';
import type * as THREE_NS from 'three';
import type { OrbitControls as OrbitControlsType } from 'three/examples/jsm/controls/OrbitControls.js';

type Three = typeof THREE_NS;

type ToothKind = 'incisor' | 'lateral' | 'canine' | 'premolar' | 'molar';

// One side of an arch, from the midline back: [kind, mesio-distal width, bucco-lingual depth, crown height] in mm.
const HALF_ARCH: [ToothKind, number, number, number][] = [
  ['incisor', 8.5, 7, 10],
  ['lateral', 6.5, 6, 9],
  ['canine', 7.5, 8, 10.5],
  ['premolar', 7, 9, 8],
  ['premolar', 6.5, 9, 7.5],
  ['molar', 10, 11, 7],
  ['molar', 9, 10.5, 6.5],
];

const COLORS = {
  upper: 0xe9dcc9, // same colours the app uses for upper / lower scans
  lower: 0xcfdcec,
  gum: 0xe7a3a3,
  tooth: 0xf5efe3,
  own: 0xd8d8d8,
};

const MAX_OWN_FILE_MB = 100;

interface Ctx {
  THREE: Three;
  scene: THREE_NS.Scene;
  camera: THREE_NS.PerspectiveCamera;
  renderer: THREE_NS.WebGLRenderer;
  controls: OrbitControlsType;
  upper: THREE_NS.Group;
  lower: THREE_NS.Group;
  own: THREE_NS.Object3D | null;
  materials: THREE_NS.MeshStandardMaterial[];
  separation: number;
  targetSeparation: number;
  frame: number;
}

/* ── Geometry ─────────────────────────────────────────── */

function toothGeometry(THREE: Three, kind: ToothKind, w: number, d: number, h: number) {
  const geo = new THREE.SphereGeometry(1, 36, 24);
  const pos = geo.attributes.position;
  const cusps: [number, number, number][] =
    kind === 'molar'
      ? [[-0.42, -0.38, 0.22], [0.42, -0.38, 0.22], [-0.42, 0.38, 0.18], [0.42, 0.38, 0.18]]
      : kind === 'premolar'
        ? [[0, 0.4, 0.28], [0, -0.4, 0.2]]
        : kind === 'canine'
          ? [[0, 0.1, 0.38]]
          : [];

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    let X = (x * w) / 2;
    let Z = (z * d) / 2;
    let Y: number;
    if (y >= 0) {
      const top = Math.max(0, (y - 0.25) / 0.75); // 0 at the cervical third, 1 at the occlusal surface
      if (kind === 'incisor' || kind === 'lateral') {
        Z *= 1 - 0.62 * y; // thin incisal edge
        X *= 1 + 0.12 * y; // slightly wider towards the edge
        Y = h * 0.8 * Math.min(1, y * 1.3); // flat incisal edge instead of a point
      } else {
        if (kind === 'canine') Z *= 1 - 0.3 * y;
        Y = h * 0.55 * Math.min(1, y * 1.15);
        let bump = 0;
        cusps.forEach(([cx, cz, ch]) => {
          bump += ch * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / 0.1);
        });
        if (kind === 'molar' || kind === 'premolar') bump -= 0.07 * Math.exp(-(x * x + z * z) / 0.06); // central fossa
        Y += bump * h * top;
      }
    } else {
      const taper = 1 + 0.3 * y; // narrower towards the gum
      X *= taper;
      Z *= taper;
      Y = y * h * 0.5;
    }
    pos.setXYZ(i, X, Y, Z);
  }
  geo.computeVertexNormals();
  return geo;
}

// Arch centre line in the XZ plane: front teeth at +z, molars at the back.
const archPoint = (t: number): [number, number] => [24 * t, 31 - 30 * t * t];

function buildArch(THREE: Three, opts: { gumColor: number; toothColor: number; materials: THREE_NS.MeshStandardMaterial[] }) {
  const group = new THREE.Group();
  const samples = 200;
  const pts: THREE_NS.Vector2[] = [];
  for (let i = 0; i <= samples; i += 1) {
    const [x, z] = archPoint(-1 + (2 * i) / samples);
    pts.push(new THREE.Vector2(x, z));
  }
  // Cumulative arc length, to place teeth by their widths.
  const lengths = [0];
  for (let i = 1; i < pts.length; i += 1) lengths.push(lengths[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const total = lengths[lengths.length - 1];

  const at = (s: number) => {
    let i = lengths.findIndex((l) => l >= s);
    if (i <= 0) i = 1;
    const a = pts[i - 1];
    const b = pts[i];
    const f = (s - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1);
    const p = a.clone().lerp(b, f);
    const tangent = b.clone().sub(a).normalize();
    return { p, tangent, normal: new THREE.Vector2(-tangent.y, tangent.x) };
  };

  const offsetOutline = (half: number) => {
    const outer: THREE_NS.Vector2[] = [];
    const inner: THREE_NS.Vector2[] = [];
    for (let i = 0; i <= 80; i += 1) {
      const { p, normal } = at((total * i) / 80);
      outer.push(p.clone().addScaledVector(normal, half));
      inner.push(p.clone().addScaledVector(normal, -half));
    }
    // Shape y = -world z, so that rotateX(-90°) maps it back onto the XZ plane.
    const shape = new THREE.Shape(outer.map((v) => new THREE.Vector2(v.x, -v.y)));
    inner.reverse().forEach((v) => shape.lineTo(v.x, -v.y));
    shape.closePath();
    return shape;
  };

  const gumMat = new THREE.MeshStandardMaterial({ color: opts.gumColor, roughness: 0.65, metalness: 0.02 });
  const toothMat = new THREE.MeshStandardMaterial({ color: opts.toothColor, roughness: 0.45, metalness: 0.04 });
  opts.materials.push(gumMat, toothMat);

  // Model base (the poured stone part of the scan).
  const baseGeo = new THREE.ExtrudeGeometry(offsetOutline(9), {
    depth: 6, bevelEnabled: true, bevelThickness: 1.2, bevelSize: 1.2, bevelSegments: 3, curveSegments: 4, steps: 1,
  });
  baseGeo.rotateX(-Math.PI / 2);
  group.add(new THREE.Mesh(baseGeo, gumMat));

  // Gum ridge on top of the base.
  const gumGeo = new THREE.ExtrudeGeometry(offsetOutline(4.2), {
    depth: 1.5, bevelEnabled: true, bevelThickness: 2.6, bevelSize: 2.4, bevelSegments: 6, curveSegments: 4, steps: 1,
  });
  gumGeo.rotateX(-Math.PI / 2);
  gumGeo.translate(0, 7, 0);
  group.add(new THREE.Mesh(gumGeo, gumMat));

  // Teeth, placed along the arch by width and scaled to fill it.
  const halfWidth = HALF_ARCH.reduce((sum, [, w]) => sum + w, 0);
  const scale = (total * 0.96) / (halfWidth * 2);
  const placeSide = (dir: 1 | -1) => {
    let s = total / 2;
    HALF_ARCH.forEach(([kind, w, d, h]) => {
      const width = w * scale;
      const centre = s + (dir * width) / 2;
      s += dir * width;
      const { p, tangent } = at(centre);
      const tooth = new THREE.Mesh(toothGeometry(THREE, kind, width * 1.02, d, h), toothMat);
      tooth.position.set(p.x, 11.5, p.y);
      tooth.rotation.y = Math.atan2(-tangent.y, tangent.x);
      group.add(tooth);
    });
  };
  placeSide(1);
  placeSide(-1);
  return group;
}

const disposeObject = (object: THREE_NS.Object3D) =>
  object.traverse((child) => {
    const mesh = child as THREE_NS.Mesh;
    if (mesh.isMesh) {
      mesh.geometry?.dispose();
      (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach((m) => m?.dispose());
    }
  });

/* ── Component ────────────────────────────────────────── */

export default function ScanViewerDemo() {
  const frameRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const ctxRef = useRef<Ctx | null>(null);
  const [started, setStarted] = useState(false); // the viewer is near the screen: load three.js
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [showUpper, setShowUpper] = useState(true);
  const [showLower, setShowLower] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [open, setOpen] = useState(true);
  const [ownFile, setOwnFile] = useState<{ name: string; size: number } | null>(null);
  const [ownError, setOwnError] = useState('');

  const fitView = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const { THREE, camera, controls } = ctx;
    const box = new THREE.Box3();
    [ctx.upper, ctx.lower, ctx.own].forEach((obj) => {
      if (obj && obj.visible) box.expandByObject(obj);
    });
    if (box.isEmpty()) return;
    const size = box.getSize(new THREE.Vector3()).length();
    const center = box.getCenter(new THREE.Vector3());
    controls.target.copy(center);
    camera.near = size / 100;
    camera.far = size * 100;
    camera.position.copy(center).add(new THREE.Vector3(size * 0.35, size * 0.45, size * 0.95));
    camera.updateProjectionMatrix();
    controls.update();
  }, []);

  // Start three.js only once the viewer is near the screen.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          setStarted(true);
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return undefined;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const THREE = await import('three');
        const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');
        const host = hostRef.current;
        if (cancelled || !host) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(host.clientWidth, host.clientHeight);
        host.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf4f6f8);
        const camera = new THREE.PerspectiveCamera(40, host.clientWidth / host.clientHeight, 0.1, 10000);
        scene.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, 1.1));
        const key = new THREE.DirectionalLight(0xffffff, 1.4);
        key.position.set(1, 1.5, 2);
        camera.add(key);
        scene.add(camera);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.screenSpacePanning = true;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 1.2;
        const stopAutoRotate = () => {
          controls.autoRotate = false;
        };
        controls.addEventListener('start', stopAutoRotate);

        const materials: THREE_NS.MeshStandardMaterial[] = [];
        // Upper: one colour, like an STL. Lower: gum and teeth coloured, like a PLY intraoral scan.
        const upper = buildArch(THREE, { gumColor: COLORS.upper, toothColor: COLORS.upper, materials });
        upper.rotation.z = Math.PI; // teeth point down
        upper.scale.set(1.04, 1, 1.04);
        const lower = buildArch(THREE, { gumColor: COLORS.gum, toothColor: COLORS.tooth, materials });
        scene.add(upper, lower);

        const ctx: Ctx = {
          THREE, scene, camera, renderer, controls, upper, lower, own: null, materials,
          separation: 16, targetSeparation: 16, frame: 0,
        };
        ctxRef.current = ctx;

        const placeUpper = () => {
          // Lower crowns reach about y = 19.5; the upper arch is mirrored above them.
          upper.position.y = 39 + ctx.separation;
        };
        placeUpper();
        fitView();

        // If the device runs out of graphics memory the browser drops the 3D context: stop and say so.
        const onContextLost = (event: Event) => {
          event.preventDefault();
          cancelAnimationFrame(ctx.frame);
          setStatus('error');
        };
        renderer.domElement.addEventListener('webglcontextlost', onContextLost);

        const render = () => {
          if (Math.abs(ctx.separation - ctx.targetSeparation) > 0.01) {
            ctx.separation += (ctx.targetSeparation - ctx.separation) * 0.12;
            placeUpper();
          }
          controls.update();
          renderer.render(scene, camera);
          ctx.frame = requestAnimationFrame(render);
        };
        render();

        const resize = () => {
          const { clientWidth: w, clientHeight: h } = host;
          if (!w || !h) return;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        const ro = new ResizeObserver(resize);
        ro.observe(host);

        cleanup = () => {
          cancelAnimationFrame(ctx.frame);
          renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
          ro.disconnect();
          controls.removeEventListener('start', stopAutoRotate);
          [ctx.upper, ctx.lower, ctx.own].forEach((o) => o && disposeObject(o));
          controls.dispose();
          renderer.dispose();
          renderer.domElement.remove();
          ctxRef.current = null;
        };
        setStatus('ready');
      } catch {
        if (!cancelled) setStatus('error');
      }
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [started, fitView]);

  // Apply the toggles.
  useEffect(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const showingOwn = Boolean(ctx.own);
    ctx.upper.visible = showUpper && !showingOwn;
    ctx.lower.visible = showLower && !showingOwn;
    ctx.targetSeparation = open ? 16 : 0.6;
    const ownMaterials: THREE_NS.Material[] = [];
    ctx.own?.traverse((c) => {
      const m = (c as THREE_NS.Mesh).material;
      if (m) ownMaterials.push(...(Array.isArray(m) ? m : [m]));
    });
    [...ctx.materials, ...ownMaterials].forEach((m) => {
      (m as THREE_NS.MeshStandardMaterial).wireframe = wireframe;
    });
  }, [showUpper, showLower, wireframe, open, ownFile, status]);

  const resetView = () => {
    const ctx = ctxRef.current;
    if (ctx) ctx.controls.autoRotate = false;
    fitView();
  };

  const openOwnFile = async (file: File | undefined) => {
    setOwnError('');
    const ctx = ctxRef.current;
    if (!file || !ctx) return;
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !['stl', 'ply', 'obj'].includes(ext)) {
      setOwnError('Choose an STL, PLY or OBJ file.');
      return;
    }
    if (file.size > MAX_OWN_FILE_MB * 1024 * 1024) {
      setOwnError(`This preview opens files up to ${MAX_OWN_FILE_MB} MB. DLabMate itself accepts up to 200 MB per file.`);
      return;
    }
    try {
      const { THREE } = ctx;
      const buffer = await file.arrayBuffer();
      let object: THREE_NS.Object3D;
      if (ext === 'obj') {
        const { OBJLoader } = await import('three/examples/jsm/loaders/OBJLoader.js');
        object = new OBJLoader().parse(new TextDecoder().decode(buffer));
        object.traverse((child) => {
          const mesh = child as THREE_NS.Mesh;
          if (mesh.isMesh) {
            if (!mesh.geometry.attributes.normal) mesh.geometry.computeVertexNormals();
            mesh.material = new THREE.MeshStandardMaterial({ color: COLORS.own, roughness: 0.6, metalness: 0.05, side: THREE.DoubleSide });
          }
        });
      } else {
        const geometry =
          ext === 'ply'
            ? new (await import('three/examples/jsm/loaders/PLYLoader.js')).PLYLoader().parse(buffer)
            : new (await import('three/examples/jsm/loaders/STLLoader.js')).STLLoader().parse(buffer);
        if (!geometry.attributes.normal) geometry.computeVertexNormals();
        const hasColors = Boolean(geometry.attributes.color);
        object = new THREE.Mesh(
          geometry,
          new THREE.MeshStandardMaterial({
            color: hasColors ? 0xffffff : COLORS.own, vertexColors: hasColors, roughness: 0.6, metalness: 0.05, side: THREE.DoubleSide,
          }),
        );
      }
      if (ctx.own) {
        ctx.scene.remove(ctx.own);
        disposeObject(ctx.own);
      }
      ctx.own = object;
      ctx.scene.add(object);
      ctx.controls.autoRotate = false;
      setOwnFile({ name: file.name, size: file.size });
      // Hide the sample before fitting the camera to the visitor's file.
      ctx.upper.visible = false;
      ctx.lower.visible = false;
      fitView();
    } catch {
      setOwnError('This file could not be read. Check that it is a valid STL, PLY or OBJ file.');
    }
  };

  const backToSample = () => {
    const ctx = ctxRef.current;
    if (ctx?.own) {
      ctx.scene.remove(ctx.own);
      disposeObject(ctx.own);
      ctx.own = null;
    }
    setOwnFile(null);
    setOwnError('');
    if (ctx) {
      ctx.upper.visible = showUpper;
      ctx.lower.visible = showLower;
    }
    fitView();
  };

  const toggleClass = (on: boolean) =>
    `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
      on ? 'bg-primary text-white border-primary' : 'bg-white text-text-primary border-border hover:border-primary/30'
    }`;

  return (
    <div ref={frameRef} className="bg-white rounded-3xl border border-border shadow-card overflow-hidden">
      {/* Window bar, like the app's 3D Scans viewer */}
      <div className="flex items-center justify-between gap-3 px-5 py-3 border-b border-border bg-[#F8FAFB]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-sm font-bold text-text-primary truncate">
            {ownFile ? ownFile.name : 'Case 2081-0915-014 · 3D Scans'}
          </span>
          {!ownFile && (
            <span className="hidden sm:inline text-xs text-text-muted truncate">upper_arch.stl · lower_arch.ply</span>
          )}
        </div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded-full shrink-0">
          Interactive
        </span>
      </div>

      <div className="relative">
        <div
          ref={hostRef}
          className="h-[340px] sm:h-[420px] w-full bg-[#f4f6f8] touch-none"
          role="img"
          aria-label="Interactive 3D model of an upper and lower dental arch. Drag to rotate, scroll or pinch to zoom."
        />
        {status !== 'ready' && (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-text-muted">
            {status === 'error' ? 'This browser cannot show 3D models.' : 'Loading 3D viewer…'}
          </div>
        )}
        {status === 'ready' && (
          <div className="pointer-events-none absolute bottom-3 left-3 text-[11px] text-text-muted bg-white/80 backdrop-blur px-2 py-1 rounded-md">
            Drag to rotate · Scroll or pinch to zoom · Right-drag to move
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 px-5 py-4 border-t border-border">
        {!ownFile ? (
          <>
            <button type="button" className={toggleClass(showUpper)} onClick={() => setShowUpper((v) => !v)} aria-pressed={showUpper}>
              Upper
            </button>
            <button type="button" className={toggleClass(showLower)} onClick={() => setShowLower((v) => !v)} aria-pressed={showLower}>
              Lower
            </button>
            <button type="button" className={toggleClass(!open)} onClick={() => setOpen((v) => !v)} aria-pressed={!open}>
              Bite
            </button>
          </>
        ) : (
          <button type="button" className={toggleClass(false)} onClick={backToSample}>
            Back to sample
          </button>
        )}
        <button type="button" className={toggleClass(wireframe)} onClick={() => setWireframe((v) => !v)} aria-pressed={wireframe}>
          Wireframe
        </button>
        <button type="button" className={toggleClass(false)} onClick={resetView} disabled={status !== 'ready'}>
          Reset view
        </button>
        <label
          className={`ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border border-dashed border-primary/40 text-primary hover:bg-primary-soft transition-colors ${
            status === 'ready' ? 'cursor-pointer' : 'opacity-50 pointer-events-none'
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" />
          </svg>
          Try your own STL, PLY or OBJ
          <input
            type="file"
            accept=".stl,.ply,.obj"
            className="sr-only"
            onChange={(e) => {
              openOwnFile(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
        </label>
      </div>
      <p className="px-5 pb-4 -mt-1 text-[11px] text-text-muted leading-relaxed">
        {ownError ? (
          <span className="text-[#B4442C]">{ownError}</span>
        ) : (
          'Sample model generated for this page. Files you open here stay in your browser and are not uploaded.'
        )}
      </p>
    </div>
  );
}
