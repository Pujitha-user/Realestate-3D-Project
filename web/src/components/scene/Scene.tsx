"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import type { Group } from "three";
import { useAppStore } from "@/store/useAppStore";

function Residence() {
  const group = useRef<Group>(null);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.075;
  });

  return (
    <group ref={group} position={[0, -0.25, 0]}>
      <mesh position={[0, 0.25, 0]} receiveShadow>
        <boxGeometry args={[4.5, 0.5, 3.2]} />
        <meshStandardMaterial color="#b89a66" roughness={0.72} />
      </mesh>
      <mesh position={[-0.65, 3.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.65, 5.5, 1.7]} />
        <meshStandardMaterial color="#eee5d7" roughness={0.62} />
      </mesh>
      <mesh position={[0.8, 2.8, 0.08]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 4.7, 1.72]} />
        <meshStandardMaterial color="#cbbb9f" roughness={0.58} />
      </mesh>
      <mesh position={[-0.65, 3.15, 0.87]}>
        <boxGeometry args={[1.32, 4.7, 0.035]} />
        <meshStandardMaterial
          color="#625b52"
          metalness={0.25}
          roughness={0.22}
        />
      </mesh>
      <mesh position={[0.8, 2.78, 0.95]}>
        <boxGeometry args={[1.27, 4, 0.035]} />
        <meshStandardMaterial
          color="#625b52"
          metalness={0.25}
          roughness={0.22}
        />
      </mesh>
      {Array.from({ length: 10 }, (_, index) => (
        <group key={index}>
          <mesh position={[-0.65, 1.05 + index * 0.45, 0.91]}>
            <boxGeometry args={[1.36, 0.035, 0.07]} />
            <meshStandardMaterial color="#b89a66" metalness={0.3} />
          </mesh>
          <mesh position={[0.8, 0.85 + index * 0.4, 0.99]}>
            <boxGeometry args={[1.3, 0.035, 0.07]} />
            <meshStandardMaterial color="#b89a66" metalness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function Scene() {
  const lighting = useAppStore((state) => state.lighting);
  const groundColor =
    lighting === "night"
      ? "#292722"
      : lighting === "sunset"
        ? "#66695f"
        : "#c7baa5";
  const ambientIntensity =
    lighting === "night" ? 0.65 : lighting === "sunset" ? 1.1 : 1.5;
  const lightIntensity =
    lighting === "night" ? 1.15 : lighting === "sunset" ? 2.2 : 2.3;

  return (
    <Canvas
      className="!absolute inset-0"
      camera={{ position: [8.8, 6.1, 10.5], fov: 34 }}
      dpr={[1, 1.5]}
      shadows
      gl={{ antialias: true, alpha: true }}
      aria-label="Interactive 3D architectural model"
    >
      <ambientLight
        intensity={ambientIntensity}
        color={lighting === "sunset" ? "#f5d9b8" : "#fff8ed"}
      />
      <directionalLight
        position={[8, 11, 6]}
        intensity={lightIntensity}
        color={lighting === "sunset" ? "#f1c99b" : "#fff1d8"}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <Suspense fallback={null}>
        <Residence />
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.02, 0]}
          receiveShadow
        >
          <planeGeometry args={[200, 200]} />
          <meshStandardMaterial color={groundColor} roughness={1} />
        </mesh>
        <ContactShadows
          position={[0, 0, 0]}
          opacity={0.3}
          scale={13}
          blur={2.5}
          far={8}
        />
      </Suspense>
      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={8}
        maxDistance={18}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 2.3, 0]}
      />
    </Canvas>
  );
}
