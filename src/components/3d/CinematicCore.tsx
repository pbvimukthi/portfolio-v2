"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { SCENE_PULSE_EVENT, type ScenePulseDetail } from "@/lib/utils";

interface SectionMood {
  camY: number;
  camZ: number;
  lookY: number;
  amplitude: number;
  opacity: number;
  accentMix: number; // 0 = cyan (#5eead4), 0.5 = blue (#38bdf8), 1 = violet (#a78bfa)
}

const SECTION_MOODS: Record<string, SectionMood> = {
  hero: {
    camY: 4.5,
    camZ: 9.6,
    lookY: -0.4,
    amplitude: 1.05,
    opacity: 0.94,
    accentMix: 0.12,
  },
  about: {
    camY: 6.4,
    camZ: 10.8,
    lookY: -1.1,
    amplitude: 0.52,
    opacity: 0.42,
    accentMix: 0.25,
  },
  skills: {
    camY: 5.8,
    camZ: 10.2,
    lookY: -0.9,
    amplitude: 0.66,
    opacity: 0.48,
    accentMix: 0.52,
  },
  projects: {
    camY: 6.9,
    camZ: 11.4,
    lookY: -1.2,
    amplitude: 0.42,
    opacity: 0.34,
    accentMix: 0.32,
  },
  journey: {
    camY: 5.6,
    camZ: 10.4,
    lookY: -0.85,
    amplitude: 0.62,
    opacity: 0.46,
    accentMix: 0.88,
  },
  contact: {
    camY: 4.8,
    camZ: 9.4,
    lookY: -0.5,
    amplitude: 0.88,
    opacity: 0.72,
    accentMix: 0.16,
  },
};

