import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import FloatingParticles from "./FloatingParticles";

/**
 * A subtle, lightweight 3D scene used only inside the Railway
 * Reservation System project card: two glowing "track" lines and
 * a simple moving block that stands in for a train. Kept minimal
 * on purpose — performance over spectacle.
 */
function Tracks() {
  return (
    <group rotation={[-Math.PI / 2.6, 0, 0]} position={[0, -0.6, 0]}>
      <mesh position={[-0.4, 0, 0]}>
        <boxGeometry args={[0.04, 6, 0.04]} />
        <meshBasicMaterial color="#5eead4" transparent opacity={0.35} />
      </mesh>
      <mesh position={[0.4, 0, 0]}>
        <boxGeometry args={[0.04, 6, 0.04]} />
        <meshBasicMaterial color="#5eead4" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function Train() {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.z = ((t * 0.6) % 4) - 2;
  });
  return (
    <mesh ref={ref} position={[0, -0.5, 0]}>
      <boxGeometry args={[0.5, 0.22, 0.3]} />
      <meshBasicMaterial color="#c9a66b" transparent opacity={0.8} />
    </mesh>
  );
}

function RailwayScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.6, 3], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.6} />
      <Tracks />
      <Train />
      <FloatingParticles count={50} spread={4} color="#5eead4" />
    </Canvas>
  );
}

export default RailwayScene;
