import { Canvas } from "@react-three/fiber";
import FloatingParticles from "./FloatingParticles";
import FloatingGeometry from "./FloatingGeometry";

/**
 * The 3D scene that sits behind the portrait in the Hero section.
 * All Three.js code for the hero lives in this file — Hero.jsx
 * only renders <HeroScene />, it never touches Three.js directly.
 */
function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 3]} intensity={0.8} color="#5eead4" />

      <FloatingParticles count={90} spread={5} />

      <FloatingGeometry position={[-1.6, 0.8, -1]} geometry="octahedron" size={0.35} speed={0.6} />
      <FloatingGeometry position={[1.7, -0.6, -0.5]} geometry="torus" size={0.3} speed={0.8} color="#c9a66b" />
      <FloatingGeometry position={[1.2, 1, -1.2]} geometry="box" size={0.22} speed={0.5} />
    </Canvas>
  );
}

export default HeroScene;
