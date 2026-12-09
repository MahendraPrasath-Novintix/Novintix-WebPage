"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motionAllowed, webglAvailable } from "@/lib/motion";
import { litOf, pheenixState } from "@/lib/pheenixState";
import { pillars } from "@/lib/site";

/**
 * PheeniX as a real 3D scene (desktop + motion + WebGL only; the SVG stays as
 * the fallback). The pinned timeline in Motion.tsx tweens `pheenixState`;
 * this scene only reads it, so there is one ScrollTrigger for the whole pin.
 */

// same icon paths as the SVG fallback (24x24 viewBox)
const ICONS = [
  "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  "M12 4v4M12 16v4M4 12h4M16 12h4M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18",
  "M13 2 4 14h7l-1 8 9-12h-7Z",
  "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6ZM8.5 12l2.5 2.5 4.5-5",
];

const AMBER = "#f5a302";

export function PheenixGL() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    if (!mq.matches || !motionAllowed() || !webglAvailable()) return;

    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      await document.fonts?.ready;
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      const disposables: { dispose: () => void }[] = [];
      const keep = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

      const canvasTex = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
        const cv = document.createElement("canvas");
        cv.width = w;
        cv.height = h;
        draw(cv.getContext("2d")!);
        const t = keep(new THREE.CanvasTexture(cv));
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8;
        return t;
      };
      const glowTex = canvasTex(256, 256, (c) => {
        const g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
        g.addColorStop(0, "rgba(255,190,60,1)");
        g.addColorStop(0.35, "rgba(255,140,0,.35)");
        g.addColorStop(1, "rgba(255,120,0,0)");
        c.fillStyle = g;
        c.fillRect(0, 0, 256, 256);
      });

      // ---------- lights ----------
      scene.add(new THREE.AmbientLight("#5d7f99", 0.9));
      const key = new THREE.DirectionalLight("#ffffff", 1.6);
      key.position.set(4, 9, 6);
      scene.add(key);
      const rim = new THREE.DirectionalLight("#ff9a1f", 1.2);
      rim.position.set(-6, 3, -6);
      scene.add(rim);
      const core = new THREE.PointLight(AMBER, 6, 14, 1.6);
      core.position.set(0, 1.2, 0);
      scene.add(core);

      const world = new THREE.Group();
      scene.add(world);

      // ---------- platform ----------
      const R = 3.1;
      const side = new THREE.Mesh(
        keep(new THREE.CylinderGeometry(R, R * 0.97, 0.55, 128, 1, true)),
        keep(new THREE.MeshStandardMaterial({ color: "#8a4700", metalness: 0.85, roughness: 0.3, emissive: "#3a1600", side: THREE.DoubleSide })),
      );
      side.position.y = -0.275;
      world.add(side);

      const topTex = canvasTex(1024, 1024, (c) => {
        const g = c.createLinearGradient(0, 0, 1024, 1024);
        g.addColorStop(0, "#ffc548");
        g.addColorStop(0.55, "#f5a302");
        g.addColorStop(1, "#e07800");
        c.fillStyle = g;
        c.fillRect(0, 0, 1024, 1024);
        c.strokeStyle = "rgba(6,18,27,.22)";
        c.lineWidth = 3;
        [420, 340, 250].forEach((r) => {
          c.beginPath();
          c.arc(512, 512, r, 0, Math.PI * 2);
          c.stroke();
        });
        c.fillStyle = "#06121b";
        c.textAlign = "center";
        const ff = getComputedStyle(document.body).getPropertyValue("--font-inter-tight") || "sans-serif";
        c.font = `700 150px ${ff}`;
        c.fillText("PheeniX", 512, 548);
        const mono = getComputedStyle(document.body).getPropertyValue("--font-mono-jb") || "monospace";
        c.font = `500 34px ${mono}`;
        c.globalAlpha = 0.75;
        c.fillText("A I   A C C E L E R A T O R   H U B", 512, 620);
      });
      const top = new THREE.Mesh(
        keep(new THREE.CircleGeometry(R, 128)),
        keep(new THREE.MeshStandardMaterial({ map: topTex, emissiveMap: topTex, emissive: "#ffffff", emissiveIntensity: 0.35, metalness: 0.35, roughness: 0.35 })),
      );
      top.rotation.x = -Math.PI / 2;
      world.add(top);

      const underGlow = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.55 })));
      underGlow.scale.set(11, 5, 1);
      underGlow.position.set(0, -0.6, 0);
      world.add(underGlow);

      // ---------- floor rings ----------
      const rings = new THREE.Group();
      world.add(rings);
      const ringMat = (o: number) => keep(new THREE.MeshBasicMaterial({ color: AMBER, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false }));
      const solid = new THREE.Mesh(keep(new THREE.TorusGeometry(4.1, 0.012, 6, 220)), keep(new THREE.MeshBasicMaterial({ color: "#f2eee7", transparent: true, opacity: 0.18 })));
      solid.rotation.x = Math.PI / 2;
      solid.position.y = -0.5;
      rings.add(solid);
      const dashed = new THREE.Group();
      const dashGeo = keep(new THREE.TorusGeometry(5.0, 0.02, 6, 24, 0.42));
      const dm = ringMat(0.6);
      for (let i = 0; i < 10; i++) {
        const m = new THREE.Mesh(dashGeo, dm);
        m.rotation.z = (i / 10) * Math.PI * 2;
        dashed.add(m);
      }
      dashed.rotation.x = Math.PI / 2;
      dashed.position.y = -0.5;
      rings.add(dashed);
      const outer = new THREE.Group();
      const dotGeo = keep(new THREE.SphereGeometry(0.025, 6, 6));
      const dotMat = keep(new THREE.MeshBasicMaterial({ color: "#f2eee7", transparent: true, opacity: 0.35 }));
      for (let i = 0; i < 90; i++) {
        const a = (i / 90) * Math.PI * 2;
        const m = new THREE.Mesh(dotGeo, dotMat);
        m.position.set(Math.cos(a) * 6.3, -0.5, Math.sin(a) * 6.3);
        outer.add(m);
      }
      rings.add(outer);

      // ---------- energy column ----------
      const nE = 700;
      const ep = new Float32Array(nE * 3);
      const eSeed = new Float32Array(nE);
      for (let i = 0; i < nE; i++) eSeed[i] = Math.random();
      const eGeo = keep(new THREE.BufferGeometry());
      eGeo.setAttribute("position", new THREE.BufferAttribute(ep, 3));
      const energy = new THREE.Points(
        eGeo,
        keep(new THREE.PointsMaterial({ color: "#ffc04d", size: 0.06, map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 })),
      );
      energy.frustumCulled = false;
      world.add(energy);

      // ---------- tiles ----------
      const TW = 1.55;
      const shape = new THREE.Shape();
      const rr = 0.26;
      const hw = TW / 2;
      shape.moveTo(-hw + rr, -hw);
      shape.lineTo(hw - rr, -hw);
      shape.quadraticCurveTo(hw, -hw, hw, -hw + rr);
      shape.lineTo(hw, hw - rr);
      shape.quadraticCurveTo(hw, hw, hw - rr, hw);
      shape.lineTo(-hw + rr, hw);
      shape.quadraticCurveTo(-hw, hw, -hw, hw - rr);
      shape.lineTo(-hw, -hw + rr);
      shape.quadraticCurveTo(-hw, -hw, -hw + rr, -hw);
      const tileGeo = keep(new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 4, curveSegments: 10 }));
      tileGeo.center();
      const edgePts = shape.getPoints(16).map((p) => new THREE.Vector3(p.x * 1.03, p.y * 1.03, 0.115));
      const edgeGeo = keep(new THREE.BufferGeometry().setFromPoints(edgePts));
      const faceGeo = keep(new THREE.PlaneGeometry(TW * 0.9, TW * 0.9));

      const slots = [
        { x: -3.5, y: 2.2, z: 0.6 },
        { x: -1.25, y: 2.85, z: -0.9 },
        { x: 1.25, y: 2.85, z: -0.9 },
        { x: 3.5, y: 2.2, z: 0.6 },
      ];
      const tiles = slots.map((s, i) => {
        const g = new THREE.Group();
        g.position.set(s.x, s.y, s.z);
        const mat = keep(new THREE.MeshStandardMaterial({ color: "#070b10", metalness: 0.7, roughness: 0.28, emissive: AMBER, emissiveIntensity: 0 }));
        const body = new THREE.Mesh(tileGeo, mat);
        g.add(body);
        const faceTex = canvasTex(512, 512, (c) => {
          c.strokeStyle = "#f2eee7";
          c.lineWidth = 1.5;
          c.lineCap = "round";
          c.lineJoin = "round";
          c.save();
          c.translate(256 - 24 * 6.2 * 0.5, 70);
          c.scale(6.2, 6.2);
          c.stroke(new Path2D(ICONS[i]));
          c.restore();
          const ff = getComputedStyle(document.body).getPropertyValue("--font-inter-tight") || "sans-serif";
          c.fillStyle = "#f2eee7";
          c.textAlign = "center";
          c.font = `600 64px ${ff}`;
          c.fillText(pillars[i], 256, 400);
          const mono = getComputedStyle(document.body).getPropertyValue("--font-mono-jb") || "monospace";
          c.font = `500 28px ${mono}`;
          c.fillStyle = AMBER;
          c.fillText(`0${i + 1}`, 256, 455);
        });
        const face = new THREE.Mesh(faceGeo, keep(new THREE.MeshBasicMaterial({ map: faceTex, transparent: true, depthWrite: false })));
        face.position.z = 0.112;
        g.add(face);
        const edgeMat = keep(new THREE.LineBasicMaterial({ color: AMBER, transparent: true, opacity: 0.15 }));
        g.add(new THREE.LineLoop(edgeGeo, edgeMat));
        const glowMat = keep(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }));
        const glow = new THREE.Sprite(glowMat);
        glow.scale.set(3.6, 3.6, 1);
        glow.position.z = -0.25;
        g.add(glow);
        world.add(g);

        // beam: tile → platform
        const start = new THREE.Vector3(s.x, s.y - TW / 2 - 0.05, s.z);
        const end = new THREE.Vector3((i - 1.5) * 0.7, 0.02, (i === 1 || i === 2 ? -0.6 : 0.4));
        const mid = new THREE.Vector3((start.x + end.x) / 2, 0.9, (start.z + end.z) / 2);
        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        const beamMat = keep(new THREE.MeshBasicMaterial({ color: "#8fb4c9", transparent: true, opacity: 0.3, depthWrite: false }));
        world.add(new THREE.Mesh(keep(new THREE.TubeGeometry(curve, 48, 0.012, 6)), beamMat));
        const pulseMat = keep(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.25 }));
        const pulses = [0, 1, 2].map(() => {
          const p = new THREE.Sprite(pulseMat);
          p.scale.setScalar(0.35);
          world.add(p);
          return p;
        });
        return { g, mat, edgeMat, glowMat, beamMat, pulseMat, curve, pulses, base: s.y, phase: 0 };
      });

      // ---------- sizing ----------
      const resize = () => {
        const r = canvas.getBoundingClientRect();
        renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
        camera.aspect = r.width / Math.max(1, r.height);
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(canvas);

      const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
      const onMove = (e: PointerEvent) => {
        mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      let visible = false;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(canvas);

      const tmp = new THREE.Vector3();
      let last = 0;
      const tick = (time: number) => {
        if (!visible) return;
        const dt = Math.min(0.05, time - last);
        last = time;
        const prog = pheenixState.progress;
        // camera orbits a quarter turn across the pin, nudged by the cursor
        const th = -0.3 + prog * 0.6 + mouse.x * 0.06;
        // fit the whole scene (rings + tiles) inside the canvas width at any aspect ratio
        const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const dist = Math.max(13.8, 6.1 / (tanHalf * Math.max(0.5, camera.aspect)));
        camera.position.set(Math.sin(th) * dist, 5.6 - prog * 0.8 - mouse.y * 0.35, Math.cos(th) * dist);
        camera.lookAt(0, 1.05, 0);

        rings.rotation.y += dt * 0.12;
        dashed.rotation.z -= dt * 0.25;
        outer.rotation.y -= dt * 0.05;

        let total = 0;
        tiles.forEach((t, i) => {
          const lit = litOf(i);
          total += lit;
          t.g.position.y = t.base + Math.sin(time * 1.1 + i * 1.3) * 0.09 + lit * 0.35;
          // tiles face the camera (yaw only), with a slight lean
          tmp.copy(camera.position);
          tmp.y = t.g.position.y;
          t.g.lookAt(tmp);
          t.g.rotateX(-0.08);
          t.g.scale.setScalar(1 + lit * 0.3);
          t.mat.emissiveIntensity = lit * 0.16;
          t.edgeMat.opacity = 0.15 + lit * 0.85;
          t.glowMat.opacity = lit * 0.6;
          t.beamMat.opacity = 0.2 + lit * 0.45;
          t.beamMat.color.set(lit > 0.5 ? AMBER : "#8fb4c9");
          t.pulseMat.opacity = 0.18 + lit * 0.82;
          t.phase += dt * (0.25 + lit * 0.55);
          t.pulses.forEach((p, k) => {
            t.curve.getPointAt((t.phase + k / 3) % 1, p.position);
          });
        });

        core.intensity = 4 + total * 3.5;
        (underGlow.material as InstanceType<typeof THREE.SpriteMaterial>).opacity = 0.4 + total * 0.12;
        top.material.emissiveIntensity = 0.3 + total * 0.08;

        // energy rises from the hub, faster and taller as layers come online
        const speed = 0.35 + total * 0.2;
        const height = 1.4 + total * 0.55;
        for (let i = 0; i < nE; i++) {
          const s = eSeed[i];
          const life = (time * speed * (0.6 + s * 0.8) + s * 10) % 1;
          const a = s * 60 + time * (0.4 + s);
          const rad = (0.25 + s * 1.9) * (1 - life * 0.55);
          ep[i * 3] = Math.cos(a) * rad;
          ep[i * 3 + 1] = 0.05 + life * height;
          ep[i * 3 + 2] = Math.sin(a) * rad;
        }
        eGeo.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);
      };
      gsap.ticker.add(tick);
      host.dataset.gl = "on";

      // leaving desktop width hands back to the SVG
      const onMq = () => {
        if (!mq.matches) {
          cleanup();
          cleanup = () => {};
        }
      };
      mq.addEventListener("change", onMq);

      cleanup = () => {
        gsap.ticker.remove(tick);
        mq.removeEventListener("change", onMq);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onMove);
        delete host.dataset.gl;
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pheenix-gl" />;
}
