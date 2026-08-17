import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

/**
 * A single slowly-rotating, softly-bobbing wireframe shape.
 * Used a few times inside HeroScene to add depth around the portrait.
 */
function FloatingGeometry({
  position = [0, 0, 0],
  geometry = "octahedron",
  size = 0.5,
  color = "#5eead4",
  speed = 1,
}) {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * speed;
    meshRef.current.rotation.x = t * 0.3;
    meshRef.current.rotation.y = t * 0.4;
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.15;
  });

  return (
    <mesh ref={meshRef} position={position}>
      {geometry === "octahedron" && <octahedronGeometry args={[size, 0]} />}
      {geometry === "box" && <boxGeometry args={[size, size, size]} />}
      {geometry === "torus" && <torusGeometry args={[size, size * 0.3, 16, 32]} />}
      <meshBasicMaterial color={color} wireframe transparent opacity={0.4} />
    </mesh>
  );
}

export default FloatingGeometry;
