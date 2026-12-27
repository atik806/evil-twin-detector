import { mdiAlert, mdiBattery, mdiRadar, mdiShieldAlertOutline, mdiShieldCheck, mdiWifi } from "@mdi/js";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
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
const COLORS: Record<Verdict, THREE.Color> = {
  good: new THREE.Color("#63e396"),
  unconfirmed: new THREE.Color("#ffc857"),
  bad: new THREE.Color("#ff7a6d"),
};
const ROUTERS = [new THREE.Vector3(-2.35, 0, -0.6), new THREE.Vector3(2.35, 0, -0.6)];
const PHONE = new THREE.Vector3(0, 0, 1.7);
const PHONE_Y = 1.02;
/** The phone's screen in pixels. */
const SCREEN = { w: 720, h: 1540 };
const RESULTS = {
  good: { color: "#1b7437", card: "#ffffff", icon: mdiShieldCheck, label: "Good", title: "Looks good", detail: "No signs of an evil twin" },
  unconfirmed: { color: "#8a5a00", card: "#fff4d6", icon: mdiShieldAlertOutline, label: "New router", title: "New router found", detail: "Check before you connect" },
  bad: { color: "#b3261e", card: "#fde8e6", icon: mdiAlert, label: "Bad", title: "Possible evil twin", detail: "Do not connect" },
  wait: { color: "#5b6f96", card: "#ffffff", icon: mdiRadar, label: "Checking", title: "Checking", detail: "Comparing the routers" },
};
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
  const phone = stage ? addPhone(scene, renderer) : null;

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

    if (phone) {
      phone.group.position.y = PHONE_Y + Math.sin(time * 1.3) * 0.03;
      phone.group.rotation.y = Math.sin(time * 0.6) * 0.16;
    }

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

/** A real-looking phone: metal frame, black glass with round corners, camera, side buttons, and the app on its screen. */
function addPhone(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
  const [width, height, thick] = [1, 2.06, 0.09];
  const group = new THREE.Group();
  group.position.set(PHONE.x, PHONE_Y, PHONE.z);
  group.rotation.x = -0.4;
  group.scale.setScalar(1.28);

  // A small room for the metal to reflect. Without it, metal looks like grey plastic.
  const maker = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const reflections = maker.fromScene(room, 0.04);
  room.dispose();
  maker.dispose();
  const metal = new THREE.MeshStandardMaterial({ color: "#c3cbdb", metalness: 0.9, roughness: 0.24, envMap: reflections.texture });

  const frame = new THREE.Mesh(
    new THREE.ExtrudeGeometry(roundedShape(width, height, 0.17), { depth: thick, bevelThickness: 0.016, bevelSize: 0.016, bevelSegments: 4, curveSegments: 16 }),
    metal,
  );
  frame.position.z = -thick;
  group.add(frame);
  for (const [y, length] of [[0.52, 0.34], [0.12, 0.2]]) {
    const button = new THREE.Mesh(new RoundedBoxGeometry(0.03, length, 0.045, 2, 0.012), metal);
    button.position.set(width / 2 + 0.024, y, -thick / 2);
    group.add(button);
  }
  const bezel = new THREE.Mesh(
    new THREE.ShapeGeometry(roundedShape(width - 0.01, height - 0.01, 0.165), 16),
    new THREE.MeshBasicMaterial({ color: "#0a0f1c" }),
  );
  bezel.position.z = 0.019;

  const canvas = document.createElement("canvas");
  canvas.width = SCREEN.w;
  canvas.height = SCREEN.h;
  const pen = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.93, (0.93 * SCREEN.h) / SCREEN.w),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true }),
  );
  screen.position.z = 0.022;

  // Light on the glass, so it does not look like paper.
  const shine = new THREE.Mesh(
    new THREE.ShapeGeometry(new THREE.Shape([[-0.1, 0.98], [0.3, 0.98], [-0.45, -0.35], [-0.45, 0.35]].map(([x, y]) => new THREE.Vector2(x, y)))),
    new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.09, depthWrite: false }),
  );
  shine.position.z = 0.025;
  group.add(bezel, screen, shine);
  scene.add(group);

  let shown: Verdict | null = null;
  const show = (verdict: Verdict | null) => {
    shown = verdict;
    if (pen) drawScreen(pen, verdict);
    texture.needsUpdate = true;
  };
  show(null);
  // The page font can arrive after the first picture.
  void document.fonts.ready.then(() => show(shown));

  return {
    group,
    show,
    dispose: () => {
      texture.dispose();
      reflections.dispose();
    },
  };
}

