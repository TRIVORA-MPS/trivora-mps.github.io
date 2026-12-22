import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import * as THREE from 'three';
import { EDITORIAL_EASE } from '../MotionPrimitives';

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Procedural soft-box environment texture so brushed titanium & dark concrete
 * reflect realistic architectural studio light rather than flat black.
 */
function buildStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#07080a');

  // Overhead icy-white architectural strip
  const topStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 4),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#dce9f5'), side: THREE.DoubleSide })
  );
  topStrip.position.set(0, 12, -2);
  topStrip.rotation.x = Math.PI / 2;
  envScene.add(topStrip);

  // Subtle side rim strips
  const leftRim = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 12),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#5a6270'), side: THREE.DoubleSide })
  );
  leftRim.position.set(-14, 4, 2);
  leftRim.rotation.y = Math.PI / 2;
  envScene.add(leftRim);

  const rightRim = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 12),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#6b7280'), side: THREE.DoubleSide })
  );
  rightRim.position.set(14, 4, 2);
  rightRim.rotation.y = -Math.PI / 2;
  envScene.add(rightRim);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

/**
 * Subtle procedural brushed concrete / titanium roughness variation canvas texture.
 */
function createBrushedNoiseTexture(vertical = false): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 650; i++) {
    const shade = 100 + Math.floor(Math.random() * 60);
    ctx.fillStyle = `rgba(${shade},${shade},${shade},0.22)`;
    if (vertical) {
      ctx.fillRect(Math.random() * 256, 0, 1 + Math.random() * 2, 256);
    } else {
      ctx.fillRect(0, Math.random() * 256, 256, 1 + Math.random() * 1.5);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/**
 * Soft volumetric light beam cone shader (restrained architectural white / icy-blue).
 */
function createVolumetricBeamMaterial(colorHex: string, opacity: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uOpacity: { value: opacity },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        float fresnel = pow(abs(dot(vNormal, vViewDir)), 2.2);
        float verticalFade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.32, vUv.y);
        float breath = 0.92 + 0.08 * sin(uTime * 0.7 + vUv.y * 4.0);
        float alpha = fresnel * verticalFade * uOpacity * breath;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  });
}

/**
 * TRIVORA 2050 — Prototype Scenes 01 & 02:
 * Continuous scroll-driven Three.js architectural fly-through.
 * Scroll moves the camera across reflective black water, parts two monumental
 * brushed-titanium doors, and enters the immense Manifesto Hall.
 */
