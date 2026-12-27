import { mdiAlert, mdiRadar, mdiShieldCheck } from "@mdi/js";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

import type { Verdict } from "@/lib/demo";

/**
 * The 3D scene. "stage" shows a phone checking two routers with the same name.
 * "field" is only the calm dot surface, used behind page titles.
 */
export type SceneOptions = {
  mode: "stage" | "field";
  still: boolean;
  /** Called when the scan starts (true) and when its answer is ready (false). */
  onScanning?: (scanning: boolean) => void;
  /** Where the two routers are on screen, in CSS pixels. */
  onPlace?: (points: { x: number; y: number }[]) => void;
};

export type SceneHandle = { check: (verdict: Verdict) => void; dispose: () => void };

const PLAIN = new THREE.Color("#dbe6ff");
const COLORS: Record<Verdict, THREE.Color> = { good: new THREE.Color("#63e396"), bad: new THREE.Color("#ff7a6d") };
const ROUTERS = [new THREE.Vector3(-2.35, 0, -0.6), new THREE.Vector3(2.35, 0, -0.6)];
const PHONE = new THREE.Vector3(0, 0, 1.7);
const PULSE_SPEED = 3.1;
const PULSE_EVERY = 5.5;
const PULSE_REACHES = ROUTERS[0].distanceTo(PHONE) / PULSE_SPEED;

const fieldVertex = /* glsl */ `
  uniform float uTime, uPulse, uSize, uStage;
  uniform vec2 uA, uB, uPhone;
  uniform vec3 uBase, uColorA, uColorB;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float a = distance(p.xz, uA), b = distance(p.xz, uB);
    float waveA = sin(a * 3.4 - uTime * 2.2) * exp(-a * 0.34);
    float waveB = sin(b * 3.4 - uTime * 2.2) * exp(-b * 0.34);
    float ring = (distance(p.xz, uPhone) - uPulse) * 2.4;
    float pulse = uStage * exp(-ring * ring) * exp(-uPulse * 0.16);
    p.y += (waveA + waveB) * 0.2 + pulse * 0.16;
    vColor = mix(uBase, uColorA, clamp(exp(-a * 0.5) * 1.7, 0.0, 1.0));
    vColor = mix(vColor, uColorB, clamp(exp(-b * 0.5) * 1.7, 0.0, 1.0));
    vColor = mix(vColor, vec3(1.0), pulse * 0.7);
    float edge = 1.0 - smoothstep(5.0, 11.0, length(p.xz * vec2(0.8, 1.0)));
    vAlpha = (0.2 + max(waveA, 0.0) * 0.8 + max(waveB, 0.0) * 0.8 + pulse * 0.8) * edge;
    vec4 view = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uSize * (1.0 + pulse * 0.8) / -view.z;
    gl_Position = projectionMatrix * view;
  }
`;

const fieldFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vColor, vAlpha * smoothstep(0.5, 0.36, d));
    #include <colorspace_fragment>
  }
