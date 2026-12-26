import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import { ChevronRight, Volume2 } from 'lucide-react';
import { INVITATION } from '../data/invitation';
import { createCholaDoorTextures, createGraniteStoneTextures } from '../lib/cholaTextures';
import { CholaDivider } from './CholaMotifs';

interface TempleOpening3DProps {
  onComplete: (withSound: boolean) => void;
  onEnterWithSound?: () => void;
  onOpenSilently?: () => void;
}

/**
 * 3D Chola-inspired temple gateway scene with carved teak-and-bronze double doors,
 * granite mandapam pillars, warm flickering brass lamp lights, golden dust motes,
 * and smooth camera push-in as the massive doors swing open.
 */
const CholaTempleScene: React.FC<{ progressRef: React.MutableRefObject<number> }> = ({ progressRef }) => {
  const leftDoorPivot = useRef<THREE.Group>(null);
  const rightDoorPivot = useRef<THREE.Group>(null);
  const lampLeftRef = useRef<THREE.PointLight>(null);
  const lampRightRef = useRef<THREE.PointLight>(null);
  const innerGlowRef = useRef<THREE.PointLight>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const leftTex = useMemo(() => createCholaDoorTextures('left'), []);
  const rightTex = useMemo(() => createCholaDoorTextures('right'), []);
  const stoneTex = useMemo(() => createGraniteStoneTextures(), []);

  useEffect(() => {
    return () => {
      leftTex.map.dispose();
      leftTex.bumpMap.dispose();
      leftTex.roughnessMap.dispose();
      rightTex.map.dispose();
      rightTex.bumpMap.dispose();
      rightTex.roughnessMap.dispose();
      stoneTex.map.dispose();
      stoneTex.bumpMap.dispose();
    };
  }, [leftTex, rightTex, stoneTex]);

  // Golden dust particles in 3D space
  const particleGeo = useMemo(() => {
    const count = 140;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9.5;
      positions[i * 3 + 1] = (Math.random() - 0.45) * 7.5;
      positions[i * 3 + 2] = -2 + Math.random() * 7.5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => () => particleGeo.dispose(), [particleGeo]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = progressRef.current; // 0 → 1 across opening sequence

    // Smooth ease-in-out for massive heavy temple doors opening (starts at p = 0.22, finishes at p = 0.85)
    const doorRaw = Math.max(0, Math.min(1, (p - 0.2) / 0.65));
    const doorEase = doorRaw < 0.5
      ? 4 * doorRaw * doorRaw * doorRaw
      : 1 - Math.pow(-2 * doorRaw + 2, 3) / 2;

    const maxSwing = Math.PI * 0.56;
    if (leftDoorPivot.current) {
      leftDoorPivot.current.rotation.y = -doorEase * maxSwing;
    }
    if (rightDoorPivot.current) {
      rightDoorPivot.current.rotation.y = doorEase * maxSwing;
    }

    // Subtle dramatic camera push-in through the gateway
    const camZ = THREE.MathUtils.lerp(7.6, 3.9, Math.pow(p, 1.35));
    const camY = Math.sin(t * 0.35) * 0.04 + THREE.MathUtils.lerp(0.15, 0.08, p);
    state.camera.position.set(Math.sin(t * 0.22) * 0.08, camY, camZ);
    state.camera.lookAt(0, 0.12, -1.5);

    // Warm flickering brass oil lamp point lights
    const flickerL = 1 + Math.sin(t * 6.5) * 0.08 + Math.sin(t * 11.2) * 0.04;
    const flickerR = 1 + Math.sin(t * 5.9 + 1.4) * 0.08 + Math.cos(t * 9.8) * 0.04;
    if (lampLeftRef.current) lampLeftRef.current.intensity = 14 * flickerL * (0.55 + Math.min(1, p * 2.2) * 0.45);
    if (lampRightRef.current) lampRightRef.current.intensity = 14 * flickerR * (0.55 + Math.min(1, p * 2.2) * 0.45);

    // Golden sanctum light spilling out as the doors part
    if (innerGlowRef.current) {
      innerGlowRef.current.intensity = THREE.MathUtils.lerp(2, 42, doorEase);
    }

    // Gently rising golden dust particles
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.03;
      const arr = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 1; i < arr.length; i += 3) {
        arr[i] += delta * 0.16;
        if (arr[i] > 3.8) arr[i] = -3.4;
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const doorW = 1.62;
  const doorH = 4.25;
  const doorDepth = 0.18;

  return (
    <>
      <color attach="background" args={['#1B060B']} />
      <fog attach="fog" args={['#24080E', 5.5, 16]} />

      {/* Base subtle ambient light */}
      <ambientLight intensity={0.32} color="#D4AF62" />
      <directionalLight position={[0, 5, 5]} intensity={0.65} color="#F5D792" castShadow />

      {/* Warm brass vilakku lamp point lights flanking the carved temple doors */}
      <pointLight ref={lampLeftRef} position={[-2.15, -0.4, 1.35]} distance={9} decay={2} color="#F7B84F" intensity={12} />
      <pointLight ref={lampRightRef} position={[2.15, -0.4, 1.35]} distance={9} decay={2} color="#F7B84F" intensity={12} />

      {/* Radiant golden light emerging from inside the royal hall */}
      <pointLight ref={innerGlowRef} position={[0, 0.25, -1.6]} distance={12} decay={1.6} color="#FFD77B" intensity={4} />

      {/* Radiant back portal glow */}
      <mesh position={[0, 0.1, -2.1]}>
        <planeGeometry args={[6.4, 6.2]} />
        <meshBasicMaterial color="#E6B85C" transparent opacity={0.22} />
      </mesh>
      <mesh position={[0, 0.1, -1.9]}>
        <circleGeometry args={[1.95, 32]} />
        <meshBasicMaterial color="#FFE5A0" transparent opacity={0.26} />
      </mesh>

      {/* MASSIVE DOUBLE TEMPLE DOORS */}
      <group position={[0, 0.05, 0]}>
        {/* Left door hinged on outer left edge */}
        <group ref={leftDoorPivot} position={[-doorW, 0, 0]}>
          <mesh position={[doorW / 2, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[doorW, doorH, doorDepth]} />
            <meshStandardMaterial
              map={leftTex.map}
              bumpMap={leftTex.bumpMap}
              bumpScale={0.08}
              roughnessMap={leftTex.roughnessMap}
              roughness={0.58}
              metalness={0.48}
            />
          </mesh>
        </group>

        {/* Right door hinged on outer right edge */}
        <group ref={rightDoorPivot} position={[doorW, 0, 0]}>
          <mesh position={[-doorW / 2, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[doorW, doorH, doorDepth]} />
            <meshStandardMaterial
              map={rightTex.map}
              bumpMap={rightTex.bumpMap}
              bumpScale={0.08}
              roughnessMap={rightTex.roughnessMap}
              roughness={0.58}
              metalness={0.48}
            />
          </mesh>
        </group>
      </group>

      {/* CHOLA-INSPIRED CARVED GRANITE GATEWAY PILLARS & LINTEL */}
      {[-2.08, 2.08].map((x, idx) => (
        <group key={idx} position={[x, 0, 0.28]}>
          {/* Main pillar shaft */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.88, 4.9, 0.88]} />
            <meshStandardMaterial
              map={stoneTex.map}
              bumpMap={stoneTex.bumpMap}
              bumpScale={0.07}
              roughness={0.86}
              metalness={0.14}
            />
          </mesh>
          {/* Decorative bronze-gold collar bands */}
          {[-1.55, 0.05, 1.55].map((by, bi) => (
            <mesh key={bi} position={[0, by, 0]}>
              <boxGeometry args={[0.96, 0.14, 0.96]} />
              <meshStandardMaterial color="#B58940" roughness={0.38} metalness={0.78} />
            </mesh>
          ))}
          {/* Stepped Chola capital */}
          <mesh position={[0, 2.38, 0]}>
            <boxGeometry args={[1.18, 0.34, 1.12]} />
            <meshStandardMaterial map={stoneTex.map} bumpMap={stoneTex.bumpMap} bumpScale={0.05} roughness={0.8} />
          </mesh>
          {/* Heavy plinth base */}
          <mesh position={[0, -2.25, 0]}>
            <boxGeometry args={[1.14, 0.42, 1.14]} />
            <meshStandardMaterial map={stoneTex.map} roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Upper carved granite lintel & temple cornice */}
      <group position={[0, 2.55, 0.26]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[5.8, 0.68, 1.1]} />
          <meshStandardMaterial
            map={stoneTex.map}
            bumpMap={stoneTex.bumpMap}
            bumpScale={0.06}
            roughness={0.84}
          />
        </mesh>
        <mesh position={[0, -0.36, 0.05]}>
          <boxGeometry args={[5.2, 0.1, 1.12]} />
          <meshStandardMaterial color="#C89E4E" roughness={0.36} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0.48, -0.05]}>
          <boxGeometry args={[6.3, 0.34, 1.32]} />
          <meshStandardMaterial map={stoneTex.map} roughness={0.84} />
        </mesh>
        {/* Central ornamental brass kalasha finial */}
        <mesh position={[0, 0.88, 0.3]}>
          <coneGeometry args={[0.3, 0.62, 12]} />
          <meshStandardMaterial color="#E2BA64" roughness={0.28} metalness={0.88} />
        </mesh>
      </group>

      {/* Brass standing lamps (stylized 3D Kuthuvilakku flanking entrance) */}
      {[-2.12, 2.12].map((lx, idx) => (
        <group key={idx} position={[lx, -1.6, 1.25]}>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.05, 0.07, 1.55, 16]} />
            <meshStandardMaterial color="#C99D4E" roughness={0.3} metalness={0.85} />
          </mesh>
          <mesh position={[0, -0.78, 0]}>
            <cylinderGeometry args={[0.16, 0.32, 0.16, 20]} />
            <meshStandardMaterial color="#9E7334" roughness={0.35} metalness={0.85} />
          </mesh>
          <mesh position={[0, 0.8, 0]}>
            <cylinderGeometry args={[0.26, 0.12, 0.14, 20]} />
            <meshStandardMaterial color="#D4AF62" roughness={0.3} metalness={0.88} />
          </mesh>
          {/* Glowing oil lamp flame */}
          <mesh position={[0, 0.98, 0]}>
            <sphereGeometry args={[0.085, 12, 12]} />
            <meshBasicMaterial color="#FFF0B2" />
          </mesh>
        </group>
      ))}

      {/* Granite floor threshold */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.35, 0.5]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <meshStandardMaterial color="#1C110C" roughness={0.78} metalness={0.18} />
      </mesh>

      {/* Floating 3D golden dust motes */}
      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial
          color="#F6D88C"
          size={0.07}
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
};

export const TempleOpening3D: React.FC<TempleOpening3DProps> = ({
  onComplete,
  onEnterWithSound,
  onOpenSilently,
}) => {
  const [phase, setPhase] = useState<'gate' | 'opening' | 'reveal' | 'done'>('gate');
  const [webglFailed, setWebglFailed] = useState(false);
  const progressRef = useRef(0);
  const animStartRef = useRef<number | null>(null);
  const withSoundRef = useRef(false);

  const beginOpening = (withSound: boolean) => {
    if (phase !== 'gate') return;
    withSoundRef.current = withSound;
    // Start audio synchronously inside the click gesture for reliable iOS/Android autoplay
    if (withSound) {
      onEnterWithSound?.();
    } else {
      onOpenSilently?.();
    }
    setPhase('opening');
    animStartRef.current = performance.now();

    const duration = 3600; // 3.6s cinematic door opening & title reveal
    const tick = (now: number) => {
      if (animStartRef.current === null) return;
      const elapsed = now - animStartRef.current;
      const p = Math.min(1, elapsed / duration);
      progressRef.current = p;

      if (p >= 0.52 && p < 0.94) {
        setPhase('reveal');
      }
      if (p < 1) {
        window.requestAnimationFrame(tick);
      } else {
        setPhase('done');
        window.setTimeout(() => onComplete(withSoundRef.current), 450);
      }
    };
    window.requestAnimationFrame(tick);
  };

  const skipIntro = () => {
    animStartRef.current = null;
    progressRef.current = 1;
    // Start default background music immediately on first user tap without requiring a second click
    onEnterWithSound?.();
    setPhase('done');
    onComplete(true);
  };

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="opening-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#1B060B]"
        >
          {/* 3D WebGL Temple Gateway */}
          {!webglFailed ? (
            <div className="absolute inset-0">
              <Canvas
                shadows
                dpr={[1, 1.75]}
                camera={{ position: [0, 0.15, 7.6], fov: 44, near: 0.1, far: 40 }}
                gl={{ antialias: true, powerPreference: 'high-performance' }}
                onCreated={({ gl }) => {
                  gl.domElement.addEventListener('webglcontextlost', () => setWebglFailed(true));
                }}
              >
                <CholaTempleScene progressRef={progressRef} />
              </Canvas>
            </div>
          ) : (
            /* Graceful CSS fallback if WebGL is unavailable on very old phones */
            <div className="absolute inset-0 bg-chola-maroon flex items-center justify-center">
              <div className="relative h-full w-full flex">
                <motion.div
                  animate={phase === 'opening' || phase === 'reveal' ? { x: '-100%' } : { x: 0 }}
                  transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
                  className="h-full w-1/2 border-r-2 border-[#D4AF62]/70 bg-gradient-to-r from-[#1A0805] to-[#3B180E]"
                />
                <motion.div
                  animate={phase === 'opening' || phase === 'reveal' ? { x: '100%' } : { x: 0 }}
                  transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
                  className="h-full w-1/2 border-l-2 border-[#D4AF62]/70 bg-gradient-to-l from-[#1A0805] to-[#3B180E]"
                />
              </div>
            </div>
          )}

          {/* Subtle royal maroon vignette for cinema depth */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(255,215,130,0.06) 0%, rgba(53,11,18,0.45) 55%, rgba(21,16,13,0.92) 100%)',
            }}
          />

          {/* Skip Intro button (always accessible) */}
          <button
            type="button"
            onClick={skipIntro}
            className="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF62]/45 bg-[#15100D]/65 px-4 py-1.5 text-xs tracking-[0.22em] uppercase text-[#EED290] backdrop-blur-md transition hover:border-[#EED290] hover:bg-[#350B12]/80 cursor-pointer"
          >
            Skip Intro <ChevronRight className="h-3.5 w-3.5" />
          </button>

          {/* Center gate prompt */}
          <AnimatePresence>
            {phase === 'gate' && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.55 } }}
                transition={{ duration: 1.0, ease: 'easeOut' }}
                className="relative z-10 flex flex-col items-center rounded-3xl px-7 py-9 sm:px-12 sm:py-10 text-center"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(21,16,13,0.78) 0%, rgba(35,9,14,0.52) 56%, rgba(21,16,13,0) 82%)',
                }}
              >
                <p className="font-tamil text-sm sm:text-base tracking-wide text-[#FFF1C9] drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                  {INVITATION.headingTa}
                </p>
                <CholaDivider className="my-2 opacity-90" />
                <p className="font-royal text-[11px] sm:text-xs tracking-[0.38em] uppercase text-[#EED290] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                  {INVITATION.headingEn}
                </p>
                <h1 className="mt-4 font-display text-2xl sm:text-4xl md:text-5xl tracking-[0.06em] text-gold-shimmer drop-shadow-[0_5px_22px_rgba(0,0,0,0.95)]">
                  {INVITATION.groom}
                </h1>
                <span className="my-1 font-display text-xl sm:text-2xl text-[#EED290] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">&amp;</span>
                <h2 className="font-display text-2xl sm:text-4xl md:text-5xl tracking-[0.06em] text-gold-shimmer drop-shadow-[0_5px_22px_rgba(0,0,0,0.95)]">
                  {INVITATION.bride}
                </h2>
                <p className="mt-3 text-base sm:text-lg italic text-[#F5EBD7] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                  {INVITATION.dateDisplay} &bull; {INVITATION.timeDisplay}
                </p>

                <button
                  type="button"
                  onClick={() => beginOpening(true)}
                  className="group mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#EED290]/85 bg-gradient-to-b from-[#541720]/95 to-[#25070C]/98 px-8 py-3.5 font-royal text-xs sm:text-sm tracking-[0.26em] uppercase text-[#FFF1C9] shadow-[0_0_32px_rgba(212,175,98,0.38)] transition hover:scale-[1.03] hover:shadow-[0_0_46px_rgba(238,210,144,0.58)] cursor-pointer"
                >
                  <Volume2 className="h-4 w-4 text-[#EED290] transition group-hover:scale-110" />
                  BE PART OF OUR JOY
                </button>
                <button
                  type="button"
                  onClick={() => beginOpening(false)}
                  className="mt-3 rounded-full bg-[#15100D]/55 px-4 py-1 text-xs tracking-[0.24em] uppercase text-[#F5EBD7]/90 underline-offset-4 backdrop-blur-[2px] transition hover:text-[#FFF3D1] hover:underline cursor-pointer"
                >
                  Open Silently
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mid-sequence title reveal shining through the parting temple doors */}
          <AnimatePresence>
            {phase === 'reveal' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.08 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none relative z-10 flex flex-col items-center px-6 text-center"
              >
                <p className="font-tamil text-base sm:text-xl text-[#FFF1C8] drop-shadow-[0_2px_18px_rgba(212,175,98,0.8)]">
                  {INVITATION.subtitleTa}
                </p>
                <p className="mt-2 font-royal text-sm sm:text-xl tracking-[0.32em] uppercase text-gold-foil drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                  {INVITATION.subtitleEn}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
