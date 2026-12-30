"use client";
// The hero's 3D ruby (three.js): a faceted gem that turns slowly, leans toward the pointer and sinks as the page
// scrolls. Loaded only in the browser; with reduced motion it renders one still frame.
import { useEffect, useRef } from "react";

export default function Gem() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      const el = ref.current;
      if (disposed || !el) return;
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return; // no WebGL: the CSS glow stays on its own
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0, 7);

      const geo = new THREE.IcosahedronGeometry(1.35, 0);
      const mat = new THREE.MeshPhysicalMaterial({
        color: 0xd0142f, roughness: 0.04, metalness: 0, transmission: 0.55, thickness: 1.4, ior: 1.77,
        clearcoat: 1, clearcoatRoughness: 0.03, attenuationColor: new THREE.Color(0x7a0618), attenuationDistance: 0.9,
        envMapIntensity: 1.6, flatShading: true,
      });
      const gem = new THREE.Mesh(geo, mat);
      scene.add(gem);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0xff8a7a, transparent: true, opacity: 0.18 }));
      gem.add(edges);

      const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(3, 4, 5); scene.add(key);
      const warm = new THREE.PointLight(0xff4d3d, 40, 20); warm.position.set(-4, -2, 3); scene.add(warm);
      const cool = new THREE.PointLight(0x6a8dff, 18, 20); cool.position.set(4, -3, -2); scene.add(cool);

      // A few floating sparks around the gem.
      const N = 140, pos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const r = 2.2 + Math.random() * 2.6, t = Math.random() * Math.PI * 2, p = (Math.random() - 0.5) * Math.PI;
        pos.set([r * Math.cos(t) * Math.cos(p), r * Math.sin(p) * 0.8, r * Math.sin(t) * Math.cos(p)], i * 3);
      }
      const sparksGeo = new THREE.BufferGeometry();
      sparksGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const sparks = new THREE.Points(sparksGeo, new THREE.PointsMaterial({ color: 0xffb3a7, size: 0.025, transparent: true, opacity: 0.7 }));
      scene.add(sparks);

      const size = () => {
        const w = el.clientWidth, h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = w < 640 ? 9 : 7;
        camera.updateProjectionMatrix();
      };
      size();
      const ro = new ResizeObserver(size); ro.observe(el);

      let px = 0, py = 0, tx = 0, ty = 0, raf = 0, visible = true;
      const onMove = (e: PointerEvent) => { tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2; };
      addEventListener("pointermove", onMove, { passive: true });
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(el);

      const clock = new THREE.Clock();
      const frame = () => {
        raf = requestAnimationFrame(frame);
        if (!visible) return;
        const t = clock.getElapsedTime();
        const s = Math.min(scrollY / innerHeight, 1.5);
        px += (tx - px) * 0.05; py += (ty - py) * 0.05;
        gem.rotation.y = t * 0.25 + px * 0.6 + s * 2.2;
        gem.rotation.x = 0.35 + py * 0.4 + s * 0.8;
        gem.position.y = Math.sin(t * 0.9) * 0.08 - s * 1.2;
        gem.scale.setScalar(1 - s * 0.25);
        sparks.rotation.y = -t * 0.04 - s * 0.6;
        renderer.render(scene, camera);
      };
      if (still) renderer.render(scene, camera); else frame();
      el.classList.add("is-ready");

      cleanup = () => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener("pointermove", onMove);
        geo.dispose(); mat.dispose(); sparksGeo.dispose(); pmrem.dispose(); renderer.dispose();
        renderer.domElement.remove();
      };
    })();
    return () => { disposed = true; cleanup(); };
  }, []);
  return <div ref={ref} className="gem" aria-hidden="true" />;
}
