import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { createGraniteStoneTextures } from '../lib/cholaTextures';

gsap.registerPlugin(ScrollTrigger);

interface ScrollSceneProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

/**
 * Continuous Chola-inspired 3D granite mandapam corridor rendered behind the scrolling invitation.
 * Virtual camera travels smoothly from Hero (z = 8) through passing carved pillars, cross-lintels,
 * flickering kuthuvilakku oil lamps, and volumetric golden light shafts toward a glowing
 * Brihadeeswarar-inspired stepped sanctum vimana at the finale.
 */
const CholaMandapamCorridor: React.FC<ScrollSceneProps> = ({ progressRef, reducedMotion }) => {
  const stoneTex = useMemo(() => createGraniteStoneTextures(), []);
  const particlesRef = useRef<THREE.Points>(null);
  const lampGroupRef = useRef<THREE.Group>(null);
  const raysGroupRef = useRef<THREE.Group>(null);
  const vimanaRef = useRef<THREE.Group>(null);
  const smoothProgressRef = useRef(0);

  // Shared materials for optimal GPU batching on mobile & desktop
  const materials = useMemo(() => {
    const stone = new THREE.MeshStandardMaterial({
      map: stoneTex.map,
      bumpMap: stoneTex.bumpMap,
      bumpScale: 0.08,
      roughness: 0.84,
      metalness: 0.14,
    });
    const stoneDark = new THREE.MeshStandardMaterial({
      map: stoneTex.map,
      bumpMap: stoneTex.bumpMap,
      bumpScale: 0.06,
      color: '#5C3A2C',
      roughness: 0.88,
      metalness: 0.12,
    });
    const gold = new THREE.MeshStandardMaterial({
      color: '#D4AF62',
      roughness: 0.34,
      metalness: 0.85,
      emissive: '#3D260A',
      emissiveIntensity: 0.28,
    });
    const bronze = new THREE.MeshStandardMaterial({
      color: '#98713C',
      roughness: 0.42,
      metalness: 0.78,
    });
    const flame = new THREE.MeshBasicMaterial({
      color: '#FFE6A3',
    });
    const ray = new THREE.MeshBasicMaterial({
      color: '#EED290',
      transparent: true,
      opacity: 0.065,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const floor = new THREE.MeshStandardMaterial({
      color: '#190D0A',
      roughness: 0.68,
      metalness: 0.28,
    });
    return { stone, stoneDark, gold, bronze, flame, ray, floor };
  }, [stoneTex]);

  useEffect(() => {
    return () => {
      stoneTex.map.dispose();
      stoneTex.bumpMap.dispose();
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [stoneTex, materials]);

  // Corridor layout: 7 monumental pairs of carved Chola pillars gliding past the camera
  const bayPositions = useMemo(() => [1.5, -5.5, -12.5, -19.5, -26.5, -33.5, -40.5], []);

  // Golden dust particles distributed along the entire scroll journey
  const particleGeo = useMemo(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const count = isMobile ? 110 : 220;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = -2.6 + Math.random() * 7.8;
      positions[i * 3 + 2] = 6 - Math.random() * 54;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => () => particleGeo.dispose(), [particleGeo]);

  // Volumetric slanted light ray positions along corridor
  const raySpecs = useMemo(
    () => [
      { x: -3.2, z: -3, rotZ: -0.34, scaleY: 10 },
      { x: 3.4, z: -10, rotZ: 0.34, scaleY: 10.5 },
      { x: -3.4, z: -18, rotZ: -0.32, scaleY: 10 },
      { x: 3.2, z: -25, rotZ: 0.32, scaleY: 10.5 },
      { x: -3.1, z: -33, rotZ: -0.3, scaleY: 11 },
      { x: 3.1, z: -39, rotZ: 0.3, scaleY: 11 },
    ],
    []
  );

  // Subtle camera flight & breathing animation driven directly by scroll progress
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const targetP = reducedMotion ? 0 : progressRef.current;

    // Frame-rate independent smooth damping
    const damp = 1 - Math.exp(-delta * 6.5);
    smoothProgressRef.current += (targetP - smoothProgressRef.current) * damp;
    const p = smoothProgressRef.current;

    // Camera flies smoothly down the grand colonnade (z: 8.2 → -33.5)
    const camZ = THREE.MathUtils.lerp(8.2, -33.5, p);
    const swayX = reducedMotion ? 0 : Math.sin(p * Math.PI * 2.2) * 0.65 + Math.sin(t * 0.25) * 0.1;
    const camY = reducedMotion
      ? 0.25
      : THREE.MathUtils.lerp(0.15, 0.85, p) + Math.sin(p * Math.PI * 1.5) * 0.28 + Math.cos(t * 0.32) * 0.05;

    state.camera.position.set(swayX, camY, camZ);
    // Look smoothly deeper down the temple corridor toward the sanctum vimana
    const lookX = reducedMotion ? 0 : Math.sin(p * Math.PI * 2.2 + 0.3) * 0.25;
    const lookY = THREE.MathUtils.lerp(0.25, 1.35, Math.pow(p, 1.3));
    state.camera.lookAt(lookX, lookY, camZ - 14);

    // Subtle warm golden light ray pulse
    if (raysGroupRef.current && !reducedMotion) {
      raysGroupRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = 0.048 + Math.sin(t * 0.8 + i * 1.3) * 0.022;
      });
    }

    // Flickering warm brass lamp halos
    if (lampGroupRef.current && !reducedMotion) {
      lampGroupRef.current.children.forEach((child, i) => {
        const light = child as THREE.PointLight;
        if (light.isPointLight) {
          light.intensity = 15 + Math.sin(t * 5.2 + i * 1.7) * 2.4 + Math.cos(t * 8.1 + i) * 1.1;
        }
      });
    }

    // Gentle upward golden dust drift
    if (particlesRef.current && !reducedMotion) {
      const arr = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 1; i < arr.length; i += 3) {
        arr[i] += delta * 0.14;
        if (arr[i] > 5.2) arr[i] = -2.6;
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Subtle sanctum vimana radiant glow swell near the finale
    if (vimanaRef.current) {
      const rise = THREE.MathUtils.lerp(-0.4, 0.35, Math.pow(p, 1.25));
      vimanaRef.current.position.y = rise;
      vimanaRef.current.rotation.y = reducedMotion ? 0 : Math.sin(t * 0.18) * 0.03;
    }
  });

  return (
    <>
      <color attach="background" args={['#140709']} />
      <fog attach="fog" args={['#1F080C', 6, 36]} />

      {/* Warm royal ambient + top soft key light */}
      <ambientLight intensity={0.42} color="#D4AF62" />
      <directionalLight position={[0, 10, 8]} intensity={0.7} color="#F7DC9E" />
      <hemisphereLight args={['#EED290', '#21060A', 0.48]} />

      {/* Warm flickering lamp point lights placed rhythmically along the corridor */}
      <group ref={lampGroupRef}>
        <pointLight position={[-3.4, -0.4, -2]} distance={15} decay={2} color="#F6B84C" intensity={15} />
        <pointLight position={[3.4, -0.4, -9]} distance={15} decay={2} color="#F6B84C" intensity={15} />
        <pointLight position={[-3.4, -0.4, -19]} distance={16} decay={2} color="#F6B84C" intensity={16} />
        <pointLight position={[3.4, -0.4, -29]} distance={16} decay={2} color="#F6B84C" intensity={16} />
        <pointLight position={[0, 3.2, -42]} distance={24} decay={1.5} color="#FFD97D" intensity={34} />
      </group>

      {/* Polished dark granite mandapam floor with golden runner trim */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.85, -22]} receiveShadow>
        <planeGeometry args={[20, 74]} />
        <primitive object={materials.floor} attach="material" />
      </mesh>
      {[-3.2, 3.2].map((rx, idx) => (
        <mesh key={idx} rotation={[-Math.PI / 2, 0, 0]} position={[rx, -2.83, -22]}>
          <planeGeometry args={[0.14, 72]} />
          <primitive object={materials.gold} attach="material" />
        </mesh>
      ))}

      {/* Dark maroon carved outer corridor walls */}
      {[-7.2, 7.2].map((wx, idx) => (
        <mesh key={idx} position={[wx, 1.4, -22]} rotation={[0, idx === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
          <planeGeometry args={[70, 9.2]} />
          <primitive object={materials.stoneDark} attach="material" />
        </mesh>
      ))}

      {/* Repeating Monumental Chola Temple Pillar Bays & Overhead Cross Lintels */}
      {bayPositions.map((z, bi) => (
        <group key={bi} position={[0, 0, z]}>
          {[-4.75, 4.75].map((px, pi) => (
            <group key={pi} position={[px, 0.35, 0]}>
              {/* Heavy carved granite shaft */}
              <mesh material={materials.stone}>
                <boxGeometry args={[1.05, 6.4, 1.05]} />
              </mesh>
              {/* Stepped plinth base */}
              <mesh position={[0, -2.95, 0]} material={materials.stoneDark}>
                <boxGeometry args={[1.42, 0.56, 1.42]} />
              </mesh>
              {/* Antique gold ornamental collar bands */}
              {[-1.95, -0.35, 1.35].map((by, i) => (
                <mesh key={i} position={[0, by, 0]} material={materials.gold}>
                  <boxGeometry args={[1.16, 0.14, 1.16]} />
                </mesh>
              ))}
              {/* Carved lotus corbel capital */}
              <mesh position={[0, 2.85, 0]} material={materials.stoneDark}>
                <boxGeometry args={[1.55, 0.42, 1.45]} />
              </mesh>
              <mesh position={[0, 3.18, 0]} material={materials.bronze}>
                <boxGeometry args={[1.78, 0.18, 1.55]} />
              </mesh>

              {/* Traditional standing brass kuthuvilakku beside alternating pillars */}
              {bi % 2 === 0 && (
                <group position={[px < 0 ? 1.05 : -1.05, -2.2, 0.45]}>
                  <mesh material={materials.bronze}>
                    <cylinderGeometry args={[0.05, 0.08, 1.35, 10]} />
                  </mesh>
                  <mesh position={[0, -0.66, 0]} material={materials.bronze}>
                    <cylinderGeometry args={[0.14, 0.28, 0.14, 12]} />
                  </mesh>
                  <mesh position={[0, 0.68, 0]} material={materials.gold}>
                    <cylinderGeometry args={[0.22, 0.1, 0.12, 12]} />
                  </mesh>
                  <mesh position={[0, 0.86, 0]} material={materials.flame}>
                    <sphereGeometry args={[0.075, 10, 10]} />
                  </mesh>
                </group>
              )}
            </group>
          ))}

          {/* Overhead carved granite archway lintel beam */}
          <group position={[0, 3.9, 0]}>
            <mesh material={materials.stoneDark}>
              <boxGeometry args={[11.2, 0.72, 1.15]} />
            </mesh>
            <mesh position={[0, -0.38, 0]} material={materials.gold}>
              <boxGeometry args={[9.4, 0.08, 1.18]} />
            </mesh>
            {/* Central ornamental brass lotus medallion */}
            <mesh position={[0, -0.02, 0.58]} material={materials.gold}>
              <cylinderGeometry args={[0.32, 0.32, 0.08, 12]} />
            </mesh>
          </group>
        </group>
      ))}

      {/* Subtle Volumetric Golden Light Rays */}
      <group ref={raysGroupRef}>
        {raySpecs.map((r, i) => (
          <mesh
            key={i}
            position={[r.x, 1.5, r.z]}
            rotation={[0, 0.2, r.rotZ]}
          >
            <planeGeometry args={[2.1, r.scaleY]} />
            <meshBasicMaterial
              color="#F2CF82"
              transparent
              opacity={0.055}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>

      {/* Deep Sanctum Brihadeeswarar-Inspired Stepped 3D Vimana */}
      <group ref={vimanaRef} position={[0, -0.4, -46.5]}>
        {/* Warm celestial golden halo */}
        <mesh position={[0, 3.2, -1.8]}>
          <circleGeometry args={[7.2, 36]} />
          <meshBasicMaterial
            color="#EED290"
            transparent
            opacity={0.14}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Stepped pyramid tala tiers */}
        {[
          { w: 7.4, h: 1.4, y: -1.8 },
          { w: 6.2, h: 1.2, y: -0.5 },
          { w: 5.1, h: 1.1, y: 0.65 },
          { w: 4.1, h: 1.0, y: 1.7 },
          { w: 3.2, h: 0.95, y: 2.68 },
          { w: 2.4, h: 0.9, y: 3.6 },
          { w: 1.65, h: 0.85, y: 4.46 },
        ].map((tier, ti) => (
          <group key={ti} position={[0, tier.y, 0]}>
            <mesh material={materials.stoneDark}>
              <boxGeometry args={[tier.w, tier.h, tier.w * 0.68]} />
            </mesh>
            <mesh position={[0, tier.h / 2 - 0.05, tier.w * 0.345]} material={materials.gold}>
              <boxGeometry args={[tier.w * 0.94, 0.08, 0.08]} />
            </mesh>
          </group>
        ))}

        {/* Golden octagonal dome & kalasha finial */}
        <mesh position={[0, 5.45, 0]} material={materials.bronze}>
          <cylinderGeometry args={[0.62, 0.95, 1.05, 8]} />
        </mesh>
        <mesh position={[0, 6.45, 0]} material={materials.gold}>
          <coneGeometry args={[0.38, 1.1, 10]} />
        </mesh>
      </group>

      {/* Floating 3D golden dust motes */}
      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial
          color="#F7D990"
          size={0.085}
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

interface CholaScrollWorld3DProps {
  active: boolean;
}

export const CholaScrollWorld3D: React.FC<CholaScrollWorld3DProps> = ({ active }) => {
  const progressRef = useRef(0);
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq) {
      setReducedMotion(mq.matches);
    }
  }, []);

  useEffect(() => {
    if (!active || reducedMotion) return;

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.75,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    // Ensure accurate ScrollTrigger bounds after fonts, images & opening overlay settle
    const r1 = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    const r2 = window.setTimeout(() => ScrollTrigger.refresh(), 850);

    return () => {
      window.clearTimeout(r1);
      window.clearTimeout(r2);
      trigger.kill();
    };
  }, [active, reducedMotion]);

  if (!active || webglFailed) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.15, 8.2], fov: 48, near: 0.2, far: 80 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: false,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', () => setWebglFailed(true));
        }}
      >
        <CholaMandapamCorridor progressRef={progressRef} reducedMotion={reducedMotion} />
      </Canvas>
      {/* Subtle maroon-charcoal depth vignette so foreground gold text always reads crisply */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 48%, rgba(21,16,13,0.16) 0%, rgba(21,16,13,0.56) 100%)',
        }}
      />
    </div>
  );
};
