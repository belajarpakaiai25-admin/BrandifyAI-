"use client";

/**
 * Imperative Three.js scene — no R3F JSX, fully TypeScript-safe.
 * Uses useEffect to build the scene imperatively via Three.js API.
 */

import React, { useRef, useEffect, useState } from "react";
import * as THREE from "three";

interface BrandSceneProps {
  className?: string;
}

export function BrandScene({ className }: BrandSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Check capabilities
  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      if (!c.getContext("webgl") && !c.getContext("experimental-webgl")) {
        setWebglSupported(false);
      }
    } catch {
      setWebglSupported(false);
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!mountRef.current || !webglSupported) return;

    const el = mountRef.current;
    const W = el.clientWidth || 800;
    const H = el.clientHeight || 600;

    // ── Renderer ──────────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(W, H);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    // ── Scene & Camera ────────────────────────────────────────────────────────
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100);
    camera.position.set(0, 0, 6.5);

    // ── Lights ────────────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xffffff, 0.15));
    const gold = new THREE.PointLight(new THREE.Color("#C9A96E"), 0.8);
    gold.position.set(3, 3, 3);
    scene.add(gold);
    const warm = new THREE.PointLight(new THREE.Color("#4A3020"), 0.3);
    warm.position.set(-3, -2, -2);
    scene.add(warm);

    // ── Helpers ───────────────────────────────────────────────────────────────
    const goldColor = new THREE.Color("#C9A96E");
    const goldLightColor = new THREE.Color("#E5CF9A");

    function wireMat(opacity: number) {
      return new THREE.MeshBasicMaterial({
        color: goldColor,
        wireframe: true,
        transparent: true,
        opacity,
      });
    }

    // ── Brand Mark group ──────────────────────────────────────────────────────
    const brandGroup = new THREE.Group();
    scene.add(brandGroup);

    // Outer dodecahedron
    brandGroup.add(new THREE.Mesh(new THREE.DodecahedronGeometry(0.9, 0), wireMat(0.08)));
    // Mid icosahedron
    const icoMat = new THREE.MeshBasicMaterial({ color: goldLightColor, wireframe: true, transparent: true, opacity: 0.06 });
    brandGroup.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.65, 1), icoMat));
    // Inner sphere
    const innerMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 32, 32),
      new THREE.MeshStandardMaterial({
        color: goldColor,
        emissive: new THREE.Color("#8E7348"),
        emissiveIntensity: 0.6,
        roughness: 0.2,
        metalness: 0.9,
      })
    );
    brandGroup.add(innerMesh);
    // Orbit dot
    const orbitGroup = new THREE.Group();
    orbitGroup.rotation.set(0.4, 0, 0.3);
    const orbitDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.04, 16, 16),
      new THREE.MeshStandardMaterial({ color: goldLightColor, emissive: goldColor, emissiveIntensity: 1 })
    );
    orbitDot.position.x = 0.9;
    orbitGroup.add(orbitDot);
    brandGroup.add(orbitGroup);

    // ── Rings ─────────────────────────────────────────────────────────────────
    const rings: { mesh: THREE.Mesh; speed: number; baseRot: THREE.Euler }[] = [];
    if (!reducedMotion) {
      const ringDefs = [
        { r: 1.6, tube: 0.004, rx: 0.3,  ry: 0,   rz: 0,   speed: 0.5  },
        { r: 2.1, tube: 0.003, rx: 1.1,  ry: 0.4, rz: 0.2, speed: -0.3 },
        { r: 2.6, tube: 0.002, rx: 0.7,  ry: 1.2, rz: 0.6, speed: 0.2  },
      ];
      for (const d of ringDefs) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(d.r, d.tube, 16, 80),
          wireMat(0.12)
        );
        ring.rotation.set(d.rx, d.ry, d.rz);
        scene.add(ring);
        rings.push({ mesh: ring, speed: d.speed, baseRot: new THREE.Euler(d.rx, d.ry, d.rz) });
      }
    }

    // ── Particles ─────────────────────────────────────────────────────────────
    let particleGroup: THREE.Group | null = null;
    if (!reducedMotion) {
      const count = 80;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = 2.5 + Math.random() * 2.5;
        positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: goldColor, size: 0.012, sizeAttenuation: true, transparent: true, opacity: 0.35 }));
      particleGroup = new THREE.Group();
      particleGroup.add(pts);
      scene.add(particleGroup);
    }

    // ── Floating shapes ───────────────────────────────────────────────────────
    const floaters: { mesh: THREE.Mesh; baseY: number; delay: number }[] = [];
    if (!reducedMotion) {
      const shapeDefs: { pos: [number, number, number]; shape: string; delay: number }[] = [
        { pos: [-2.0, 0.4, -1.0], shape: "box",      delay: 0 },
        { pos: [2.1, -0.3, -0.8], shape: "cylinder",  delay: 2 },
        { pos: [0.5, 1.6, -1.5],  shape: "sphere",    delay: 4 },
        { pos: [-0.8, -1.5, -1.2], shape: "box",      delay: 1 },
      ];
      for (const d of shapeDefs) {
        let geo: THREE.BufferGeometry;
        if (d.shape === "box")      geo = new THREE.BoxGeometry(0.22, 0.22, 0.22);
        else if (d.shape === "sphere") geo = new THREE.SphereGeometry(0.12, 16, 16);
        else                        geo = new THREE.CylinderGeometry(0.08, 0.10, 0.24, 16);
        const mesh = new THREE.Mesh(geo, wireMat(0.18));
        mesh.position.set(...d.pos);
        scene.add(mesh);
        floaters.push({ mesh, baseY: d.pos[1], delay: d.delay });
      }
    }

    // ── Resize handler ────────────────────────────────────────────────────────
    const handleResize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // ── Tab visibility ────────────────────────────────────────────────────────
    let paused = false;
    const handleVis = () => { paused = document.hidden; };
    document.addEventListener("visibilitychange", handleVis);

    // ── Animation loop ────────────────────────────────────────────────────────
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (paused) return;

      const t = clock.getElapsedTime();

      // Brand mark
      brandGroup.rotation.y = t * 0.08;
      brandGroup.rotation.x = Math.sin(t * 0.12) * 0.06;
      const s = 1 + Math.sin(t * 0.6) * 0.03;
      innerMesh.scale.setScalar(s);

      // Rings
      for (const r of rings) {
        r.mesh.rotation.x = r.baseRot.x + t * r.speed * 0.4;
        r.mesh.rotation.y = r.baseRot.y + t * r.speed * 0.6;
        r.mesh.rotation.z = r.baseRot.z + t * r.speed * 0.2;
      }

      // Particles
      if (particleGroup) {
        particleGroup.rotation.y = t * 0.03;
        particleGroup.rotation.x = Math.sin(t * 0.015) * 0.1;
      }

      // Floaters
      for (const f of floaters) {
        const ft = t + f.delay;
        f.mesh.rotation.y = ft * 0.15;
        f.mesh.rotation.x = Math.sin(ft * 0.2) * 0.1;
        f.mesh.position.y = f.baseY + Math.sin(ft * 0.4) * 0.08;
      }

      // Camera dolly
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.5 - Math.min(t * 0.04, 1.0), 0.008);
      camera.position.y = Math.sin(t * 0.05) * 0.15;

      renderer.render(scene, camera);
    };
    animate();

    // ── Cleanup ───────────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVis);
      renderer.dispose();
      if (el.contains(renderer.domElement)) {
        el.removeChild(renderer.domElement);
      }
    };
  }, [webglSupported, reducedMotion]);

  if (!webglSupported) {
    return (
      <div className={className}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-32 h-32">
            <div className="absolute inset-0 rounded-full border border-gold/20" />
            <div className="absolute inset-4 rounded-full border border-gold/15" />
            <div className="absolute inset-8 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center">
              <span className="text-gold text-xl font-bold">B</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className={className}
      aria-hidden="true"
      style={{ overflow: "hidden" }}
    />
  );
}
