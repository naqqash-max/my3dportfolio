import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, useScroll } from '@react-three/drei';
import * as THREE from 'three';
import { damp3 } from 'maath/easing';

const SkillItem = ({ position, text, color }: { position: [number, number, number], text: string, color: string }) => {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.lookAt(state.camera.position);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group 
        ref={meshRef} 
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <Text
          fontSize={0.5}
          color={hovered ? "#ffffff" : color}
          anchorX="center"
          anchorY="middle"
        >
          {text}
        </Text>
      </group>
    </Float>
  );
};

export const Skills = ({ visible = true }: { visible?: boolean }) => {
  const groupRef = useRef<THREE.Group>(null);
  const scroll = useScroll();

  useFrame((state, delta) => {
    // Section 2 visibility logic
    // Visible between 0.3 and 0.7 roughly
    const scrollVisible = scroll.range(1/3, 1/3);
    const scale = (scrollVisible && visible) ? 1 : 0;
    
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
      damp3(groupRef.current.scale, [scale, scale, scale], 0.2, delta);
    }
  });

  const skills = [
    { name: "HTML", color: "#E34F26", pos: [2, 0, 0] },
    { name: "CSS", color: "#1572B6", pos: [1, 1.7, 1] },
    { name: "JS", color: "#F7DF1E", pos: [-1, 1.7, -1] },
    { name: "React", color: "#61DAFB", pos: [-2, 0, 0] },
    { name: "Node", color: "#339933", pos: [1, -1.7, -1] },
    { name: "Three", color: "#ffffff", pos: [-1, -1.7, 1] },
  ];

  return (
    <group ref={groupRef}>
      {skills.map((skill, i) => {
        // Distribute on a sphere
        const phi = Math.acos(-1 + (2 * i) / skills.length);
        const theta = Math.sqrt(skills.length * Math.PI) * phi;
        const r = 3;
        const x = r * Math.cos(theta) * Math.sin(phi);
        const y = r * Math.sin(theta) * Math.sin(phi);
        const z = r * Math.cos(phi);

        return <SkillItem key={skill.name} position={[x, y, z]} text={skill.name} color={skill.color} />;
      })}
    </group>
  );
};
