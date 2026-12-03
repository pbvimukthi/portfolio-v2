"use client";

import { createElement, useEffect, useRef, useState, type FC } from "react";
import * as THREE from "three";

export const CinematicCore: FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability
    try {
      const testCanvas = document.createElement("canvas");
      const gl = testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl");
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch {
      setWebglSupported(false);
      return;
    }

    // 1. Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x08090b, 0.035);

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 7;

    // 3. Renderer setup
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglSupported(false);
      return;
    }

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // 4. Group for all 3D core components
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // A. Central Sculptural Core (Geodesic Icosahedron)
    const coreGeometry = new THREE.IcosahedronGeometry(1.2, 2);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1a2333,
      emissive: 0x0c1322,
      roughness: 0.15,
      metalness: 0.9,
      reflectivity: 0.95,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    coreGroup.add(coreMesh);

    // B. Inner Glowing Energy Wireframe
    const wireGeometry = new THREE.IcosahedronGeometry(1.22, 1);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x5eead4,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wireMesh = new THREE.Mesh(wireGeometry, wireMaterial);
    coreGroup.add(wireMesh);

    // C. Gyroscopic Orbital Rings
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.95,
      roughness: 0.2,
      side: THREE.DoubleSide,
    });

    const ring1Geom = new THREE.TorusGeometry(1.9, 0.018, 16, 100);
    const ring1 = new THREE.Mesh(ring1Geom, ringMaterial);
    coreGroup.add(ring1);

    const ring2Geom = new THREE.TorusGeometry(2.3, 0.014, 16, 100);
    const ring2 = new THREE.Mesh(ring2Geom, ringMaterial);
    ring2.rotation.x = Math.PI * 0.45;
    ring2.rotation.y = Math.PI * 0.2;
    coreGroup.add(ring2);

    const ring3Geom = new THREE.TorusGeometry(2.7, 0.01, 16, 100);
    const ring3 = new THREE.Mesh(ring3Geom, ringMaterial);
    ring3.rotation.x = -Math.PI * 0.35;
    ring3.rotation.z = Math.PI * 0.25;
    coreGroup.add(ring3);

    // D. Ambient Floating Particle Constellation
    const particleCount = 220;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      const radius = 2.5 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      particlePositions[i] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i + 2] = radius * Math.cos(phi);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.035,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    coreGroup.add(particles);

    // 5. Cinematic Lighting
    const ambientLight = new THREE.AmbientLight(0x0f172a, 1.8);
    scene.add(ambientLight);

    // Key Light (Icy Sky Blue)
    const keyLight = new THREE.PointLight(0x38bdf8, 25, 20);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    // Fill Light (Subtle Violet / Lavender)
    const fillLight = new THREE.PointLight(0xa78bfa, 20, 20);
    fillLight.position.set(-5, -3, 3);
    scene.add(fillLight);

    // Back / Rim Light (Cyan Highlight)
    const rimLight = new THREE.PointLight(0x5eead4, 18, 15);
    rimLight.position.set(0, 4, -4);
    scene.add(rimLight);

    // 6. Smooth Mouse and Scroll Interpolation State
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const scroll = { current: 0, target: 0, progress: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse to -1..1
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      scroll.target = scrollY;
      scroll.progress = Math.min(1, Math.max(0, scrollY / maxScroll));
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // Initial sync
    handleScroll();

    // 7. Animation Loop with Multi-Section Choreography
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Smooth scroll lerp
      scroll.current += (scroll.target - scroll.current) * 0.08;
      const p = scroll.progress; // 0 (Hero) to 1 (Contact)

      // Idle rotations
      coreMesh.rotation.y = elapsedTime * 0.15;
      coreMesh.rotation.x = elapsedTime * 0.08;
      wireMesh.rotation.y = -elapsedTime * 0.12;

      ring1.rotation.z = elapsedTime * 0.2;
      ring1.rotation.x = Math.sin(elapsedTime * 0.15) * 0.3;

      ring2.rotation.y = elapsedTime * 0.25;
      ring2.rotation.z = Math.cos(elapsedTime * 0.18) * 0.4;

      ring3.rotation.x = -elapsedTime * 0.18;
      ring3.rotation.y = elapsedTime * 0.12;

      particles.rotation.y = elapsedTime * 0.04;

      // --- SCROLL CHOREOGRAPHY ---
      // Define positions based on scroll journey:
      // Hero (p=0.0): Center, behind portrait (x=0, y=0.2, z=-1.2)
      // About (p=0.2): Right side (x=2.2, y=0.3, z=0.5)
      // Skills (p=0.4): Left side (x=-2.4, y=-0.2, z=0.2)
      // Projects (p=0.65): Background center (x=1.5, y=-0.5, z=-1.5)
      // Journey (p=0.82): Tracking timeline (x=-1.8, y=0.0, z=-0.5)
      // Contact (p=1.0): Bottom Center glowing core (x=0, y=0.2, z=1.0)

      let targetX = 0;
      let targetY = 0;
      let targetZ = -1.2;
      let targetScale = 1.0;

      if (p < 0.2) {
        // Hero -> About
        const t = p / 0.2;
        targetX = THREE.MathUtils.lerp(0, 2.2, t);
        targetY = THREE.MathUtils.lerp(0.2, 0.1, t);
        targetZ = THREE.MathUtils.lerp(-1.2, 0.4, t);
        targetScale = THREE.MathUtils.lerp(1.0, 1.15, t);
      } else if (p < 0.45) {
        // About -> Skills
        const t = (p - 0.2) / 0.25;
        targetX = THREE.MathUtils.lerp(2.2, -2.3, t);
        targetY = THREE.MathUtils.lerp(0.1, -0.2, t);
        targetZ = THREE.MathUtils.lerp(0.4, 0.1, t);
        targetScale = THREE.MathUtils.lerp(1.15, 1.05, t);
      } else if (p < 0.7) {
        // Skills -> Projects
        const t = (p - 0.45) / 0.25;
        targetX = THREE.MathUtils.lerp(-2.3, 1.6, t);
        targetY = THREE.MathUtils.lerp(-0.2, -0.4, t);
        targetZ = THREE.MathUtils.lerp(0.1, -1.5, t);
        targetScale = THREE.MathUtils.lerp(1.05, 0.9, t);
      } else if (p < 0.88) {
        // Projects -> Journey
        const t = (p - 0.7) / 0.18;
        targetX = THREE.MathUtils.lerp(1.6, -1.8, t);
        targetY = THREE.MathUtils.lerp(-0.4, 0.0, t);
        targetZ = THREE.MathUtils.lerp(-1.5, -0.6, t);
        targetScale = THREE.MathUtils.lerp(0.9, 1.0, t);
      } else {
        // Journey -> Contact
        const t = (p - 0.88) / 0.12;
        targetX = THREE.MathUtils.lerp(-1.8, 0.0, t);
        targetY = THREE.MathUtils.lerp(0.0, 0.3, t);
        targetZ = THREE.MathUtils.lerp(-0.6, 0.8, t);
        targetScale = THREE.MathUtils.lerp(1.0, 1.3, t);
      }

      // Responsive adjustments for mobile: keep core centered and smaller
      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        targetX = 0;
        targetScale *= 0.65;
        targetZ = -1.8;
      }

      // Subtle mouse parallax influence
      const mouseParallaxX = mouse.x * 0.4;
      const mouseParallaxY = mouse.y * 0.3;

      coreGroup.position.x +=
        (targetX + mouseParallaxX - coreGroup.position.x) * 0.05;
      coreGroup.position.y +=
        (targetY + mouseParallaxY - coreGroup.position.y) * 0.05;
      coreGroup.position.z += (targetZ - coreGroup.position.z) * 0.05;

      const currentScale = coreGroup.scale.x;
      const nextScale = currentScale + (targetScale - currentScale) * 0.05;
      coreGroup.scale.set(nextScale, nextScale, nextScale);

      // Light breathing pulse
      const breathe = Math.sin(elapsedTime * 1.5) * 0.03;
      coreMesh.scale.set(1 + breathe, 1 + breathe, 1 + breathe);

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup resources on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      coreGeometry.dispose();
      coreMaterial.dispose();
      wireGeometry.dispose();
      wireMaterial.dispose();
      ring1Geom.dispose();
      ring2Geom.dispose();
      ring3Geom.dispose();
      ringMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  if (!webglSupported) {
    return createElement(
      "div",
      { className: "fixed inset-0 pointer-events-none z-0 overflow-hidden" },
      createElement("div", {
        className:
          "absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-accent-blue/10 via-accent-violet/10 to-accent/10 rounded-full blur-[100px] opacity-40 animate-pulse-slow",
      })
    );
  }

  return createElement("div", {
    ref: containerRef,
    className: "fixed inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-1000",
    style: { touchAction: "none" },
    "aria-hidden": true,
  });
};
