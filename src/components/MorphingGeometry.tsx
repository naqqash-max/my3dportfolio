import { useRef, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useScroll, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';
import { damp, damp3 } from 'maath/easing';
import gsap from 'gsap';
import { audioManager } from '../utils/audio';

export const MorphingGeometry = ({ onExplode }: { onExplode: (exploded: boolean) => void }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);
  const scroll = useScroll();
  const { viewport, camera } = useThree();
  
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  
  // Track cursor speed
  const lastMouse = useRef(new THREE.Vector2());
  const cursorSpeed = useRef(0);

  // Geometries
  const torusGeo = useMemo(() => new THREE.TorusKnotGeometry(1, 0.3, 128, 32), []);
  const icoGeo = useMemo(() => new THREE.IcosahedronGeometry(1.5, 0), []);
  const sphereGeo = useMemo(() => new THREE.SphereGeometry(1.5, 64, 64), []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // 1. Cursor Speed Calculation
    const currentMouse = new THREE.Vector2(state.mouse.x, state.mouse.y);
    const speed = currentMouse.distanceTo(lastMouse.current) / delta;
    lastMouse.current.copy(currentMouse);
    
    // Smoothly update cursor speed
    damp(cursorSpeed, 'current', speed, 0.1, delta);
    
    // 2. Scroll-based Morphing Logic
    // Page 1 (0 - 0.33): Icosahedron - Hero
    // Page 2 (0.33 - 0.66): Torus - About/Services
    // Page 3 (0.66 - 1.0): Sphere - Certificates
    
    const scrollOffset = scroll.offset;
    
    // Determine target geometry and material properties based on scroll
    let targetGeo: THREE.BufferGeometry = icoGeo; // Start with Icosahedron
    let distort = 0.1; // Subtle distortion for "breathing" effect
    let speedMat = 1;
    let color = new THREE.Color("#00ffff"); // Neon Cyan
    let targetZ = 0;
    let targetX = 3.5; // Positioned to the right
    let baseScale = 1.2;
    let baseRotationSpeed = 0.1; // Slow smooth rotation
    let baseEmissive = 2.0; // Strong neon glow
    let isWireframe = true;
    let isVisible = true;
    
    if (scrollOffset > 0.33 && scrollOffset < 0.66) {
      targetGeo = torusGeo; // Morph to Torus for middle section
      distort = 0.6;
      speedMat = 3;
      color = new THREE.Color("#4444ff");
      targetX = 0; // Back to center
      isWireframe = false;
      baseEmissive = 0.5;
    } else if (scrollOffset >= 0.66) {
      targetGeo = sphereGeo;
      distort = 0.2;
      speedMat = 1;
      color = new THREE.Color("#ff0088");
      // Adjustments for Certificates section
      targetZ = -5; // Move behind
      targetX = 0;
      baseScale = 0.6; // Reduce scale by 40%
      baseRotationSpeed = 0.05; // Slower rotation
      baseEmissive = 0.2; // Lower glow
      isWireframe = false;
    }

    // Apply visibility
    if (meshRef.current) {
      meshRef.current.visible = isVisible;
    }

    // Apply geometry if changed
    if (meshRef.current && meshRef.current.geometry !== targetGeo) {
      meshRef.current.geometry = targetGeo;
    }
    
    // Apply wireframe
    if (materialRef.current) {
        materialRef.current.wireframe = isWireframe;
    }

    // Move Position
    damp(meshRef.current.position, 'z', targetZ, 0.5, delta);
    damp(meshRef.current.position, 'x', targetX, 0.5, delta);

    // 3. Animation based on Cursor Speed
    // Rotate faster when cursor moves fast
    const rotationSpeed = baseRotationSpeed + cursorSpeed.current * 0.5; // Reduced cursor influence
    meshRef.current.rotation.x += delta * rotationSpeed;
    meshRef.current.rotation.y += delta * rotationSpeed;
    
    // Glow intensity based on speed
    const targetEmissiveIntensity = baseEmissive + cursorSpeed.current * 1;
    if (materialRef.current) {
        damp(materialRef.current, 'emissiveIntensity', targetEmissiveIntensity, 0.1, delta);
        damp(materialRef.current, 'distort', distort + cursorSpeed.current * 0.2, 0.2, delta);
        damp(materialRef.current.color, 'r', color.r, 0.2, delta);
        damp(materialRef.current.color, 'g', color.g, 0.2, delta);
        damp(materialRef.current.color, 'b', color.b, 0.2, delta);
        damp(materialRef.current.emissive, 'r', color.r, 0.2, delta);
        damp(materialRef.current.emissive, 'g', color.g, 0.2, delta);
        damp(materialRef.current.emissive, 'b', color.b, 0.2, delta);
    }

    // 4. Click Interaction (Certificates)
    if (clicked) {
        const targetScale = 2;
        damp3(meshRef.current.scale, [targetScale, targetScale, targetScale], 0.2, delta);
    } else {
        const targetScale = (hovered ? 1.2 : 1) * baseScale;
        damp3(meshRef.current.scale, [targetScale, targetScale, targetScale], 0.2, delta);
    }

    // 5. Explosion Logic (near end of scroll)
    const isExploding = scrollOffset > 0.6;
    
    // Only trigger update if state changed
    if (isExploding !== explodedRef.current) {
        explodedRef.current = isExploding;
        onExplode(isExploding);
    }
    
    if (isExploding) {
        damp3(meshRef.current.scale, [0, 0, 0], 0.2, delta);
    }
  });

  const explodedRef = useRef(false);

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh 
        ref={meshRef} 
        position={[0, 0, 0]} // Centered
        onPointerOver={() => {
            setHovered(true);
            audioManager.playHover();
        }}
        onPointerOut={() => setHovered(false)}
        onClick={() => {
            setClicked(!clicked);
            audioManager.playClick();
            // Trigger camera zoom or other effects
            gsap.to(camera.position, {
                z: clicked ? 10 : 8,
                duration: 1,
                ease: "power2.inOut"
            });
        }}
      >
        <bufferGeometry />
        <MeshDistortMaterial
          ref={materialRef}
          color="#4444ff"
          emissive="#0000ff"
          emissiveIntensity={0.5}
          speed={2}
          distort={0.4}
          radius={1}
        />
      </mesh>
    </Float>
  );
};