`;

export function createScene(host: HTMLElement, options: SceneOptions): SceneHandle {
  const stage = options.mode === "stage";
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  const cameraHome = new THREE.Vector3();
  const target = new THREE.Vector3(0, stage ? 0.75 : 0, 0);
  scene.add(new THREE.HemisphereLight("#ffffff", "#2d5fb3", 2.4));
  const sun = new THREE.DirectionalLight("#ffffff", 2.2);
  sun.position.set(-3, 6, 5);
  scene.add(sun);

  // The dot surface that carries the waves.
  const columns = stage ? 130 : 150;
  const rows = stage ? 72 : 44;
  const dots = new Float32Array(columns * rows * 3);
  for (let i = 0; i < columns * rows; i++) {
    dots[i * 3] = ((i % columns) / (columns - 1) - 0.5) * 22;
    dots[i * 3 + 2] = (Math.floor(i / columns) / (rows - 1) - 0.5) * 12 - 0.5;
  }
  const dotGeometry = new THREE.BufferGeometry();
  dotGeometry.setAttribute("position", new THREE.BufferAttribute(dots, 3));
  const flat = (v: THREE.Vector3) => new THREE.Vector2(v.x, v.z);
  const uniforms = {
    uTime: { value: 0 },
    uPulse: { value: 0 },
    uSize: { value: 1 },
    uStage: { value: stage ? 1 : 0 },
    uA: { value: flat(ROUTERS[0]) },
    uB: { value: flat(ROUTERS[1]) },
    uPhone: { value: flat(PHONE) },
    uBase: { value: PLAIN.clone() },
    uColorA: { value: PLAIN.clone() },
    uColorB: { value: PLAIN.clone() },
  };
  const field = new THREE.Points(
    dotGeometry,
    new THREE.ShaderMaterial({ uniforms, vertexShader: fieldVertex, fragmentShader: fieldFragment, transparent: true, depthWrite: false }),
  );
  field.frustumCulled = false;
  scene.add(field);

  const routers = stage ? ROUTERS.map((at) => addRouter(scene, at)) : [];
  const phone = stage ? addPhone(scene) : null;

  const wanted = [PLAIN.clone(), PLAIN.clone()];
  let verdict: Verdict = "bad";
  let scanning = false;
  let time = 0;
  let pulseAt = 0;
  let frame = 0;
  let last = 0;
  let onScreen = true;
  const pointer = new THREE.Vector2();

  const colorOf = (i: number) => (i === 0 ? uniforms.uColorA.value : uniforms.uColorB.value);
  const setScanning = (value: boolean) => {
    if (scanning === value) return;
    scanning = value;
    options.onScanning?.(value);
  };
  const showAnswer = () => {
    phone?.show(verdict);
    wanted[0].copy(COLORS.good);
    wanted[1].copy(COLORS[verdict]);
    setScanning(false);
  };

  function draw(delta: number) {
    time += delta;
    uniforms.uTime.value = time;
    let since = time - pulseAt;
    if (scanning && since > PULSE_REACHES) showAnswer();
    if (since > PULSE_EVERY) {
      pulseAt = time;
      since = 0;
    }
    uniforms.uPulse.value = since * PULSE_SPEED;

    const ease = 1 - Math.exp(-delta * 7);
    routers.forEach((router, i) => {
      const color = colorOf(i).lerp(wanted[i], ease);
      router.light.color.copy(color);
      router.arcs.forEach((arc, n) => {
        const phase = (time * 0.42 + n / router.arcs.length) % 1;
        arc.scale.setScalar(0.35 + phase * 1.15);
        arc.material.color.copy(color);
        arc.material.opacity = Math.sin(phase * Math.PI) * 0.95;
      });
    });

    camera.position.x += (cameraHome.x + pointer.x * 0.55 - camera.position.x) * ease * 0.5;
    camera.position.y += (cameraHome.y - pointer.y * 0.3 - camera.position.y) * ease * 0.5;
    camera.lookAt(target);
    renderer.render(scene, camera);
  }

  function drawStill() {
    // One finished picture: answer shown, arcs spread out, no movement.
    showAnswer();
    uniforms.uColorA.value.copy(wanted[0]);
    uniforms.uColorB.value.copy(wanted[1]);
    time = 1.3;
    pulseAt = time - 0.55;
    camera.position.copy(cameraHome);
    draw(0);
  }

  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    const delta = Math.min((now - last) / 1000, 0.05);
    last = now;
    draw(delta);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (options.still || !onScreen || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };

  function resize() {
    const { clientWidth: width, clientHeight: height } = host;
    if (width === 0 || height === 0) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distance = stage ? Math.max(8.4, 3.9 / (half * camera.aspect)) : 9;
    cameraHome.set(0, stage ? distance * 0.36 : 2.2, distance);
    camera.position.copy(cameraHome);
    camera.lookAt(target);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    uniforms.uSize.value = height * renderer.getPixelRatio() * 0.115;
    options.onPlace?.(
      ROUTERS.map((r) => {
        const p = new THREE.Vector3(r.x, 0, r.z + 0.9).project(camera);
        return { x: ((p.x + 1) / 2) * width, y: ((1 - p.y) / 2) * height };
      }),
    );
    if (options.still) drawStill();
  }

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const box = host.getBoundingClientRect();
    pointer.set(((e.clientX - box.left) / box.width) * 2 - 1, ((e.clientY - box.top) / box.height) * 2 - 1).clampScalar(-1, 1);
  };
  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  const views = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  });
  views.observe(host);
  document.addEventListener("visibilitychange", update);
  if (stage && !options.still) window.addEventListener("pointermove", onPointer, { passive: true });
  resize();
  update();

  return {
    check(next) {
      verdict = next;
      if (options.still) return drawStill();
      wanted.forEach((c) => c.copy(PLAIN));
      phone?.show(null);
      pulseAt = time;
      setScanning(true);
    },
    dispose() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      phone?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

/** Both routers are built by the same code, because a fake looks exactly like the real one. */
function addRouter(scene: THREE.Scene, at: THREE.Vector3) {
  const group = new THREE.Group();
  group.position.copy(at);
  const shell = new THREE.MeshStandardMaterial({ color: "#f3f6fc", roughness: 0.45 });
  const dark = new THREE.MeshStandardMaterial({ color: "#26406f", roughness: 0.6 });

  const body = new THREE.Mesh(new RoundedBoxGeometry(1.7, 0.36, 1.05, 4, 0.13), shell);
  body.position.y = 0.32;
  group.add(body);
  for (const side of [-1, 1]) {
    const antenna = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.95, 4, 12), dark);
    antenna.position.set(side * 0.68, 0.95, -0.38);
    antenna.rotation.z = -side * 0.14;
    group.add(antenna);
  }
  const light = new THREE.MeshBasicMaterial({ color: PLAIN });
  for (let i = 0; i < 4; i++) {
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 8), light);
    lamp.position.set(-0.27 + i * 0.18, 0.33, 0.53);
    group.add(lamp);
  }

  // The same Wi-Fi arcs as the app icon, moving outwards.
  const arcs = Array.from({ length: 3 }, () => {
    const arc = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.052, 10, 40, Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: PLAIN, transparent: true, depthWrite: false }),
    );
    arc.rotation.z = Math.PI / 4;
    arc.position.set(0, 0.72, 0);
    group.add(arc);
    return arc;
  });
  scene.add(group);
  return { light, arcs };
}

/** The phone shows a small picture of the app: two cards that wait for the answer. */
function addPhone(scene: THREE.Scene) {
  const group = new THREE.Group();
  group.position.set(PHONE.x, 0.52, PHONE.z);
  group.rotation.x = -0.5;
  const body = new THREE.Mesh(
    new RoundedBoxGeometry(0.92, 1.56, 0.1, 4, 0.05),
    new THREE.MeshStandardMaterial({ color: "#14284d", roughness: 0.4 }),
  );

  const canvas = document.createElement("canvas");
  canvas.width = 336;
  canvas.height = 592;
  const pen = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 1.445), new THREE.MeshBasicMaterial({ map: texture }));
  glass.position.z = 0.052;
  group.add(body, glass);
  scene.add(group);

  const show = (verdict: Verdict | null) => {
    if (!pen) return;
    pen.fillStyle = "#f4f6fa";
    pen.fillRect(0, 0, 336, 592);
    pen.fillStyle = "#2f6bd0";
    pen.fillRect(0, 0, 336, 84);
    [verdict && "good", verdict].forEach((answer, i) => {
      const top = 116 + i * 232;
      const color = answer === "good" ? "#1b7437" : answer === "bad" ? "#b3261e" : "#8d97a8";
      pen.fillStyle = "#ffffff";
      pen.fillRect(24, top, 288, 200);
      pen.fillStyle = color;
      pen.fillRect(24, top, 16, 200);
      // The app's result mark: a rounded square with the icon, drawn from its 24 x 24 shape.
      pen.beginPath();
      pen.roundRect(108, top + 32, 136, 136, 34);
      pen.fill();
      pen.fillStyle = "#ffffff";
      pen.save();
      pen.translate(128, top + 52);
      pen.scale(4, 4);
      pen.fill(new Path2D(answer === "good" ? mdiShieldCheck : answer === "bad" ? mdiAlert : mdiRadar));
      pen.restore();
    });
    texture.needsUpdate = true;
  };
  show(null);
  return { show, dispose: () => texture.dispose() };
}
