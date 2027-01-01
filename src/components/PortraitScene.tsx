"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { profile } from "../data/portfolio";
import { sky } from "../lib/sky";

const PLATE = { w: 1.9, h: 0.62 };
const VIEW = { w: 3.9, h: 5 }; // world units that must always fit in the canvas
const PHOTO_RATIO = 1400 / 1024; // height / width of the part shown, head to waist

const cssVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** Soft studio light made only from the brand tints, so reflections stay on palette. */
function buildEnvironment(renderer: THREE.WebGLRenderer, dusk: THREE.Color, violet: THREE.Color) {
  const room = new THREE.Scene();
  room.background = violet.clone().multiplyScalar(0.6);
  const panel = (w: number, h: number, pos: [number, number, number], power: number) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: dusk.clone().multiplyScalar(power), side: THREE.DoubleSide })
    );
    mesh.position.set(...pos);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  panel(3, 8, [-6, 2, 4], 5);
  panel(8, 2, [0, 7, 2], 4);
  panel(2, 6, [7, 0, 3], 2.5);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(room, 0.03);
  pmrem.dispose();
  room.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    }
  });
  return target;
}

/**
 * The photo with a floating name card in WebGL. It tilts towards the cursor, its light follows the cursor,
 * and it turns with the night-to-day scroll. Calls onReady once the first full frame is drawn.
 */
