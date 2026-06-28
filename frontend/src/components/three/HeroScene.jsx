import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, OrbitControls, Torus, Icosahedron, MeshDistortMaterial } from '@react-three/drei';
import { useTheme } from '../../context/ThemeContext.jsx';

function Katana() {
  const ref = useRef();
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.z = s.clock.getElapsedTime() * 0.4;
    ref.current.rotation.x = Math.sin(s.clock.getElapsedTime() * 0.3) * 0.2;
  });
  return (
    // Stylized samurai katana = long thin blade + guard + hilt
    <group ref={ref} position={[0, 0, 0]}>
      <mesh>
        <boxGeometry args={[0.08, 3.2, 0.02]} />
        <meshStandardMaterial color="#e0d4ff" emissive="#a855f7" emissiveIntensity={1.2} metalness={0.95} roughness={0.15}/>
      </mesh>
      <mesh position={[0, -1.65, 0]}>
        <boxGeometry args={[0.5, 0.06, 0.06]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.6}/>
      </mesh>
      <mesh position={[0, -2.0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.7, 16]} />
        <meshStandardMaterial color="#1a0a2e" metalness={0.7} roughness={0.3}/>
      </mesh>
    </group>
  );
}

function Orb({ position, color }) {
  const ref = useRef();
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.x = s.clock.getElapsedTime() * 0.2;
    ref.current.rotation.y = s.clock.getElapsedTime() * 0.3;
  });
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <Icosahedron ref={ref} args={[0.55, 1]} position={position}>
        <MeshDistortMaterial color={color} emissive={color} emissiveIntensity={0.6}
          distort={0.45} speed={2} metalness={0.85} roughness={0.2}/>
      </Icosahedron>
    </Float>
  );
}

function Rings() {
  const g = useRef();
  useFrame((s) => {
    if (g.current) g.current.rotation.z = s.clock.getElapsedTime() * 0.15;
  });
  return (
    <group ref={g}>
      <Torus args={[2.2, 0.015, 16, 100]} rotation={[Math.PI/2.5, 0, 0]}>
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={1.4}/>
      </Torus>
      <Torus args={[2.6, 0.01, 16, 100]} rotation={[Math.PI/2.1, 0.4, 0]}>
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2}/>
      </Torus>
    </group>
  );
}

export default function HeroScene() {
  const { theme } = useTheme();
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]}>
      <color attach="background" args={[0,0,0]} transparent />
      <ambientLight intensity={0.35} />
      <pointLight position={[5, 5, 5]} intensity={1.4} color={theme.primary} />
      <pointLight position={[-5, -3, 4]} intensity={1.0} color={theme.accent} />
      <Stars radius={50} depth={50} count={1500} factor={3} fade speed={1} />
      <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1}>
        <Katana />
      </Float>
      <Rings />
      <Orb position={[-2.6, 1.4, -0.5]} color={theme.primary} />
      <Orb position={[2.6, -1.2, -0.5]} color={theme.accent} />
      <Orb position={[2.2, 1.8, 0.5]} color={theme.accentAlt} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} />
    </Canvas>
  );
}
