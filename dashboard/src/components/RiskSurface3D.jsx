import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Text, Float } from '@react-three/drei';
import * as THREE from 'three';

const Bar = ({ position, height, color }) => {
  return (
    <mesh position={[position[0], height / 2, position[2]]}>
      <boxGeometry args={[0.7, height, 0.7]} />
      <meshStandardMaterial 
        color={color} 
        emissive={color} 
        emissiveIntensity={0.2} 
        roughness={0.1}
        metalness={0.8}
      />
    </mesh>
  );
};

const SurfaceGrid = () => {
  const bars = useMemo(() => {
    const b = [];
    for (let x = -4; x <= 4; x++) {
      for (let z = -4; z <= 4; z++) {
        const height = Math.abs(Math.sin(x / 2) * Math.cos(z / 2) * 5) + 1;
        const color = new THREE.Color().setHSL((height / 6), 0.8, 0.5);
        b.push({ x, z, height, color });
      }
    }
    return b;
  }, []);

  return (
    <group>
      {bars.map((bar, i) => (
        <Bar key={i} position={[bar.x, 0, bar.z]} height={bar.height} color={bar.color} />
      ))}
      <gridHelper args={[10, 10, 0x444444, 0x222222]} position={[0, 0, 0]} />
    </group>
  );
};

const RiskSurface3D = () => {
  return (
    <div className="glass-panel" style={{ gridColumn: 'span 2', height: '500px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3>Multi-Asset Risk Surface (3D)</h3>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <span className="status-badge" style={{ borderColor: '#7000ff', color: '#7000ff' }}>Real-time</span>
          <span className="status-badge">Asset Matrix: 9x9</span>
        </div>
      </div>
      <div style={{ height: '400px', width: '100%', borderRadius: '12px', overflow: 'hidden', background: '#000' }}>
        <Canvas shadows>
          <PerspectiveCamera makeDefault position={[10, 10, 10]} fov={40} />
          <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={0.5} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          
          <SurfaceGrid />
          
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh position={[0, 8, 0]}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={2} />
            </mesh>
          </Float>
        </Canvas>
      </div>
    </div>
  );
};

export default RiskSurface3D;
