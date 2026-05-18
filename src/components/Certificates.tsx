import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, useCursor } from '@react-three/drei';
import * as THREE from 'three';
import { damp, damp3 } from 'maath/easing';
import { audioManager } from '../utils/audio';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CertificateCard = ({ 
  position, 
  title, 
  issuer, 
  onClick,
  index,
  visible
}: { 
  position: [number, number, number], 
  title: string, 
  issuer: string, 
  onClick: () => void,
  index: number,
  visible: boolean
}) => {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  
  useCursor(hovered);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Hover tilt effect
      const targetRotX = hovered ? 0.2 : 0;
      const targetRotY = hovered ? 0.2 : 0;
      const targetScale = visible ? (hovered ? 1.1 : 1) : 0;
      const targetZ = visible ? -3 : 10; // Move back when visible, far away when hidden
      
      damp(meshRef.current.rotation, 'x', targetRotX, 0.2, delta);
      damp(meshRef.current.rotation, 'y', targetRotY, 0.2, delta);
      damp3(meshRef.current.scale, [targetScale, targetScale, targetScale], 0.2, delta);
      damp(meshRef.current.position, 'z', targetZ, 0.3, delta);
      
      // Float animation when visible
      if (visible) {
          meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, position[1] + Math.sin(state.clock.elapsedTime + index) * 0.1, 0.1);
      }
    }
  });

  return (
    <group 
      ref={meshRef} 
      position={position}
      scale={[0, 0, 0]} // Start hidden
      onClick={(e) => {
        e.stopPropagation();
        audioManager.playClick();
        onClick();
      }}
      onPointerOver={() => {
          setHovered(true);
          audioManager.playHover();
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Glass Card Background */}
      <mesh renderOrder={-1}>
        <boxGeometry args={[3, 2, 0.1]} />
        <meshPhysicalMaterial 
          color={hovered ? "#222222" : "#111111"}
          metalness={0.9}
          roughness={0.1}
          transparent
          opacity={0.8}
          transmission={0.5}
          thickness={0.5}
          emissive={hovered ? "#00ffff" : "#000000"}
          emissiveIntensity={hovered ? 0.2 : 0}
        />
      </mesh>
      
      {/* Border Glow */}
      <mesh position={[0, 0, 0]} renderOrder={-1}>
          <boxGeometry args={[3.05, 2.05, 0.08]} />
          <meshBasicMaterial color={hovered ? "#00ffff" : "#444444"} wireframe />
      </mesh>

      {/* Text Content */}
      <Text 
        position={[0, 0.5, 0.06]} 
        fontSize={0.25} 
        color="white" 
        anchorX="center" 
        anchorY="middle"
        maxWidth={2.5}
        textAlign="center"
      >
        {title}
      </Text>
      <Text 
        position={[0, -0.2, 0.06]} 
        fontSize={0.15} 
        color="#888888" 
        anchorX="center" 
        anchorY="middle"
      >
        {issuer}
      </Text>
      <Text 
        position={[0, -0.6, 0.06]} 
        fontSize={0.1} 
        color="#00ffff" 
        anchorX="center" 
        anchorY="middle"
      >
        CLICK TO VERIFY
      </Text>
    </group>
  );
};

export const Certificates = ({ onSelect, visible, certIndex = 0 }: { onSelect: (cert: any) => void, visible: boolean, certIndex?: number }) => {
  const cardsPerView = 3;
  
  const certs = [
    { 
      id: 1, 
      title: "HP Effective Business Website Development", 
      issuer: "HP",
      image: "/certificates/Effective Business Websites.jpg",
      description: "Certificate of Completion for HP Effective Business Website Development course covering HTML, CSS, and modern web development practices.",
      link: "#" 
    },
    { 
      id: 2, 
      title: "ISO/IEC 27001:2022", 
      issuer: "SKILLFRONT",
      image: "/certificates/iso-27001.jpg",
      description: "Professional certification in Information Security Management demonstrating expertise in security practices.",
      link: "#" 
    },
    { 
      id: 3, 
      title: "AWS Cloud Practitioner", 
      issuer: "ITRONIX Solutions",
      image: "/certificates/aws-cloud.jpg",
      description: "Certificate of Completion for AWS Cloud Practitioner certification covering cloud fundamentals and AWS services.",
      link: "#" 
    },
    {
      id: 4,
      title: "Computer Vision with Azure Services",
      issuer: "Microsoft",
      image: "/certificates/build_apps_withazure.jpeg",
      description: "Comprehensive certification demonstrating advanced knowledge in computer vision using Azure services.",
      link: "#"
    },
    {
      id: 5,
      title: "Blue Team Junior Analyst",
      issuer: "Security Blue Team",
      image: "/certificates/BTJA.jpg",
      description: "Professional certification in Blue Team operations, covering threat detection, incident response, and security best practices.",
      link: "#"
    },
    {
      id: 6,
      title: "Web APP Penetration Testing",
      issuer: "Sturtle Security",
      image: "/certificates/web_app_pentest.jpg",
      description: "Complete certification in web application penetration testing, covering security assessments, vulnerability scanning, and ethical hacking techniques.",
      link: "#"
    },
  ];

  // Get 3 certificates to display based on current index
  const visibleCerts = certs.slice(certIndex, certIndex + cardsPerView);
  
  const canGoNext = certIndex + cardsPerView < certs.length;
  const canGoPrev = certIndex > 0;

  return (
    <group>
      {/* Display current 3 certificates */}
      {visibleCerts.map((cert, i) => (
        <CertificateCard 
          key={cert.id}
          index={i}
          position={[(i - 1) * 3.5, 0, 0]}
          title={cert.title}
          issuer={cert.issuer}
          onClick={() => onSelect(cert)}
          visible={visible}
        />
      ))}
    </group>
  );
};