export default function PortraitScene({ onReady }: { onReady: () => void }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return; // No WebGL: the plain photo underneath stays visible.
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dusk = new THREE.Color(cssVar("--dusk"));
    const violet = new THREE.Color(cssVar("--violet"));

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const env = buildEnvironment(renderer, dusk, violet);
    scene.environment = env.texture;
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);

    const rig = new THREE.Group();
    scene.add(rig);

    // Glossy orbs floating around the photo for depth
    const orbMaterial = new THREE.MeshPhysicalMaterial({
      color: violet.clone().offsetHSL(0, 0, 0.2),
      roughness: 0.2,
      clearcoat: 1,
      envMapIntensity: 0.7,
    });
    const orbs = [
      { p: [-1.55, 0.95, -0.8], s: 0.42 },
      { p: [1.7, 0.1, -0.8], s: 0.28 },
      { p: [1.25, 1.75, -0.8], s: 0.16 },
    ].map(({ p, s }) => {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(s, 48, 32), orbMaterial);
      mesh.position.set(p[0], p[1], p[2]);
      scene.add(mesh);
      return { mesh, y: p[1] };
    });

    const pointerLight = new THREE.PointLight(dusk, 14, 12);
    pointerLight.position.set(0, 1, 3);
    scene.add(pointerLight, new THREE.AmbientLight(dusk, 0.5));

    // The cut-out photo stands on the bottom edge, with nothing behind it but the sky
    const photoMaterial = new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false });
    const photoH = 4.7;
    const photo = new THREE.Mesh(new THREE.PlaneGeometry(photoH / PHOTO_RATIO, photoH), photoMaterial);
    photo.position.y = -VIEW.h / 2 + photoH / 2;
    photo.renderOrder = 1;
    photo.visible = false;
    rig.add(photo);

    // Name plate, drawn to a canvas so it stays part of the 3D card
    const plateCanvas = document.createElement("canvas");
    plateCanvas.width = 1140;
    plateCanvas.height = 372;
    const plateTexture = new THREE.CanvasTexture(plateCanvas);
    plateTexture.colorSpace = THREE.SRGBColorSpace;
    plateTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(PLATE.w, PLATE.h),
      new THREE.MeshBasicMaterial({ map: plateTexture, transparent: true, toneMapped: false })
    );
    plate.position.set(0, -VIEW.h / 2 + 0.45 + PLATE.h / 2, 0.45);
    plate.renderOrder = 2;
    const plateY = plate.position.y;
    rig.add(plate);

    const drawPlate = (pxPerUnit: number) => {
      const ctx = plateCanvas.getContext("2d");
      if (!ctx) return;
      const body = getComputedStyle(document.body);
      const unit = plateCanvas.width / PLATE.w; // canvas px per world unit
      const toCanvas = (cssPx: number) => (cssPx / pxPerUnit) * unit;
      const bodyPx = parseFloat(body.fontSize);
      const { width: w, height: h } = plateCanvas;
      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      ctx.roundRect(4, 4, w - 8, h - 8, 48);
      ctx.fillStyle = cssVar("--violet");
            ctx.fill();
      ctx.globalAlpha = 0.4;
      ctx.lineWidth = 4;
      ctx.strokeStyle = cssVar("--dusk");
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = cssVar("--dusk");
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `700 ${toCanvas(bodyPx)}px ${body.getPropertyValue("--font-sora")}`;
      ctx.fillText(profile.name, w / 2, h * 0.34);
      ctx.font = `500 ${toCanvas(bodyPx * 0.8)}px ${body.getPropertyValue("--font-inter")}`;
      ctx.fillText(profile.role, w / 2, h * 0.7);
      plateTexture.needsUpdate = true;
    };

    let pxPerUnit = 100;
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      const viewH = Math.max(VIEW.h, VIEW.w / camera.aspect);
      camera.position.z = viewH / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      camera.updateProjectionMatrix();
      pxPerUnit = h / viewH;
      drawPlate(pxPerUnit);
      if (reduce) render();
    };

    // The cursor is tracked over the whole window so the card always answers to it.
    const aim = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const look = { x: 0, y: 0 };
    const render = (time = 0) => {
      const t = time / 1000;
      look.x += (aim.x - look.x) * 0.07;
      look.y += (aim.y - look.y) * 0.07;
      const turn = reduce ? 0 : Math.sin(sky.progress * Math.PI) * -0.4;
      rig.rotation.y = look.x * 0.28 + turn + (reduce ? 0 : Math.sin(t * 0.6) * 0.03);
      rig.rotation.x = look.y * 0.1;
      plate.position.y = plateY + (reduce ? 0 : Math.sin(t * 0.9) * 0.04);
      pointerLight.position.x = look.x * 3;
      pointerLight.position.y = -look.y * 3;
      orbs.forEach(({ mesh, y }, i) => {
        mesh.position.y = y + (reduce ? 0 : Math.sin(t * 0.7 + i * 2) * 0.12);
      });
      renderer.render(scene, camera);
    };

    // Draw only while the card is on screen and the tab is visible.
    let running = false;
    const setRunning = (on: boolean) => {
      if (reduce || on === running) return;
      running = on;
      renderer.setAnimationLoop(on ? render : null);
    };
    const inView = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting));
    const sizes = new ResizeObserver(resize);

    let disposed = false;
    const image = new window.Image();
    image.src = profile.portrait;
    Promise.all([image.decode(), document.fonts.ready])
      .then(() => {
        if (disposed) return;
        // Crop to the waist and fade the lower edge, so the photo melts into the hills instead of ending in a line.
        const cut = document.createElement("canvas");
        cut.width = image.naturalWidth;
        cut.height = Math.min(image.naturalHeight, Math.round(image.naturalWidth * PHOTO_RATIO));
        const ctx = cut.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(image, 0, 0);
        const fade = ctx.createLinearGradient(0, cut.height * 0.76, 0, cut.height * 0.92);
        fade.addColorStop(0, "rgba(0,0,0,0)");
        fade.addColorStop(1, "rgba(0,0,0,1)");
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = fade;
        ctx.fillRect(0, 0, cut.width, cut.height);
        const texture = new THREE.CanvasTexture(cut);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        photoMaterial.map = texture;
        photoMaterial.needsUpdate = true;
        photo.visible = true;
        resize();
        render();
        sizes.observe(el);
        inView.observe(el);
        window.addEventListener("pointermove", onPointer, { passive: true });
        onReady();
      })
      .catch(() => {}); // Photo failed: keep the plain photo.

    return () => {
      disposed = true;
      renderer.setAnimationLoop(null);
      inView.disconnect();
      sizes.disconnect();
      window.removeEventListener("pointermove", onPointer);
      photoMaterial.map?.dispose();
      plateTexture.dispose();
      env.dispose();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onReady]);

  return <div ref={host} className="absolute inset-0" aria-hidden="true" />;
}