const TOPOLOGY_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uAmplitude;
  uniform vec2 uPointerWorld;
  uniform float uPointerStrength;
  uniform vec2 uPulseOrigin;
  uniform float uPulseRadius;
  uniform float uPulseStrength;

  varying vec3 vWorldPos;
  varying float vElevation;
  varying float vPointerGlow;
  varying float vPulseWave;
  varying vec2 vPlaneUv;

  float topologyHeight(vec2 p, float t) {
    // Rotated multi-octave harmonic waves for calm architectural topography
    float w1 = sin(p.x * 0.24 + t * 0.28) * cos(p.y * 0.20 - t * 0.21);
    float w2 = sin((p.x * 0.62 - p.y * 0.48) * 0.34 - t * 0.18) * 0.52;
    float w3 = cos((p.x * 0.35 + p.y * 0.72) * 0.55 + t * 0.14) * 0.24;
    // Gentle valley framing the central hero portrait silhouette
    float centerBowl = -0.35 * exp(-dot(p * vec2(0.14, 0.18), p * vec2(0.14, 0.18)));
    return (w1 + w2 + w3) * 0.85 + centerBowl;
  }

  void main() {
    vPlaneUv = uv;
    vec3 pos = position;

    // PlaneGeometry is in XY before rotation; map XY to horizontal XZ coordinates
    vec2 sampleCoord = pos.xy;
    float baseElevation = topologyHeight(sampleCoord, uTime) * uAmplitude;

    // Interactive damped pointer elevation & subtle concentric wave
    float pointerDist = length(sampleCoord - uPointerWorld);
    float pointerFalloff = exp(-pointerDist * pointerDist * 0.085);
    float pointerLift = pointerFalloff * (0.72 + 0.16 * sin(pointerDist * 2.2 - uTime * 3.0)) * uPointerStrength;

    // Telemetry pulse ring triggered by user actions (copy email, project inspect, etc.)
    float pulseDist = abs(length(sampleCoord - uPulseOrigin) - uPulseRadius);
    float pulseRing = exp(-pulseDist * pulseDist * 0.55) * uPulseStrength;

    float totalElevation = baseElevation + pointerLift + pulseRing * 0.55;
    pos.z += totalElevation;

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    vElevation = totalElevation;
    vPointerGlow = pointerFalloff * uPointerStrength;
    vPulseWave = pulseRing;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const TOPOLOGY_FRAGMENT_SHADER = /* glsl */ `
  uniform float uOpacity;
  uniform float uAccentMix;
  uniform vec3 uColorCyan;
  uniform vec3 uColorBlue;
  uniform vec3 uColorViolet;
  uniform vec3 uBgColor;

  varying vec3 vWorldPos;
  varying float vElevation;
  varying float vPointerGlow;
  varying float vPulseWave;
  varying vec2 vPlaneUv;

  float gridLine(vec2 coord, float scale, float thickness) {
    vec2 scaled = coord * scale;
    vec2 grid = abs(fract(scaled - 0.5) - 0.5) / max(fwidth(scaled), vec2(0.0005));
    float line = min(grid.x, grid.y);
    return 1.0 - smoothstep(thickness * 0.5, thickness * 1.4, line);
  }

  float contourLine(float value, float frequency, float thickness) {
    float scaled = value * frequency;
    float dist = abs(fract(scaled - 0.5) - 0.5) / max(fwidth(scaled), 0.0005);
    return 1.0 - smoothstep(thickness * 0.45, thickness * 1.35, dist);
  }

  void main() {
    // Architectural fine coordinate lattice + major grid lines
    float fineGrid = gridLine(vWorldPos.xz, 0.72, 0.95);
    float majorGrid = gridLine(vWorldPos.xz, 0.18, 1.15);

    // Elevation contour isolines (signature topographic look)
    float contours = contourLine(vElevation, 2.35, 1.15);

    // Smooth accent palette blend driven by active section mood
    vec3 primaryAccent = mix(uColorCyan, uColorBlue, smoothstep(0.0, 0.55, uAccentMix));
    vec3 secondaryAccent = mix(uColorBlue, uColorViolet, smoothstep(0.35, 1.0, uAccentMix));

    float crestFactor = smoothstep(-0.35, 1.15, vElevation);
    vec3 accentColor = mix(secondaryAccent, primaryAccent, crestFactor);

    // Base dark slate lines + luminous elevation contours
    vec3 slateLine = vec3(0.42, 0.49, 0.62);
    float baseSurfaceAlpha = fineGrid * 0.14 + majorGrid * 0.22 + contours * (0.28 + crestFactor * 0.34);

    // Pointer & pulse illumination
    float interactiveHighlight = vPointerGlow * (0.35 + contours * 0.55 + fineGrid * 0.25) + vPulseWave * 0.85;

    vec3 lineColor = mix(slateLine, accentColor, clamp(crestFactor * 0.72 + contours * 0.45 + vPointerGlow * 0.65, 0.0, 1.0));
    lineColor = mix(lineColor, uColorCyan, clamp(vPulseWave * 0.8, 0.0, 1.0));

    // Smooth elliptical edge fade + depth fog fade into #08090b
    vec2 centeredUv = (vPlaneUv - 0.5) * 2.0;
    float edgeFade = 1.0 - smoothstep(0.32, 0.98, length(centeredUv * vec2(1.0, 1.08)));
    float depthFade = 1.0 - smoothstep(5.0, 22.0, length(cameraPosition - vWorldPos));

    // Gentle dark translucent fill on high crests for depth volume without clouding text
    float fillAlpha = crestFactor * 0.035 * edgeFade;
    float totalAlpha = clamp((baseSurfaceAlpha + interactiveHighlight + fillAlpha) * edgeFade * depthFade * uOpacity, 0.0, 0.92);

    if (totalAlpha < 0.004) discard;

    vec3 finalColor = mix(uBgColor, lineColor, clamp(0.65 + interactiveHighlight * 0.35, 0.0, 1.0));
    gl_FragColor = vec4(finalColor, totalAlpha);
  }
`;

const NODE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uAmplitude;
  uniform float uPixelRatio;
  uniform vec2 uPointerWorld;
  uniform float uPointerStrength;
  uniform vec2 uPulseOrigin;
  uniform float uPulseRadius;
  uniform float uPulseStrength;

  attribute float aPhase;

  varying float vAlpha;
  varying float vHighlight;

  float topologyHeight(vec2 p, float t) {
    float w1 = sin(p.x * 0.24 + t * 0.28) * cos(p.y * 0.20 - t * 0.21);
    float w2 = sin((p.x * 0.62 - p.y * 0.48) * 0.34 - t * 0.18) * 0.52;
    float w3 = cos((p.x * 0.35 + p.y * 0.72) * 0.55 + t * 0.14) * 0.24;
    float centerBowl = -0.35 * exp(-dot(p * vec2(0.14, 0.18), p * vec2(0.14, 0.18)));
    return (w1 + w2 + w3) * 0.85 + centerBowl;
  }

  void main() {
    vec3 pos = position;
    vec2 sampleCoord = pos.xy;

    float baseElevation = topologyHeight(sampleCoord, uTime) * uAmplitude;
    float pointerDist = length(sampleCoord - uPointerWorld);
    float pointerFalloff = exp(-pointerDist * pointerDist * 0.085);
    float pointerLift = pointerFalloff * 0.72 * uPointerStrength;

    float pulseDist = abs(length(sampleCoord - uPulseOrigin) - uPulseRadius);
    float pulseRing = exp(-pulseDist * pulseDist * 0.55) * uPulseStrength;

    pos.z += baseElevation + pointerLift + pulseRing * 0.55 + 0.04;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = 0.65 + 0.35 * sin(uTime * 1.15 + aPhase);
    float highlight = clamp(pointerFalloff * uPointerStrength + pulseRing, 0.0, 1.0);
    vHighlight = highlight;
    vAlpha = twinkle * (0.42 + highlight * 0.58);

    float baseSize = 3.2 + highlight * 3.8;
    gl_PointSize = clamp(baseSize * uPixelRatio * (10.0 / max(-mvPosition.z, 1.0)), 1.5, 14.0);
  }
`;

const NODE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uOpacity;
  uniform float uAccentMix;
  uniform vec3 uColorCyan;
  uniform vec3 uColorBlue;
  uniform vec3 uColorViolet;

  varying float vAlpha;
  varying float vHighlight;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    // Crisp luminous core + soft radial halo (eliminates square pixel artifacts)
    float core = 1.0 - smoothstep(0.0, 0.18, dist);
    float halo = (1.0 - smoothstep(0.12, 0.5, dist)) * 0.45;
    float shape = core + halo;

    vec3 baseTint = mix(uColorBlue, uColorViolet, smoothstep(0.4, 1.0, uAccentMix));
    vec3 nodeColor = mix(baseTint, uColorCyan, clamp(0.45 + vHighlight * 0.55, 0.0, 1.0));
    nodeColor = mix(nodeColor, vec3(1.0), core * 0.55);

    gl_FragColor = vec4(nodeColor, shape * vAlpha * uOpacity);
  }
`;

export const ObsidianTopologyField: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Feature-check WebGL before initializing renderer
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") ||
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl");
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch {
      setWebglSupported(false);
      return;
    }

    const isCompactViewport = window.innerWidth < 768;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    camera.position.set(0, SECTION_MOODS.hero.camY, SECTION_MOODS.hero.camZ);
    camera.lookAt(0, SECTION_MOODS.hero.lookY, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isCompactViewport,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglSupported(false);
      return;
    }

    const getOptimalPixelRatio = () =>
      Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.75);

    renderer.setPixelRatio(getOptimalPixelRatio());
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // -----------------------------------------------------------------
    // Layer 1: Sculpted Topographical Contour Surface (1 draw call)
    // -----------------------------------------------------------------
    const planeWidth = 34;
    const planeDepth = 24;
    const segX = isCompactViewport ? 62 : 108;
    const segY = isCompactViewport ? 46 : 78;

    const planeGeometry = new THREE.PlaneGeometry(planeWidth, planeDepth, segX, segY);

    const sharedUniforms = {
      uTime: { value: 0 },
      uAmplitude: { value: SECTION_MOODS.hero.amplitude },
      uOpacity: { value: SECTION_MOODS.hero.opacity },
      uAccentMix: { value: SECTION_MOODS.hero.accentMix },
      uPointerWorld: { value: new THREE.Vector2(0, 0) },
      uPointerStrength: { value: 0 },
      uPulseOrigin: { value: new THREE.Vector2(0, 0) },
      uPulseRadius: { value: 0 },
      uPulseStrength: { value: 0 },
      uPixelRatio: { value: getOptimalPixelRatio() },
      uColorCyan: { value: new THREE.Color(0x5eead4) },
      uColorBlue: { value: new THREE.Color(0x38bdf8) },
      uColorViolet: { value: new THREE.Color(0xa78bfa) },
      uBgColor: { value: new THREE.Color(0x08090b) },
    };

    const surfaceMaterial = new THREE.ShaderMaterial({
      vertexShader: TOPOLOGY_VERTEX_SHADER,
      fragmentShader: TOPOLOGY_FRAGMENT_SHADER,
      uniforms: sharedUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const surfaceMesh = new THREE.Mesh(planeGeometry, surfaceMaterial);
    surfaceMesh.rotation.x = -Math.PI / 2;
    surfaceMesh.position.y = -2.15;
    scene.add(surfaceMesh);

    // -----------------------------------------------------------------
    // Layer 2: Synchronized Anchor Telemetry Nodes (1 draw call)
    // -----------------------------------------------------------------
    const nodeCols = isCompactViewport ? 7 : 12;
    const nodeRows = isCompactViewport ? 5 : 8;
    const nodeCount = nodeCols * nodeRows;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodePhases = new Float32Array(nodeCount);

    let idx = 0;
    for (let r = 0; r < nodeRows; r++) {
      for (let c = 0; c < nodeCols; c++) {
        const u = (c + 0.5) / nodeCols - 0.5;
        const v = (r + 0.5) / nodeRows - 0.5;
        // Slight deterministic jitter so nodes feel organic rather than rigid
        const jitterX = Math.sin(r * 12.9898 + c * 78.233) * 0.45;
        const jitterY = Math.cos(r * 39.346 + c * 11.135) * 0.45;
        nodePositions[idx * 3] = u * (planeWidth * 0.72) + jitterX;
        nodePositions[idx * 3 + 1] = v * (planeDepth * 0.72) + jitterY;
        nodePositions[idx * 3 + 2] = 0;
        nodePhases[idx] = (r * 0.7 + c * 1.3) % (Math.PI * 2);
        idx++;
      }
    }

    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    nodeGeometry.setAttribute("aPhase", new THREE.BufferAttribute(nodePhases, 1));

    const nodeMaterial = new THREE.ShaderMaterial({
      vertexShader: NODE_VERTEX_SHADER,
      fragmentShader: NODE_FRAGMENT_SHADER,
      uniforms: sharedUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const nodePoints = new THREE.Points(nodeGeometry, nodeMaterial);
    nodePoints.rotation.x = -Math.PI / 2;
    nodePoints.position.y = -2.15;
    scene.add(nodePoints);

    // -----------------------------------------------------------------
    // Section Mood Tracking via IntersectionObserver (No Scroll Scrubbing)
    // -----------------------------------------------------------------
    let targetMood: SectionMood = SECTION_MOODS.hero;
    const currentMood: SectionMood = { ...SECTION_MOODS.hero };
    const visibleSections = new Map<string, number>();

    const updateActiveMood = () => {
      let bestId = "hero";
      let bestRatio = -1;
      visibleSections.forEach((ratio, id) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      });
      if (bestRatio > 0 && SECTION_MOODS[bestId]) {
        targetMood = SECTION_MOODS[bestId];
      }
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleSections.set(entry.target.id, entry.intersectionRatio);
        }
        updateActiveMood();
      },
      { threshold: [0, 0.15, 0.35, 0.55, 0.75] }
    );

    const observeSections = () => {
      Object.keys(SECTION_MOODS).forEach((id) => {
        const el = document.getElementById(id);
        if (el) sectionObserver.observe(el);
      });
    };
    observeSections();
    const lateObserveTimer = window.setTimeout(observeSections, 500);

    // -----------------------------------------------------------------
    // Pointer Raycasting onto Topology Plane + Action Pulse Events
    // -----------------------------------------------------------------
    const pointerNdc = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };
    const pointerWorldTarget = new THREE.Vector2(0, 0);
    const pointerWorldCurrent = new THREE.Vector2(0, 0);
    let pointerStrengthCurrent = 0;

    const raycaster = new THREE.Raycaster();
    const horizontalPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 2.15);
    const rayHit = new THREE.Vector3();
    const rayNdcVec = new THREE.Vector2();

    const projectToPlaneCoords = (normX: number, normY: number, out: THREE.Vector2) => {
      rayNdcVec.set(normX * 2 - 1, -(normY * 2 - 1));
      raycaster.setFromCamera(rayNdcVec, camera);
      if (raycaster.ray.intersectPlane(horizontalPlane, rayHit)) {
        // PlaneGeometry rotated -PI/2 around X maps local (x, y) -> world (x, -z)
        out.set(
          THREE.MathUtils.clamp(rayHit.x, -14, 14),
          THREE.MathUtils.clamp(-rayHit.z, -10, 10)
        );
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = e.clientX / Math.max(window.innerWidth, 1);
      const ny = e.clientY / Math.max(window.innerHeight, 1);
      pointerNdc.targetX = nx * 2 - 1;
      pointerNdc.targetY = -(ny * 2 - 1);
      pointerNdc.active = true;
      projectToPlaneCoords(nx, ny, pointerWorldTarget);
    };

    const handlePointerLeave = () => {
      pointerNdc.active = false;
    };

    // Pulse state
    const pulseState = { active: false, radius: 0, strength: 0 };
    const handleScenePulse = (event: Event) => {
      if (prefersReducedMotion) return;
      const custom = event as CustomEvent<ScenePulseDetail>;
      const nx = custom.detail?.x ?? 0.5;
      const ny = custom.detail?.y ?? 0.5;
      const intensity = THREE.MathUtils.clamp(custom.detail?.intensity ?? 1, 0.4, 1.5);
      projectToPlaneCoords(nx, ny, sharedUniforms.uPulseOrigin.value);
      pulseState.active = true;
      pulseState.radius = 0.2;
      pulseState.strength = intensity;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener(SCENE_PULSE_EVENT, handleScenePulse);

    // -----------------------------------------------------------------
    // Resize, Visibility, Context Loss & Reduced Motion Handling
    // -----------------------------------------------------------------
    let isContextLost = false;
    let isTabHidden = document.hidden;
    let rafId = 0;

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      const dpr = getOptimalPixelRatio();
      renderer.setPixelRatio(dpr);
      renderer.setSize(window.innerWidth, window.innerHeight);
      sharedUniforms.uPixelRatio.value = dpr;
      if (prefersReducedMotion && !isContextLost) {
        renderer.render(scene, camera);
      }
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
      cancelAnimationFrame(rafId);
    };

    const handleContextRestored = () => {
      isContextLost = false;
      if (!prefersReducedMotion && !isTabHidden) {
        lastTimestamp = performance.now();
        rafId = requestAnimationFrame(animate);
      } else {
        renderer.render(scene, camera);
      }
    };

    const handleVisibilityChange = () => {
      isTabHidden = document.hidden;
      if (isTabHidden) {
        cancelAnimationFrame(rafId);
      } else if (!prefersReducedMotion && !isContextLost) {
        lastTimestamp = performance.now();
        rafId = requestAnimationFrame(animate);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        cancelAnimationFrame(rafId);
        sharedUniforms.uPointerStrength.value = 0;
        sharedUniforms.uPulseStrength.value = 0;
        renderer.render(scene, camera);
      } else if (!isTabHidden && !isContextLost) {
        lastTimestamp = performance.now();
        rafId = requestAnimationFrame(animate);
      }
    };

    window.addEventListener("resize", handleResize);
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", handleContextRestored);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);

    // -----------------------------------------------------------------
    // Animation Loop (Delta-clamped, Zero Per-Frame Allocations)
    // -----------------------------------------------------------------
    let elapsed = 0;
    let lastTimestamp = performance.now();

    const animate = (now: number) => {
      if (isContextLost || isTabHidden || prefersReducedMotion) return;
      rafId = requestAnimationFrame(animate);

      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;
      elapsed += dt;

      // Exponential frame-rate-independent smoothing
      const moodAlpha = 1 - Math.exp(-dt * 2.2);
      const pointerAlpha = 1 - Math.exp(-dt * 6.5);

      currentMood.camY += (targetMood.camY - currentMood.camY) * moodAlpha;
      currentMood.camZ += (targetMood.camZ - currentMood.camZ) * moodAlpha;
      currentMood.lookY += (targetMood.lookY - currentMood.lookY) * moodAlpha;
      currentMood.amplitude += (targetMood.amplitude - currentMood.amplitude) * moodAlpha;
      currentMood.opacity += (targetMood.opacity - currentMood.opacity) * moodAlpha;
      currentMood.accentMix += (targetMood.accentMix - currentMood.accentMix) * moodAlpha;

      pointerNdc.x += (pointerNdc.targetX - pointerNdc.x) * pointerAlpha;
      pointerNdc.y += (pointerNdc.targetY - pointerNdc.y) * pointerAlpha;

      pointerWorldCurrent.lerp(pointerWorldTarget, pointerAlpha);
      const strengthTarget = pointerNdc.active ? 1.0 : 0.0;
      pointerStrengthCurrent += (strengthTarget - pointerStrengthCurrent) * (1 - Math.exp(-dt * 4.5));

      // Subtle camera breathing + restrained pointer vantage drift
      const camX = pointerNdc.x * 0.55;
      const camY = currentMood.camY + pointerNdc.y * 0.28 + Math.sin(elapsed * 0.35) * 0.1;
      camera.position.set(camX, camY, currentMood.camZ);
      camera.lookAt(pointerNdc.x * 0.25, currentMood.lookY, 0);

      // Telemetry pulse propagation
      if (pulseState.active) {
        pulseState.radius += dt * 7.8;
        pulseState.strength *= Math.exp(-dt * 1.45);
        if (pulseState.strength < 0.015 || pulseState.radius > 20) {
          pulseState.active = false;
          pulseState.strength = 0;
        }
      }

      sharedUniforms.uTime.value = elapsed;
      sharedUniforms.uAmplitude.value = currentMood.amplitude;
      sharedUniforms.uOpacity.value = currentMood.opacity;
      sharedUniforms.uAccentMix.value = currentMood.accentMix;
      sharedUniforms.uPointerWorld.value.copy(pointerWorldCurrent);
      sharedUniforms.uPointerStrength.value = pointerStrengthCurrent;
      sharedUniforms.uPulseRadius.value = pulseState.radius;
      sharedUniforms.uPulseStrength.value = pulseState.strength;

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      sharedUniforms.uTime.value = 1.6;
      renderer.render(scene, camera);
    } else {
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(lateObserveTimer);
      sectionObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener(SCENE_PULSE_EVENT, handleScenePulse);
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", handleContextRestored);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);

      planeGeometry.dispose();
      surfaceMaterial.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglSupported) {
    return (
      <div
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_65%,rgba(56,189,248,0.08),rgba(94,234,212,0.04)_45%,transparent_80%)]" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};

// Preserve existing export name for layout compatibility
export const CinematicCore = ObsidianTopologyField;
