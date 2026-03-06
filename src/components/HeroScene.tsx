import { useRef, useMemo, useState, useEffect, Component, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";
import { useIsMobile } from "@/hooks/use-mobile";

function isWebGLAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (canvas.getContext("webgl") || canvas.getContext("webgl2")));
  } catch {
    return false;
  }
}

const GradientFallback = () => (
  <div style={{ width: "100%", height: "100%", background: "radial-gradient(circle at 50% 50%, hsl(230 80% 30% / 0.3), transparent 70%)" }} />
);

class WebGLErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return <GradientFallback />;
    return this.props.children;
  }
}

function GlassCore({ scrollProgress }: { mouse: { x: number; y: number }; scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("hsl(230, 80%, 55%)"),
        metalness: 0.1,
        roughness: 0.05,
        transmission: 0.92,
        thickness: 1.5,
        ior: 1.5,
        transparent: true,
        opacity: 0.85,
        envMapIntensity: 1.2,
      }),
    []
  );

  const metalMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("hsl(28, 100%, 50%)"),
        metalness: 0.95,
        roughness: 0.15,
        envMapIntensity: 1.5,
      }),
    []
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    // Slow idle rotation (reduced speed)
    groupRef.current.rotation.y += delta * 0.08;

    // Breathing scale
    const breath = 1 + Math.sin(Date.now() * 0.0008) * 0.006;
    groupRef.current.scale.setScalar(breath);

    // No mouse parallax — sphere stays centered as background element

    // Scroll-linked: scale down + extra rotation
    const scrollScale = 1 - scrollProgress * 0.06;
    groupRef.current.scale.multiplyScalar(scrollScale);
    groupRef.current.rotation.y += scrollProgress * delta * 0.3;
    groupRef.current.position.y = -scrollProgress * 0.3;

    // Inner ring
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z += delta * 0.15;
      innerRingRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer glass sphere — 30-40% smaller */}
      <mesh material={glassMaterial}>
        <sphereGeometry args={[1.0, 48, 48]} />
      </mesh>

      {/* Inner ring */}
      <mesh ref={innerRingRef} material={metalMaterial}>
        <torusGeometry args={[0.5, 0.03, 24, 96]} />
      </mesh>

      {/* Second inner ring perpendicular */}
      <mesh material={metalMaterial} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.4, 0.02, 24, 96]} />
      </mesh>

      {/* Third ring diagonal */}
      <mesh material={metalMaterial} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[0.3, 0.018, 24, 96]} />
      </mesh>

      {/* Central glowing core */}
      <mesh>
        <sphereGeometry args={[0.1, 24, 24]} />
        <meshPhysicalMaterial
          color={new THREE.Color("hsl(28, 100%, 60%)")}
          emissive={new THREE.Color("hsl(28, 100%, 50%)")}
          emissiveIntensity={2}
          metalness={0}
          roughness={0}
        />
      </mesh>

      {/* Point light inside */}
      <pointLight color="hsl(28, 100%, 50%)" intensity={0.6} distance={4} />
    </group>
  );
}

interface HeroSceneProps {
  mouse: { x: number; y: number };
  scrollProgress: number;
}

const HeroScene = ({ mouse, scrollProgress }: HeroSceneProps) => {
  const isMobile = useIsMobile();
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    if (!isWebGLAvailable()) setWebglSupported(false);
  }, []);

  if (!webglSupported) {
    return (
      <div style={{ width: "100%", height: "100%", background: "radial-gradient(circle at 50% 50%, hsl(230 80% 30% / 0.3), transparent 70%)" }} />
    );
  }

  return (
    <Canvas
      dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 1.5)}
      gl={{ antialias: true, alpha: true, failIfMajorPerformanceCaveat: true }}
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ pointerEvents: "none" }}
      onCreated={() => {}}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} />
      <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2} floatingRange={[-0.08, 0.08]}>
        <GlassCore mouse={mouse} scrollProgress={scrollProgress} />
      </Float>
      <Environment preset="city" />
    </Canvas>
  );
};

export default HeroScene;
