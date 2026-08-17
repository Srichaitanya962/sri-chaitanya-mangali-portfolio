import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

/**
 * A lightweight point cloud that drifts slowly upward and resets,
 * used as ambient atmosphere inside HeroScene and RailwayScene.
 */
function FloatingParticles({ count = 120, color = "#5eead4", spread = 6 }) {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * spread;
      arr[i * 3 + 1] = (Math.random() - 0.5) * spread;
      arr[i * 3 + 2] = (Math.random() - 0.5) * spread;
    }
    return arr;
  }, [count, spread]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.03;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color={color}
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

export default FloatingParticles;
