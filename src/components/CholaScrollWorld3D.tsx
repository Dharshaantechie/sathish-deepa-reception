import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

interface AmbientSceneProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

/**
 * Clean, uncluttered 3D Royal Gold ambient layer floating transparently over the
 * deep royal maroon lighting and fixed full-page couple background video.
 * Zero pillars, zero columns, zero beams, zero architectural tunnels — purely
 * delicate floating antique-gold ornamental rings, subtle lotus diamonds, soft
 * glowing bokeh light orbs, and multi-depth golden dust particles responding to scroll.
 */
const RoyalGoldAmbientScene: React.FC<AmbientSceneProps> = ({ progressRef, reducedMotion }) => {
  const dustNearRef = useRef<THREE.Points>(null);
  const dustFarRef = useRef<THREE.Points>(null);
  const ornamentsRef = useRef<THREE.Group>(null);
  const lightsRef = useRef<THREE.Group>(null);
  const smoothProgressRef = useRef(0);

  // Delicate antique-gold hairline materials
  const materials = useMemo(() => {
    const goldWire = new THREE.MeshBasicMaterial({
      color: '#D4AF62',
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const goldBright = new THREE.MeshBasicMaterial({
      color: '#F3D998',
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const bokeh = new THREE.MeshBasicMaterial({
      color: '#D4AF62',
      transparent: true,
      opacity: 0.045,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { goldWire, goldBright, bokeh };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  // Multi-depth golden dust particle layers (near foreground + deep background parallax)
  const { nearGeo, farGeo } = useMemo(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const nearCount = isMobile ? 65 : 130;
    const farCount = isMobile ? 75 : 160;

    const buildGeo = (count: number, spreadX: number, spreadY: number, zMin: number, zMax: number) => {
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * spreadX;
        positions[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
        positions[i * 3 + 2] = zMin + Math.random() * (zMax - zMin);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      return g;
    };

    return {
      nearGeo: buildGeo(nearCount, 18, 12, -2, 6),
      farGeo: buildGeo(farCount, 28, 18, -28, -4),
    };
  }, []);

  useEffect(() => {
    return () => {
      nearGeo.dispose();
      farGeo.dispose();
    };
  }, [nearGeo, farGeo]);

  // Delicate floating antique-gold ornamental rings spaced subtly across scroll depth
  const ringLayers = useMemo(
    () => [
      { z: -6.5, radius: 5.2, tube: 0.014, x: 0, y: 0.15, tiltX: 0.15, rotDir: 1 },
      { z: -12.5, radius: 6.4, tube: 0.016, x: 0.4, y: -0.25, tiltX: -0.12, rotDir: -1 },
      { z: -19.5, radius: 5.8, tube: 0.014, x: -0.35, y: 0.3, tiltX: 0.18, rotDir: 1 },
      { z: -26.5, radius: 6.8, tube: 0.016, x: 0, y: 0.1, tiltX: -0.14, rotDir: -1 },
    ],
    []
  );

  // Subtle floating warm light orbs (soft cinematic bokeh)
  const lightOrbs = useMemo(
    () => [
      { x: -5.4, y: 2.2, z: -8, r: 2.6 },
      { x: 5.6, y: -1.8, z: -11, r: 2.9 },
      { x: -4.8, y: -2.1, z: -18, r: 2.7 },
      { x: 5.2, y: 2.4, z: -22, r: 2.8 },
      { x: 0, y: 0.8, z: -29, r: 4.2 },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const targetP = reducedMotion ? 0 : progressRef.current;

    const damp = 1 - Math.exp(-delta * 6.0);
    smoothProgressRef.current += (targetP - smoothProgressRef.current) * damp;
    const p = smoothProgressRef.current;

    // Gentle cinematic camera parallax gliding smoothly through floating golden layers
    const camZ = THREE.MathUtils.lerp(7.5, -16.5, p);
    const camX = reducedMotion ? 0 : Math.sin(p * Math.PI * 2) * 0.45 + Math.sin(t * 0.2) * 0.08;
    const camY = reducedMotion ? 0 : THREE.MathUtils.lerp(0.15, -0.3, p) + Math.cos(t * 0.24) * 0.06;
    state.camera.position.set(camX, camY, camZ);
    state.camera.lookAt(0, 0, camZ - 10);

    // Subtle rotation on delicate Chola-inspired hairline ornamental rings
    if (ornamentsRef.current && !reducedMotion) {
      ornamentsRef.current.children.forEach((child, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        child.rotation.z = t * 0.035 * dir + p * 0.85 * dir;
      });
    }

    // Gentle breathing pulse on soft golden bokeh lights
    if (lightsRef.current && !reducedMotion) {
      lightsRef.current.children.forEach((child, idx) => {
        const scale = 1 + Math.sin(t * 0.55 + idx * 1.4) * 0.08;
        child.scale.setScalar(scale);
      });
    }

    // Multi-speed drifting golden dust motes
    const driftLayer = (pts: THREE.Points | null, speed: number, minY: number, maxY: number) => {
      if (!pts || reducedMotion) return;
      pts.rotation.y += delta * speed * 0.04;
      const arr = pts.geometry.attributes.position.array as Float32Array;
      for (let i = 1; i < arr.length; i += 3) {
        arr[i] += delta * speed;
        if (arr[i] > maxY) arr[i] = minY;
      }
      pts.geometry.attributes.position.needsUpdate = true;
    };

    driftLayer(dustNearRef.current, 0.14, -6, 6);
    driftLayer(dustFarRef.current, 0.08, -9, 9);
  });

  return (
    <>
      {/* Delicate floating antique-gold ornamental rings (very subtle, uncluttered) */}
      <group ref={ornamentsRef}>
        {ringLayers.map((layer, idx) => (
          <group
            key={idx}
            position={[layer.x, layer.y, layer.z]}
            rotation={[layer.tiltX, 0, 0]}
          >
            {/* Outer fine gold hairline ring */}
            <mesh material={materials.goldWire}>
              <torusGeometry args={[layer.radius, layer.tube, 8, 96]} />
            </mesh>
            {/* Inner subtle companion hairline ring */}
            <mesh material={materials.goldBright}>
              <torusGeometry args={[layer.radius * 0.88, layer.tube * 0.7, 6, 84]} />
            </mesh>
            {/* 8 tiny diamond gold star motifs along the perimeter */}
            {Array.from({ length: 8 }).map((_, di) => {
              const angle = (di / 8) * Math.PI * 2;
              const rx = Math.cos(angle) * layer.radius * 0.94;
              const ry = Math.sin(angle) * layer.radius * 0.94;
              return (
                <mesh
                  key={di}
                  position={[rx, ry, 0]}
                  rotation={[0, 0, Math.PI / 4 + angle]}
                  material={materials.goldBright}
                >
                  <planeGeometry args={[0.14, 0.14]} />
                </mesh>
              );
            })}
          </group>
        ))}
      </group>

      {/* Soft cinematic floating light bokeh orbs */}
      <group ref={lightsRef}>
        {lightOrbs.map((orb, i) => (
          <mesh key={i} position={[orb.x, orb.y, orb.z]} material={materials.bokeh}>
            <circleGeometry args={[orb.r, 32]} />
          </mesh>
        ))}
      </group>

      {/* Foreground & background floating golden dust particles */}
      <points ref={dustNearRef} geometry={nearGeo}>
        <pointsMaterial
          color="#F7DC94"
          size={0.075}
          transparent
          opacity={0.72}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <points ref={dustFarRef} geometry={farGeo}>
        <pointsMaterial
          color="#D4AF62"
          size={0.095}
          transparent
          opacity={0.48}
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
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.15, 7.5], fov: 46, near: 0.2, far: 60 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: true,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.domElement.addEventListener('webglcontextlost', () => setWebglFailed(true));
        }}
      >
        <RoyalGoldAmbientScene progressRef={progressRef} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
};
