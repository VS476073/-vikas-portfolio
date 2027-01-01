"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { sky } from "../lib/sky";

const cssVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/* Where the orbs float, measured on the photo: x and y as a share of its width and height, r as a share of its width.
   They stay clear of the head, which fills x 0.19-0.62 and y 0-0.46. `depth` is how far they drift with the cursor.
   On stacked layouts the moon and sun take the right-hand side, so that orb is left out. */
const ORBS = [
  { x: 0.01, y: 0.27, r: 0.075, depth: 0.03 },
  { x: 0.84, y: 0.31, r: 0.05, depth: 0.05, wideOnly: true },
  { x: -0.06, y: 0.56, r: 0.032, depth: 0.07 },
];

/**
 * Paints how a glossy ball looks (body shading, two window reflections, a rim). The 3D orbs wear this picture as their
 * "matcap", which looks like studio light but costs almost nothing, so the page does not stall while it loads.
 */
function paintBall(light: THREE.Color, body: THREE.Color, shade: THREE.Color, rim: THREE.Color, shine: number) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const base = ctx.createRadialGradient(size * 0.38, size * 0.32, 0, size * 0.5, size * 0.5, size * 0.52);
    base.addColorStop(0, light.getStyle());
    base.addColorStop(0.5, body.getStyle());
    base.addColorStop(1, shade.getStyle());
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);
    ctx.lineCap = "round";
    ctx.filter = "blur(2px)";
    const arc = (from: number, to: number, width: number, alpha: number) => {
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size * 0.34, from * Math.PI, to * Math.PI);
      ctx.lineWidth = width;
      ctx.strokeStyle = `rgba(255,255,255,${alpha * shine})`;
      ctx.stroke();
    };
    arc(1.08, 1.36, 20, 0.75); // window, upper left
    arc(1.46, 1.56, 12, 0.5); // window, top
    arc(0.12, 0.4, 10, 0.25); // light bouncing back, lower right
    // A thin bright rim keeps the edge crisp against the sky.
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.485, 0, Math.PI * 2);
    ctx.lineWidth = 6;
    ctx.strokeStyle = rim.getStyle();
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Glossy orbs that float behind the photo and drift with the cursor. They are violet glass at night and turn into
 * pale pearls as the day arrives. The photo itself is never part of the 3D scene, so it cannot be bent or stretched.
 */
export default function PortraitScene() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    const photo = el?.parentElement;
    if (!el || !photo) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return; // No WebGL: the photo simply stands without orbs.
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dusk = new THREE.Color(cssVar("--dusk"));
    const violet = new THREE.Color(cssVar("--violet"));

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera();
    camera.position.z = 5;

    const white = new THREE.Color(1, 1, 1);
    const tint = (from: THREE.Color, to: THREE.Color, amount: number) => from.clone().lerp(to, amount);
    const night = new THREE.MeshMatcapMaterial({
      matcap: paintBall(violet.clone().offsetHSL(0, 0, 0.34), violet.clone().offsetHSL(0, 0, 0.2), violet.clone().offsetHSL(0, 0, 0.06), tint(violet, dusk, 0.45), 0.8),
    });
    // The day look lies on top of the night look and fades in with the sunrise.
    const day = new THREE.MeshMatcapMaterial({
      matcap: paintBall(white, tint(dusk, white, 0.55), tint(dusk, violet, 0.14), tint(dusk, violet, 0.3), 1),
      transparent: true,
      opacity: 0,
    });
    const geometry = new THREE.SphereGeometry(1, 48, 32);
    const orbs = ORBS.map(({ r }) => {
      const orb = new THREE.Group();
      orb.add(new THREE.Mesh(geometry, night), new THREE.Mesh(geometry, day));
      orb.scale.setScalar(r);
      scene.add(orb);
      return orb;
    });

    const aim = { x: 0, y: 0 };
    const look = { x: 0, y: 0 };
    let ratio = 1; // photo height / width
    const render = (time = 0) => {
      const t = time / 1000;
      look.x += (aim.x - look.x) * 0.06;
      look.y += (aim.y - look.y) * 0.06;
      day.opacity = THREE.MathUtils.smoothstep(sky.progress, 0.3, 0.7);
      orbs.forEach((orb, i) => {
        const { x, y, depth } = ORBS[i];
        const bob = reduce ? 0 : Math.sin(t * 0.7 + i * 2) * 0.016;
        orb.position.set(x - 0.5 + look.x * depth, (0.5 - y) * ratio - look.y * depth + bob, 0);
      });
      renderer.render(scene, camera);
    };

    // The canvas is a little wider than the photo; one world unit is always one photo width.
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      const unit = photo.clientWidth;
      if (!w || !h || !unit) return;
      renderer.setSize(w, h);
      orbs.forEach((orb, i) => (orb.visible = !ORBS[i].wideOnly || window.innerWidth >= 1024));
      ratio = photo.clientHeight / unit;
      camera.left = -w / unit / 2;
      camera.right = w / unit / 2;
      camera.top = h / unit / 2;
      camera.bottom = -h / unit / 2;
      camera.updateProjectionMatrix();
      render(performance.now());
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // a tap would leave the orbs pushed aside
      aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    // Draw only while the photo is on screen.
    let running = false;
    const inView = new IntersectionObserver(([entry]) => {
      if (reduce || entry.isIntersecting === running) return;
      running = entry.isIntersecting;
      renderer.setAnimationLoop(running ? render : null);
    });
    const sizes = new ResizeObserver(resize);

    let disposed = false;
    // Shaders compile in the background, so the page never freezes while the scene gets ready.
    renderer.compileAsync(scene, camera).then(() => {
      if (disposed) return;
      sizes.observe(el);
      inView.observe(el);
      if (!reduce) window.addEventListener("pointermove", onPointer, { passive: true });
      el.style.opacity = "1";
    });

    return () => {
      disposed = true;
      renderer.setAnimationLoop(null);
      inView.disconnect();
      sizes.disconnect();
      window.removeEventListener("pointermove", onPointer);
      geometry.dispose();
      [night, day].forEach((m) => {
        m.matcap?.dispose();
        m.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={host}
      className="pointer-events-none absolute -inset-x-[16%] inset-y-0 opacity-0 transition-opacity duration-1000"
      aria-hidden="true"
    />
  );
}