function roundedShape(w: number, h: number, r: number): THREE.Shape {
  const [x, y] = [w / 2, h / 2];
  return new THREE.Shape()
    .moveTo(-x + r, -y)
    .lineTo(x - r, -y)
    .absarc(x - r, -y + r, r, -Math.PI / 2, 0)
    .lineTo(x, y - r)
    .absarc(x - r, y - r, r, 0, Math.PI / 2)
    .lineTo(-x + r, y)
    .absarc(-x + r, y - r, r, Math.PI / 2, Math.PI)
    .lineTo(-x, -y + r)
    .absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
}

/** Draws the app's Scan screen: the answer at the top, and one card for each of the two routers. */
function drawScreen(pen: CanvasRenderingContext2D, verdict: Verdict | null) {
  const { w, h } = SCREEN;
  const family = getComputedStyle(document.body).fontFamily;
  const box = (x: number, y: number, width: number, height: number, r: number, fill: string | CanvasGradient) => {
    pen.fillStyle = fill;
    pen.beginPath();
    pen.roundRect(x, y, width, height, r);
    pen.fill();
  };
  const write = (value: string, x: number, y: number, size: number, weight: number, fill: string) => {
    pen.font = `${weight} ${size}px ${family}`;
    pen.fillStyle = fill;
    pen.fillText(value, x, y);
  };
  // Icons are drawn from their 24 x 24 shapes.
  const icon = (path: string, x: number, y: number, size: number, fill: string) => {
    pen.save();
    pen.translate(x, y);
    pen.scale(size / 24, size / 24);
    pen.fillStyle = fill;
    pen.fill(new Path2D(path));
    pen.restore();
  };

  pen.clearRect(0, 0, w, h);
  pen.save();
  pen.beginPath();
  pen.roundRect(0, 0, w, h, 100);
  pen.clip();
  pen.fillStyle = "#f2f4f8";
  pen.fillRect(0, 0, w, h);

  const top = pen.createLinearGradient(0, 0, 0, 800);
  top.addColorStop(0, verdict === "bad" ? "#93271f" : "#163a78");
  top.addColorStop(1, verdict === "bad" ? "#4b0f12" : "#0b1e44");
  box(0, -100, w, 900, 72, top);

  // Status bar and camera.
  write("9:41", 64, 76, 32, 600, "#ffffff");
  icon(mdiWifi, w - 150, 46, 38, "#ffffff");
  icon(mdiBattery, w - 104, 46, 38, "#ffffff");
  pen.fillStyle = "#05080f";
  pen.beginPath();
  pen.arc(w / 2, 62, 25, 0, Math.PI * 2);
  pen.fill();

  const look = RESULTS[verdict ?? "wait"];
  box(w / 2 - 110, 170, 220, 220, 62, look.color);
  icon(look.icon, w / 2 - 68, 212, 136, "#ffffff");
  pen.textAlign = "center";
  write(look.title, w / 2, 494, 68, 700, "#ffffff");
  write(look.detail, w / 2, 556, 38, 400, "#e3e9f5");
  box(56, 612, w - 112, 120, 34, "#ffffff");
  icon(mdiRadar, w / 2 - 92, 644, 56, "#163a78");
  write("Scan", w / 2 + 34, 687, 46, 700, "#163a78");
  pen.textAlign = "left";

  [verdict && "good" as const, verdict].forEach((answer, i) => {
    const y = 856 + i * 306;
    const row = RESULTS[answer ?? "wait"];
    box(40, y, w - 80, 266, 44, row.card);
    box(80, y + 63, 140, 140, 42, row.color);
    icon(row.icon, 107, y + 90, 86, "#ffffff");
    write("Campus_WiFi", 256, y + 122, 54, 700, "#17202e");
    write(row.label, 256, y + 186, 44, 600, row.color);
  });
  box(w / 2 - 120, h - 34, 240, 10, 5, "#17202e");
  pen.restore();
}
