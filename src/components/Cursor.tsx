import { useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { damp3 } from 'maath/easing';

export const Cursor = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  
  // Track mouse position
  const mouse = useRef(new THREE.Vector2());

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Convert to normalized device coordinates (-1 to +1)
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);

    // Check for hoverable elements
    const handleMouseOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).tagName === 'BUTTON' || (e.target as HTMLElement).closest('a') || (e.target as HTMLElement).closest('.cursor-hover')) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current || !lightRef.current) return;

    // Convert NDC to world coordinates at z=0 plane (approximate)
    // A better way for a 2D overlay cursor in 3D space is to use the camera to project
    const vector = new THREE.Vector3(mouse.current.x, mouse.current.y, 0.5);
    vector.unproject(state.camera);
    const dir = vector.sub(state.camera.position).normalize();
    const distance = -state.camera.position.z / dir.z;
    const pos = state.camera.position.clone().add(dir.multiplyScalar(distance));

    // Smooth movement
    damp3(meshRef.current.position, [pos.x, pos.y, 0], 0.1, delta);
    damp3(lightRef.current.position, [pos.x, pos.y, 1], 0.1, delta);

    // Scale and color based on state
    const targetScale = clicked ? 0.5 : (hovered ? 1.5 : 1);
    const targetColor = clicked ? new THREE.Color('#ff0088') : (hovered ? new THREE.Color('#00ffff') : new THREE.Color('#ffffff'));
    const targetIntensity = clicked ? 2 : (hovered ? 1.5 : 0.5);

    damp3(meshRef.current.scale, [targetScale, targetScale, targetScale], 0.15, delta);
    
    // We can't easily damp color directly on the material prop in a simple way without ref access to material
    // So we'll just set it for now or use a ref for material if needed. 
    // For simplicity, let's just use the mesh color prop if using standard material, or update ref.
    (meshRef.current.material as THREE.MeshBasicMaterial).color.lerp(targetColor, 0.1);
    lightRef.current.intensity = THREE.MathUtils.lerp(lightRef.current.intensity, targetIntensity, 0.1);
  });

  return (
    <>
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <ringGeometry args={[0.15, 0.2, 32]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
      </mesh>
      <pointLight ref={lightRef} distance={3} decay={2} color="#00ffff" />
    </>
  );
};
