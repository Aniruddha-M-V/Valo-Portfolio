import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// ============================================================
// Radar Ring — concentric circles
// ============================================================
function RadarRings() {
  const rings = useMemo(() => {
    return [0.3, 0.6, 0.9, 1.2, 1.5, 1.8].map((r, i) => ({
      r,
      opacity: 0.12 - i * 0.015,
    }));
  }, []);

  return (
    <group rotation={[-Math.PI / 2, 0, 0]}>
      {rings.map(({ r, opacity }, i) => (
        <mesh key={i} position={[0, 0, 0]}>
          <ringGeometry args={[r - 0.008, r, 64]} />
          <meshBasicMaterial
            color="#ECE8E1"
            transparent
            opacity={opacity}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      {/* Cross-hairs */}
      {[0, Math.PI / 2].map((angle, i) => (
        <mesh key={`ch-${i}`} rotation={[0, 0, angle]}>
          <planeGeometry args={[3.7, 0.006]} />
          <meshBasicMaterial color="#ECE8E1" transparent opacity={0.06} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

// ============================================================
// Radar Sweep arm
// ============================================================
function RadarSweep() {
  const meshRef = useRef();
  const lineRef = useRef();

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y -= delta * 0.6;
    }
    if (lineRef.current) {
      lineRef.current.rotation.y -= delta * 0.6;
    }
  });

  const sweepGeom = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    const angle = Math.PI / 5;
    const r = 1.85;
    shape.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
    for (let a = angle; a >= 0; a -= 0.02) {
      shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    shape.lineTo(0, 0);
    const geometry = new THREE.ShapeGeometry(shape);
    return geometry;
  }, []);

  return (
    <group rotation={[-Math.PI / 2, 0, 0]}>
      <mesh ref={meshRef} geometry={sweepGeom}>
        <meshBasicMaterial
          color="#FF4655"
          transparent
          opacity={0.07}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Bright leading edge */}
      <mesh ref={lineRef}>
        <planeGeometry args={[1.85, 0.012]} />
        <meshBasicMaterial color="#FF4655" transparent opacity={0.6} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// ============================================================
// Blip dots — appear on sweep
// ============================================================
function Blips() {
  const blips = useMemo(() =>
    Array.from({ length: 7 }, (_, i) => ({
      x: (Math.random() - 0.5) * 3,
      z: (Math.random() - 0.5) * 3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.3,
      size: 0.015 + Math.random() * 0.02,
    })).filter(b => Math.sqrt(b.x * b.x + b.z * b.z) < 1.8),
  []);

  const meshRefs = useRef([]);

  useFrame(({ clock }) => {
    blips.forEach((blip, i) => {
      const m = meshRefs.current[i];
      if (!m) return;
      const t = clock.getElapsedTime();
      const v = Math.sin(t * blip.speed + blip.phase) * 0.5 + 0.5;
      m.material.opacity = v * 0.8;
    });
  });

  return (
    <>
      {blips.map((blip, i) => (
        <mesh
          key={i}
          ref={el => (meshRefs.current[i] = el)}
          position={[blip.x, 0, blip.z]}
        >
          <circleGeometry args={[blip.size, 8]} />
          <meshBasicMaterial color="#FF4655" transparent opacity={0.7} />
        </mesh>
      ))}
    </>
  );
}

// ============================================================
// Mouse-reactive camera tilt
// ============================================================
function CameraRig() {
  const { camera, gl } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const onMove = e => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useFrame(() => {
    target.current.x += (mouse.current.x * 0.12 - target.current.x) * 0.05;
    target.current.y += (mouse.current.y * 0.08 - target.current.y) * 0.05;
    camera.position.x = target.current.x;
    camera.position.z = 2.8 + target.current.y * 0.2;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// ============================================================
// Corner HUD decorations
// ============================================================
function HUDCorners() {
  const corners = useMemo(() => {
    const pts = [
      [-1.85, 0, -1.85], [1.85, 0, -1.85],
      [-1.85, 0,  1.85], [1.85, 0,  1.85],
    ];
    return pts.map(p => ({
      pos: p,
      rot: [0, Math.atan2(p[0], p[2]), 0],
    }));
  }, []);

  return (
    <>
      {corners.map((c, i) => (
        <group key={i} position={c.pos}>
          <mesh position={[0.06 * Math.sign(c.pos[0]), 0, 0]}>
            <planeGeometry args={[0.14, 0.008]} />
            <meshBasicMaterial color="#FF4655" transparent opacity={0.5} side={THREE.DoubleSide} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.06 * Math.sign(c.pos[2])]}>
            <planeGeometry args={[0.008, 0.14]} />
            <meshBasicMaterial color="#FF4655" transparent opacity={0.5} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </>
  );
}

// ============================================================
// Main exported canvas
// ============================================================
export default function HeroCanvas() {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 2.2, 2.8], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <CameraRig />
        <RadarRings />
        <RadarSweep />
        <Blips />
        <HUDCorners />
      </Canvas>
    </div>
  );
}
