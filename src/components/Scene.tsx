import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll, Grid, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { damp } from 'maath/easing';
import { Skills } from './Skills';
import { Certificates } from './Certificates';
import { MorphingGeometry } from './MorphingGeometry';

const CyberGrid = () => {
  return (
    <Grid
      position={[0, -4, 0]}
      args={[20, 20]}
      cellSize={0.5}
      cellThickness={0.5}
      cellColor="#6f6f6f"
      sectionSize={3}
      sectionThickness={1}
      sectionColor="#9d4b4b"
      fadeDistance={30}
      fadeStrength={1}
      followCamera={false}
      infiniteGrid
    />
  );
};

export const SceneContent = ({ onCertSelect, certIndex, onCertNext, onCertPrev }: { onCertSelect: (cert: any) => void, certIndex: number, onCertNext: () => void, onCertPrev: () => void }) => {
  const [exploded, setExploded] = useState(false);

  return (
    <>
      <group>
        {/* Main Morphing Object - Stays Centered */}
        <MorphingGeometry onExplode={setExploded} />
        
        {/* Section 2: Skills - Orbiting System - Hidden when certificates visible */}
        <group position={[0, 0, 0]}>
           <Skills visible={!exploded} />
        </group>

        {/* Section 3: Certificates */}
        {/* Visible when exploded or near end */}
        <group position={[0, 0, 0]}>
          <Certificates onSelect={onCertSelect} visible={exploded} certIndex={certIndex} />
        </group>
        
        {/* Background Particles */}
        <Sparkles count={200} scale={20} size={3} speed={0.4} opacity={0.5} color="#00ffff" />
      </group>
      
      <CyberGrid />
    </>
  );
};
