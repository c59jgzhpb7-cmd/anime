import React from "react";
import {ThreeCanvas} from "@remotion/three";
export const Watch3D: React.FC<{rot?: number; tilt?: number; w?: number; h?: number}> = ({rot = 0.5, tilt = 0.3, w = 1920, h = 1080}) => (
  <ThreeCanvas width={w} height={h} camera={{position: [0, 0, 9.5], fov: 40}} style={{position: "absolute", inset: 0}}>
    <ambientLight intensity={1.6} />
    <pointLight position={[4, 5, 6]} intensity={160} />
    <pointLight position={[-5, -2, 4]} intensity={80} color="#ffd9a0" />
    <group rotation={[tilt, rot, 0]}>
      <mesh><torusGeometry args={[1.9, 0.28, 32, 64]} /><meshStandardMaterial color="#F6B330" metalness={0.55} roughness={0.28} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1.9, 1.9, 0.4, 64]} /><meshStandardMaterial color="#FFF8E6" roughness={0.6} /></mesh>
      <mesh position={[0, 2.35, 0]}><cylinderGeometry args={[0.35, 0.35, 0.5, 32]} /><meshStandardMaterial color="#F6B330" metalness={0.55} roughness={0.3} /></mesh>
      <mesh position={[0, 2.75, 0]}><torusGeometry args={[0.3, 0.08, 16, 32]} /><meshStandardMaterial color="#F6B330" metalness={0.55} roughness={0.3} /></mesh>
      <mesh position={[0, 0.5, 0.26]}><boxGeometry args={[0.1, 1.0, 0.06]} /><meshStandardMaterial color="#222" /></mesh>
      <mesh position={[0.35, 0, 0.3]} rotation={[0, 0, -1.2]}><boxGeometry args={[0.08, 0.8, 0.06]} /><meshStandardMaterial color="#222" /></mesh>
      {Array.from({length: 12}).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <mesh key={i} position={[Math.sin(a) * 1.55, Math.cos(a) * 1.55, 0.25]}><boxGeometry args={[0.07, 0.22, 0.05]} /><meshStandardMaterial color="#444" /></mesh>;
      })}
    </group>
  </ThreeCanvas>
);