export function ArrivalManifestoExperience() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  // Scene 01 overlay motion (Arrival)
  const arrivalOpacity = useTransform(scrollYProgress, [0, 0.24, 0.38], [1, 1, 0]);
  const arrivalY = useTransform(scrollYProgress, [0, 0.38], [0, -70]);
  const arrivalScale = useTransform(scrollYProgress, [0, 0.38], [1, 0.95]);
  const arrivalEvents = useTransform(scrollYProgress, (v) => (v < 0.32 ? 'auto' : 'none'));

  // Scene 02 overlay motion (Manifesto Hall)
  const manifestoOpacity = useTransform(scrollYProgress, [0.56, 0.72, 1], [0, 1, 1]);
  const manifestoClip = useTransform(
    scrollYProgress,
    [0.56, 0.76],
    ['inset(0% 50% 0% 50%)', 'inset(0% 0% 0% 0%)']
  );
  const manifestoY = useTransform(scrollYProgress, [0.56, 0.78], [26, 0]);

  // Subtle ambient threshold flash as camera crosses the doorway
  const thresholdGlow = useTransform(scrollYProgress, [0.36, 0.50, 0.64], [0, 0.24, 0]);

  // Scene indicator label
  const [sceneLabel, setSceneLabel] = useState<'01 · ARRIVAL' | '02 · THRESHOLD' | '03 · MANIFESTO'>('01 · ARRIVAL');

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      if (v < 0.32) setSceneLabel('01 · ARRIVAL');
      else if (v < 0.58) setSceneLabel('02 · THRESHOLD');
      else setSceneLabel('03 · MANIFESTO');
    });
    return () => unsub();
  }, [scrollYProgress]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const host = canvasHostRef.current;
    if (!host) return;

    const isMobile = window.innerWidth < 768;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        powerPreference: isMobile ? 'low-power' : 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#050505');
    scene.fog = new THREE.FogExp2('#050505', 0.022);

    const envTexture = buildStudioEnvironment(renderer);
    scene.environment = envTexture;

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 54 : 44,
      host.clientWidth / Math.max(host.clientHeight, 1),
      0.1,
      140
    );
    camera.position.set(0, 2.35, 22);

    // Materials — brushed titanium, black architectural concrete, frosted optical glass
    const concreteNoise = createBrushedNoiseTexture(false);
    const metalNoise = createBrushedNoiseTexture(true);

    const concreteMat = new THREE.MeshStandardMaterial({
      color: '#111215',
      roughness: 0.78,
      metalness: 0.16,
      roughnessMap: concreteNoise,
    });

    const titaniumMat = new THREE.MeshStandardMaterial({
      color: '#2c3037',
      roughness: 0.28,
      metalness: 0.92,
      roughnessMap: metalNoise,
      envMapIntensity: 1.35,
    });

    const brightTrimMat = new THREE.MeshStandardMaterial({
      color: '#9aa0a8',
      roughness: 0.22,
      metalness: 0.95,
      envMapIntensity: 1.4,
    });

    const floorWaterMat = new THREE.MeshPhysicalMaterial({
      color: '#07080a',
      roughness: 0.08,
      metalness: 0.65,
      reflectivity: 0.95,
      clearcoat: 1.0,
      clearcoatRoughness: 0.07,
      envMapIntensity: 1.1,
    });

    // === REFLECTIVE WATER / OBSIDIAN FLOOR ===
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), floorWaterMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -14);
    scene.add(floor);

    // Subtle recessed architectural guide rails & progressive floor beacons leading into the entrance
    const guideLightMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#dce9f7'),
      transparent: true,
      opacity: 0.25,
    });
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 38), brightTrimMat);
      rail.position.set(side * 2.45, 0.02, 5);
      scene.add(rail);

      const railGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.04, 36), guideLightMat);
      railGlow.rotation.x = -Math.PI / 2;
      railGlow.position.set(side * 2.45, 0.045, 5);
      scene.add(railGlow);

      // Floor contact-shadow AO band along inner corridor bases
      const baseShadow = new THREE.Mesh(
        new THREE.PlaneGeometry(1.6, 40),
        new THREE.MeshBasicMaterial({
          color: '#020203',
          transparent: true,
          opacity: 0.55,
        })
      );
      baseShadow.rotation.x = -Math.PI / 2;
      baseShadow.position.set(side * 8.2, 0.01, 4);
      scene.add(baseShadow);
    }

    // === MONUMENTAL EXTERIOR HEADQUARTERS STRUCTURE (SCENE 01) ===
    const exteriorGroup = new THREE.Group();
    scene.add(exteriorGroup);

    // Towering left & right flanking concrete monolith walls framing the portal
    const flankLeft = new THREE.Mesh(new THREE.BoxGeometry(16, 22, 5.2), concreteMat);
    flankLeft.position.set(-10.8, 11, 0);
    exteriorGroup.add(flankLeft);

    const flankRight = new THREE.Mesh(new THREE.BoxGeometry(16, 22, 5.2), concreteMat);
    flankRight.position.set(10.8, 11, 0);
    exteriorGroup.add(flankRight);

    // Architectural concrete panel expansion joints & tiered relief ribs for realistic scale
    const ribMat = new THREE.MeshStandardMaterial({
      color: '#1b1d22',
      roughness: 0.42,
      metalness: 0.68,
    });
    for (let y = 2.8; y <= 19; y += 3.2) {
      for (const side of [-1, 1]) {
        const seam = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.06, 0.12), ribMat);
        seam.position.set(side * 10.8, y, 2.64);
        exteriorGroup.add(seam);
      }
    }

    // Stepped cantilevered lintel crowning the entrance
    const lintelMain = new THREE.Mesh(new THREE.BoxGeometry(38, 7.5, 5.6), concreteMat);
    lintelMain.position.set(0, 15.2, 0.2);
    exteriorGroup.add(lintelMain);

    const lintelUnderCove = new THREE.Mesh(
      new THREE.PlaneGeometry(6.2, 0.24),
      new THREE.MeshBasicMaterial({
        color: '#dbe9f8',
        transparent: true,
        opacity: 0.3,
        side: THREE.DoubleSide,
      })
    );
    lintelUnderCove.rotation.x = Math.PI / 2;
    lintelUnderCove.position.set(0, 11.34, 1.4);
    exteriorGroup.add(lintelUnderCove);

    const lintelBevel = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.32, 6.1), brightTrimMat);
    lintelBevel.position.set(0, 11.4, 0.25);
    exteriorGroup.add(lintelBevel);

    // Vertical machined titanium frame jambs & inner light strips
    const jambGlowMat = new THREE.MeshBasicMaterial({
      color: '#e6f1fc',
      transparent: true,
      opacity: 0.18,
    });
    for (const side of [-1, 1]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.32, 11.4, 6.0), brightTrimMat);
      jamb.position.set(side * 2.95, 5.7, 0.2);
      exteriorGroup.add(jamb);

      const jambGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 11.1), jambGlowMat);
      jambGlow.position.set(side * 2.78, 5.6, 2.8);
      exteriorGroup.add(jambGlow);

      // Distant architectural colonnade fins giving true monumental scale
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.75, 19, 2.4), concreteMat);
      fin.position.set(side * 8.2, 9.5, 5.4);
      exteriorGroup.add(fin);

      const finTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 19, 0.08), brightTrimMat);
      finTrim.position.set(side * 7.8, 9.5, 6.6);
      exteriorGroup.add(finTrim);

      const outerFin = new THREE.Mesh(new THREE.BoxGeometry(1.1, 24, 3.2), concreteMat);
      outerFin.position.set(side * 15.5, 12, 9.5);
      exteriorGroup.add(outerFin);

      // Grounded contact shadow plates beneath fins
      const finShadow = new THREE.Mesh(
        new THREE.PlaneGeometry(2.4, 3.6),
        new THREE.MeshBasicMaterial({ color: '#020203', transparent: true, opacity: 0.6 })
      );
      finShadow.rotation.x = -Math.PI / 2;
      finShadow.position.set(side * 8.2, 0.015, 5.4);
      exteriorGroup.add(finShadow);
    }

    // === TWO PARTING BRUSHED-TITANIUM PORTAL DOORS WITH MACHINED REVEAL GROOVES ===
    const doorLeftGroup = new THREE.Group();
    const doorRightGroup = new THREE.Group();
    const doorLeft = new THREE.Mesh(new THREE.BoxGeometry(2.86, 11.3, 0.55), titaniumMat);
    const doorRight = new THREE.Mesh(new THREE.BoxGeometry(2.86, 11.3, 0.55), titaniumMat);
    doorLeftGroup.add(doorLeft);
    doorRightGroup.add(doorRight);
    for (const y of [-3.2, 0, 3.2]) {
      const grooveL = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.045, 0.04), brightTrimMat);
      grooveL.position.set(0, y, 0.285);
      doorLeftGroup.add(grooveL);
      const grooveR = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.045, 0.04), brightTrimMat);
      grooveR.position.set(0, y, 0.285);
      doorRightGroup.add(grooveR);
    }
    doorLeftGroup.position.set(-1.44, 5.65, 0.6);
    doorRightGroup.position.set(1.44, 5.65, 0.6);
    scene.add(doorLeftGroup);
    scene.add(doorRightGroup);

    // Restrained central architectural seam (brightens gently on camera approach — never pierces headline)
    const seamGlowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#a8c4df'),
      transparent: true,
      opacity: 0.26,
    });
    const doorSeam = new THREE.Mesh(new THREE.PlaneGeometry(0.055, 11.2), seamGlowMat);
    doorSeam.position.set(0, 5.6, 0.89);
    scene.add(doorSeam);

    // Subtle interior glowing portal frame visible once doors open
    const portalBackLight = new THREE.Mesh(
      new THREE.PlaneGeometry(6.5, 11.6),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#d8e6f5'),
        transparent: true,
        opacity: 0.14,
      })
    );
    portalBackLight.position.set(0, 5.8, -0.8);
    scene.add(portalBackLight);

    // === THREE CONVERGING VOLUMETRIC LIGHT BEAMS (THREE FOUNDERS) ===
    const beamMatCenter = createVolumetricBeamMaterial('#dce9f7', 0.19);
    const beamMatSide = createVolumetricBeamMaterial('#c6dcf2', 0.14);

    const beamCenter = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 3.1, 38, 32, 1, true), beamMatCenter);
    beamCenter.position.set(0, 18.2, 2.2);
    scene.add(beamCenter);

    const beamLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 2.1, 38, 28, 1, true), beamMatSide);
    beamLeft.position.set(-5.6, 17.8, 3.0);
    beamLeft.rotation.z = -0.34;
    scene.add(beamLeft);

    const beamRight = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 2.1, 38, 28, 1, true), beamMatSide);
    beamRight.position.set(5.6, 17.8, 3.0);
    beamRight.rotation.z = 0.34;
    scene.add(beamRight);

    // === SCENE 02: IMMENSE MINIMALIST MANIFESTO HALL (BEHIND THE DOORS) ===
    const hallGroup = new THREE.Group();
    hallGroup.position.set(0, 0, -24);
    scene.add(hallGroup);

    // Towering ribbed concrete colonnade corridor walls
    for (let i = 0; i < 6; i++) {
      const zPos = 18 - i * 6.8;
      for (const side of [-1, 1]) {
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 18, 1.4), concreteMat);
        pillar.position.set(side * 10.5, 9, zPos);
        hallGroup.add(pillar);

        const wallPanel = new THREE.Mesh(new THREE.BoxGeometry(0.4, 18, 5.2), titaniumMat);
        wallPanel.position.set(side * 11.4, 9, zPos - 3.4);
        hallGroup.add(wallPanel);
      }

      // Dramatic overhead recessed light slot
      const ceilingBeam = new THREE.Mesh(
        new THREE.PlaneGeometry(18, 0.14),
        new THREE.MeshBasicMaterial({ color: new THREE.Color('#dbe8f5'), side: THREE.DoubleSide })
      );
      ceilingBeam.rotation.x = Math.PI / 2;
      ceilingBeam.position.set(0, 14.8, zPos);
      hallGroup.add(ceilingBeam);
    }

    // Distant serene monolithic horizon wall inside the hall
    const hallBackWall = new THREE.Mesh(new THREE.PlaneGeometry(36, 20), concreteMat);
    hallBackWall.position.set(0, 10, -22);
    hallGroup.add(hallBackWall);

    // Single luminous architectural slit at vanishing point
    const backSlit = new THREE.Mesh(
      new THREE.PlaneGeometry(0.18, 14),
      new THREE.MeshBasicMaterial({ color: new THREE.Color('#eaf3fc') })
    );
    backSlit.position.set(0, 7.5, -21.8);
    hallGroup.add(backSlit);

    // === ATMOSPHERIC DUST MOTES ===
    const dustCount = isMobile ? 110 : 220;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 28;
      dustPositions[i * 3 + 1] = 0.6 + Math.random() * 14;
      dustPositions[i * 3 + 2] = -36 + Math.random() * 56;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: '#dce9f7',
      size: 0.065,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // === LIGHTING (Restrained architectural platinum + icy edge glow) ===
    const hemiLight = new THREE.HemisphereLight('#c8d6e6', '#090a0c', 0.42);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#f4f7fb', 1.65);
    keyLight.position.set(6, 18, 14);
    scene.add(keyLight);

    const portalPointLight = new THREE.PointLight('#d8e9ff', 28, 36, 1.5);
    portalPointLight.position.set(0, 5.2, -3.5);
    scene.add(portalPointLight);

    const hallGlowLight = new THREE.PointLight('#e4eef8', 18, 42, 1.4);
    hallGlowLight.position.set(0, 11, -30);
    scene.add(hallGlowLight);

    // === INTERACTION STATE ===
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let smoothScroll = scrollYProgress.get();
    let isInView = true;

    const handlePointerMove = (e: PointerEvent) => {
      if (isMobile) return;
      pointer.targetX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.targetY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const handleResize = () => {
      if (!host) return;
      const w = host.clientWidth;
      const h = Math.max(host.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const io = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(host);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    // === ANIMATION LOOP ===
    const clock = new THREE.Clock();
    let rafId = 0;

    const frameInterval = isMobile ? 1000 / 30 : 0;
    let lastFrameTime = 0;
    const animate = (time: number) => {
      rafId = window.requestAnimationFrame(animate);
      if (!isInView || document.hidden) return;
      if (frameInterval > 0 && time - lastFrameTime < frameInterval) return;
      lastFrameTime = time;

      const elapsed = clock.getElapsedTime();
      const targetScroll = scrollYProgress.get();
      smoothScroll += (targetScroll - smoothScroll) * 0.075;
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      // Update volumetric beam shaders
      beamMatCenter.uniforms.uTime.value = elapsed;
      beamMatSide.uniforms.uTime.value = elapsed;

      // Progressive architectural lighting activation (15% -> 35%)
      const lightActivation = smoothstep(0.14, 0.35, smoothScroll);
      guideLightMat.opacity = 0.22 + lightActivation * 0.65;
      jambGlowMat.opacity = 0.16 + lightActivation * 0.72;
      lintelUnderCove.material.opacity = 0.25 + lightActivation * 0.65;

      // Door parting animation (35% -> 62%)
      const doorOpen = smoothstep(0.32, 0.6, smoothScroll);
      doorLeftGroup.position.x = -1.44 - doorOpen * 2.95;
      doorRightGroup.position.x = 1.44 + doorOpen * 2.95;
      doorSeam.visible = doorOpen < 0.06;

      // Physical camera glide forward from exterior monument through threshold into Manifesto Hall
      const camZ = THREE.MathUtils.lerp(24.8, -19.5, smoothstep(0.0, 0.88, smoothScroll));
      const camY =
        THREE.MathUtils.lerp(2.65, 3.6, smoothstep(0.0, 0.8, smoothScroll)) + pointer.y * -0.42;
      const camX = pointer.x * 1.15;

      // Seam brightens as the visitor approaches the opening
      seamGlowMat.opacity = 0.26 + smoothstep(0.02, 0.2, smoothScroll) * 0.65;

      // Subtle beam widening/fade as we enter the hall
      const beamFade = 1 - smoothstep(0.45, 0.7, smoothScroll);
      beamMatCenter.uniforms.uOpacity.value = 0.19 * beamFade;
      beamMatSide.uniforms.uOpacity.value = 0.14 * beamFade;

      camera.position.set(camX, camY, camZ);
      camera.lookAt(pointer.x * 0.25, 4.9 - smoothstep(0.35, 0.85, smoothScroll) * 0.6, camZ - 14);

      // Subtle FOV widening during threshold crossing
      const fovBoost = Math.sin(smoothstep(0.28, 0.68, smoothScroll) * Math.PI) * 9;
      camera.fov = (isMobile ? 54 : 44) + fovBoost;
      camera.updateProjectionMatrix();

      // Slight responsive key light drift
      keyLight.position.x = 6 + pointer.x * 5;
      portalPointLight.intensity = 28 + doorOpen * 42;

      // Gentle dust motes drift
      dust.position.y = Math.sin(elapsed * 0.18) * 0.35;
      dust.rotation.y = elapsed * 0.012;

      renderer.render(scene, camera);
    };

    animate(0);

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      envTexture.dispose();
      concreteNoise.dispose();
      metalNoise.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion, scrollYProgress]);

  const useFallback = webglFailed || Boolean(prefersReducedMotion);

  return (
    <div
      ref={wrapperRef}
      className={`relative bg-[#050505] ${useFallback ? 'min-h-screen' : 'h-[290svh]'}`}
    >
      {/* Sticky cinematic viewport */}
      <div className={`${useFallback ? 'relative' : 'sticky top-0 h-[100svh]'} w-full overflow-hidden bg-[#050505]`}>
        {/* Real-time Three.js architectural monument & fly-through */}
        {!useFallback ? (
          <div ref={canvasHostRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />
        ) : (
          /* High-craft architectural fallback for reduced-motion or WebGL-disabled devices */
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#050505] flex items-center justify-center overflow-hidden"
          >
            <img
              src="/images/hero-sculpture.webp"
              alt=""
              decoding="async"
              className="w-full h-full object-cover opacity-55"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 60% 55% at 50% 48%, transparent 15%, #050505 88%)',
              }}
            />
          </div>
        )}

        {/* Subtle threshold atmospheric light veil */}
        {!useFallback && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-[#e8f2ff] pointer-events-none"
            style={{ opacity: thresholdGlow }}
          />
        )}

        {/* Scene 01 — Arrival Overlay */}
        <motion.div
          style={
            useFallback
              ? undefined
              : {
                  opacity: arrivalOpacity,
                  y: arrivalY,
                  scale: arrivalScale,
                  pointerEvents: arrivalEvents,
                }
          }
          className={`${
            useFallback ? 'relative min-h-[100svh]' : 'absolute inset-0'
          } z-10 flex flex-col justify-between pt-28 pb-10`}
        >
          <div className="section-container flex-1 flex flex-col items-center justify-center text-center relative">
            {/* Soft radial contrast cushion so typography floats cleanly above the monument seam */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 52% 42% at 50% 48%, rgba(5,5,5,0.58) 0%, rgba(5,5,5,0.18) 55%, transparent 80%)',
              }}
            />

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EDITORIAL_EASE }}
              className="relative z-10 font-mono text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-[#DCE5EE]/85 mb-8"
            >
              TRIVORA
            </motion.p>

            <h1
              className="relative z-10 font-display font-semibold text-white tracking-[-0.04em] leading-[1.0] max-w-6xl"
              style={{ fontSize: 'clamp(2.2rem, 6.2vw, 5.75rem)' }}
            >
              <motion.span
                className="block sm:whitespace-nowrap"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.18, ease: EDITORIAL_EASE }}
              >
                The future isn’t found.
              </motion.span>
              <motion.span
                className="block text-[#A7B0BA] mt-1.5"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.34, ease: EDITORIAL_EASE }}
              >
                It’s built.
              </motion.span>
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: EDITORIAL_EASE }}
              className="relative z-10 mt-7 max-w-md text-sm sm:text-base text-[#D2D9E2] font-light tracking-[0.01em]"
            >
              Custom technology. Built around your ambition.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.64, ease: EDITORIAL_EASE }}
              className="relative z-10 mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full max-w-xs sm:w-auto sm:max-w-none"
            >
              <Link
                to="/start-project"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#050505] hover:bg-[#E4E8EE] px-7 py-3.5 text-sm font-medium transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  if (useFallback) {
                    document.getElementById('manifesto-static')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    window.scrollTo({
                      top: window.innerHeight * 1.9,
                      behavior: 'smooth',
                    });
                  }
                }}
                className="inline-flex items-center justify-center gap-2 border border-white/30 bg-[#050505]/40 backdrop-blur-sm hover:border-white text-white px-7 py-3.5 text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Explore TRIVORA</span>
              </button>
            </motion.div>
          </div>

          <div className="section-container flex items-center justify-between pt-6 border-t border-white/10">
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#85888E]">
              {sceneLabel}
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA]">
              <span className="hidden sm:inline">Scroll to enter</span>
              <ArrowDown className="w-3.5 h-3.5 scroll-indicator-line" />
            </span>
          </div>
        </motion.div>

        {/* Scene 02 — The Manifesto Hall Overlay */}
        <motion.div
          id="manifesto-static"
          style={
            useFallback
              ? undefined
              : {
                  opacity: manifestoOpacity,
                  clipPath: manifestoClip,
                  y: manifestoY,
                }
          }
          className={`${
            useFallback
              ? 'relative min-h-[75svh] bg-[#0B0C0E] border-t border-[#1E2024]'
              : 'absolute inset-0 pointer-events-none'
          } z-10 flex flex-col items-center justify-center text-center px-6`}
        >
          <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#8F9AA6] mb-8">
            02 · The Manifesto
          </p>
          <h2
            className="font-display font-semibold tracking-[-0.04em] leading-[0.96] text-white"
            style={{ fontSize: 'clamp(2.75rem, 8vw, 7.25rem)' }}
          >
            Your Vision.
            <br />
            <span className="text-[#9AA3AE]">Our Engineering.</span>
          </h2>
          <p className="mt-8 max-w-lg text-base sm:text-xl text-[#D4DCE4] font-light leading-relaxed">
            We turn complex ideas into meaningful digital products.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
