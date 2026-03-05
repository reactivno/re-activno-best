import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";
import { useIsMobile } from "@/hooks/use-mobile";

/* ─── Shared wrapper ─── */
function SceneShell({ children, opacity = 0.3 }: { children: React.ReactNode; opacity?: number }) {
  const isMobile = useIsMobile();
  return (
    <Canvas
      dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 1.5)}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ pointerEvents: "none", opacity }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.6} />
      {children}
      <Environment preset="city" />
    </Canvas>
  );
}

/* ═══════════════════════════════════════════════════
   SCENE 2 — "ForWhom" — Wireframe Icosahedron
   Rotating wireframe with glowing edges
   ═══════════════════════════════════════════════════ */
function IcosahedronCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);

  const geo = useMemo(() => new THREE.IcosahedronGeometry(1.8, 1), []);
  const wireGeo = useMemo(() => new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.8, 1)), []);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.12;
      meshRef.current.rotation.x += delta * 0.06;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y += delta * 0.12;
      wireRef.current.rotation.x += delta * 0.06;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.15} floatIntensity={0.2}>
      <mesh ref={meshRef} geometry={geo}>
        <meshPhysicalMaterial
          color={new THREE.Color("hsl(165, 80%, 48%)")}
          metalness={0.1}
          roughness={0.05}
          transmission={0.95}
          thickness={1}
          transparent
          opacity={0.15}
        />
      </mesh>
      <lineSegments ref={wireRef} geometry={wireGeo}>
        <lineBasicMaterial color={new THREE.Color("hsl(165, 80%, 55%)")} transparent opacity={0.6} />
      </lineSegments>
    </Float>
  );
}

export function SceneForWhom() {
  return (
    <SceneShell>
      <IcosahedronCore />
    </SceneShell>
  );
}

/* ═══════════════════════════════════════════════════
   SCENE 3 — "WhyNotGrowing" — Shattered Cube
   Multiple displaced cube fragments
   ═══════════════════════════════════════════════════ */
function ShatteredCubes() {
  const groupRef = useRef<THREE.Group>(null);

  const fragments = useMemo(() => {
    const items: { pos: [number, number, number]; rot: [number, number, number]; scale: number }[] = [];
    for (let i = 0; i < 12; i++) {
      items.push({
        pos: [(Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 2],
        rot: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
        scale: 0.15 + Math.random() * 0.25,
      });
    }
    return items;
  }, []);

  const mat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("hsl(0, 70%, 55%)"),
        metalness: 0.3,
        roughness: 0.2,
        transmission: 0.7,
        thickness: 0.5,
        transparent: true,
        opacity: 0.7,
        envMapIntensity: 1.5,
      }),
    []
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.08;
    groupRef.current.children.forEach((child, i) => {
      child.rotation.x += delta * 0.1 * (i % 2 === 0 ? 1 : -1);
      child.rotation.z += delta * 0.05;
    });
  });

  return (
    <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.15}>
      <group ref={groupRef}>
        {fragments.map((f, i) => (
          <mesh key={i} position={f.pos} rotation={f.rot} scale={f.scale} material={mat}>
            <boxGeometry args={[1, 1, 1]} />
          </mesh>
        ))}
        <pointLight color="hsl(0, 70%, 55%)" intensity={0.6} distance={5} />
      </group>
    </Float>
  );
}

export function SceneWhyNotGrowing() {
  return (
    <SceneShell>
      <ShatteredCubes />
    </SceneShell>
  );
}

/* ═══════════════════════════════════════════════════
   SCENE 4 — "HowItWorks" — Enhanced DNA Helix
   Spiraling spheres + floating particles + glow
   ═══════════════════════════════════════════════════ */
function FloatingParticles({ count = 60, color = "hsl(165, 80%, 55%)", spread = 4 }: { count?: number; color?: string; spread?: number }) {
  const ref = useRef<THREE.Points>(null);
  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread;
      sz[i] = Math.random() * 3 + 1;
    }
    return [pos, sz];
  }, [count, spread]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.02;
    const posArr = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      posArr[i * 3 + 1] += Math.sin(Date.now() * 0.001 + i) * delta * 0.1;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return g;
  }, [positions, sizes]);

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color={new THREE.Color(color)} size={0.04} transparent opacity={0.6} sizeAttenuation blending={THREE.AdditiveBlending} />
    </points>
  );
}

function DNAHelix() {
  const groupRef = useRef<THREE.Group>(null);

  const spheres = useMemo(() => {
    const items: { pos: [number, number, number]; strand: number }[] = [];
    for (let i = 0; i < 50; i++) {
      const t = (i / 50) * Math.PI * 5;
      const y = (i / 50) * 5 - 2.5;
      items.push({ pos: [Math.cos(t) * 1, y, Math.sin(t) * 1], strand: 0 });
      items.push({ pos: [Math.cos(t + Math.PI) * 1, y, Math.sin(t + Math.PI) * 1], strand: 1 });
    }
    return items;
  }, []);

  const mat1 = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("hsl(150, 90%, 55%)"),
      emissive: new THREE.Color("hsl(150, 90%, 40%)"),
      emissiveIntensity: 1.5,
      metalness: 0.6,
      roughness: 0.15,
    }),
    []
  );

  const mat2 = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("hsl(190, 95%, 55%)"),
      emissive: new THREE.Color("hsl(190, 95%, 40%)"),
      emissiveIntensity: 1.5,
      metalness: 0.6,
      roughness: 0.15,
    }),
    []
  );

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18;
    }
  });

  return (
    <>
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.25}>
        <group ref={groupRef}>
          {spheres.map((s, i) => (
            <mesh key={i} position={s.pos} material={s.strand === 0 ? mat1 : mat2}>
              <sphereGeometry args={[0.08, 16, 16]} />
            </mesh>
          ))}
          {/* Connection bars between strands */}
          {Array.from({ length: 10 }).map((_, i) => {
            const t = (i / 10) * Math.PI * 5;
            const y = (i / 10) * 5 - 2.5;
            return (
              <mesh key={`bar-${i}`} position={[0, y, 0]} rotation={[0, t, 0]}>
                <cylinderGeometry args={[0.01, 0.01, 2, 8]} />
                <meshBasicMaterial color={new THREE.Color("hsl(165, 80%, 48%)")} transparent opacity={0.3} />
              </mesh>
            );
          })}
          <pointLight color="hsl(150, 90%, 55%)" intensity={1.2} distance={8} />
          <pointLight color="hsl(190, 95%, 55%)" intensity={0.8} distance={6} position={[0, 2, 0]} />
        </group>
      </Float>
      <FloatingParticles count={80} color="hsl(165, 80%, 60%)" spread={5} />
    </>
  );
}

export function SceneHowItWorks() {
  return (
    <SceneShell opacity={0.45}>
      <DNAHelix />
    </SceneShell>
  );
}

/* ═══════════════════════════════════════════════════
   SCENE 5 — "EntryPoint" — Pyramid with orbiting rings
   ═══════════════════════════════════════════════════ */
function PyramidOrbit() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const glassMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("hsl(200, 90%, 50%)"),
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.9,
      thickness: 1.5,
      transparent: true,
      opacity: 0.6,
      envMapIntensity: 1.5,
    }),
    []
  );

  const ringMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("hsl(200, 90%, 60%)"),
      metalness: 0.9,
      roughness: 0.15,
      emissive: new THREE.Color("hsl(200, 90%, 40%)"),
      emissiveIntensity: 0.5,
    }),
    []
  );

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.15;
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.4;
    if (ring2Ref.current) ring2Ref.current.rotation.x += delta * 0.3;
  });

  return (
    <Float speed={1} rotationIntensity={0.15} floatIntensity={0.25}>
      <group ref={groupRef}>
        <mesh material={glassMat} rotation={[0, 0, 0]}>
          <coneGeometry args={[1.2, 2, 4]} />
        </mesh>
        <mesh ref={ring1Ref} material={ringMat}>
          <torusGeometry args={[1.6, 0.03, 16, 64]} />
        </mesh>
        <mesh ref={ring2Ref} material={ringMat} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.9, 0.025, 16, 64]} />
        </mesh>
        <pointLight color="hsl(200, 90%, 50%)" intensity={0.7} distance={5} />
      </group>
    </Float>
  );
}

export function SceneEntryPoint() {
  return (
    <SceneShell>
      <PyramidOrbit />
    </SceneShell>
  );
}

/* ═══════════════════════════════════════════════════
   SCENE 6 — "ConnectionStage" — Enhanced Torus Knot + particles + glow
   ═══════════════════════════════════════════════════ */
function TorusKnotObj() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);

  const mat = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("hsl(270, 80%, 60%)"),
      metalness: 0.25,
      roughness: 0.08,
      transmission: 0.8,
      thickness: 1.2,
      transparent: true,
      opacity: 0.75,
      envMapIntensity: 1.8,
    }),
    []
  );

  const wireGeo = useMemo(() => new THREE.WireframeGeometry(new THREE.TorusKnotGeometry(1.2, 0.35, 128, 32, 2, 3)), []);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.12;
      meshRef.current.rotation.x += delta * 0.06;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y += delta * 0.12;
      wireRef.current.rotation.x += delta * 0.06;
    }
  });

  return (
    <>
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.35}>
        <mesh ref={meshRef} material={mat}>
          <torusKnotGeometry args={[1.2, 0.35, 128, 32, 2, 3]} />
        </mesh>
        <lineSegments ref={wireRef} geometry={wireGeo}>
          <lineBasicMaterial color={new THREE.Color("hsl(270, 80%, 70%)")} transparent opacity={0.5} />
        </lineSegments>
        {/* Inner glow core */}
        <mesh>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshPhysicalMaterial
            color={new THREE.Color("hsl(270, 80%, 65%)")}
            emissive={new THREE.Color("hsl(270, 80%, 55%)")}
            emissiveIntensity={4}
            metalness={0}
            roughness={0}
          />
        </mesh>
        <pointLight color="hsl(270, 80%, 60%)" intensity={1.5} distance={7} />
        <pointLight color="hsl(300, 70%, 55%)" intensity={0.6} distance={5} position={[2, 1, 0]} />
      </Float>
      <FloatingParticles count={70} color="hsl(270, 80%, 70%)" spread={5} />
    </>
  );
}

export function SceneConnection() {
  return (
    <SceneShell opacity={0.45}>
      <TorusKnotObj />
    </SceneShell>
  );
}

/* ═══════════════════════════════════════════════════
   SCENE 7 — "Results" — Enhanced golden crystal + particles + glow
   ═══════════════════════════════════════════════════ */
function CrystalDodecahedron() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);

  const geo = useMemo(() => new THREE.DodecahedronGeometry(1.8, 0), []);
  const wireGeo = useMemo(() => new THREE.WireframeGeometry(new THREE.DodecahedronGeometry(1.8, 0)), []);

  const mat = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("hsl(45, 95%, 58%)"),
      metalness: 0.4,
      roughness: 0.08,
      transmission: 0.75,
      thickness: 1.2,
      transparent: true,
      opacity: 0.6,
      envMapIntensity: 2.5,
    }),
    []
  );

  useFrame((_, delta) => {
    const breath = 1 + Math.sin(Date.now() * 0.0015) * 0.03;
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.12;
      meshRef.current.rotation.z += delta * 0.06;
      meshRef.current.scale.setScalar(breath);
    }
    if (wireRef.current) {
      wireRef.current.rotation.y += delta * 0.12;
      wireRef.current.rotation.z += delta * 0.06;
      wireRef.current.scale.setScalar(breath);
    }
  });

  return (
    <>
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.25}>
        <mesh ref={meshRef} geometry={geo} material={mat} />
        <lineSegments ref={wireRef} geometry={wireGeo}>
          <lineBasicMaterial color={new THREE.Color("hsl(45, 95%, 70%)")} transparent opacity={0.9} />
        </lineSegments>
        {/* Inner glow */}
        <mesh>
          <sphereGeometry args={[0.35, 32, 32]} />
          <meshPhysicalMaterial
            color={new THREE.Color("hsl(45, 95%, 65%)")}
            emissive={new THREE.Color("hsl(45, 95%, 55%)")}
            emissiveIntensity={5}
            metalness={0}
            roughness={0}
          />
        </mesh>
        {/* Orbiting ring */}
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[2.3, 0.02, 16, 64]} />
          <meshPhysicalMaterial color={new THREE.Color("hsl(45, 90%, 60%)")} metalness={0.9} roughness={0.1} emissive={new THREE.Color("hsl(45, 90%, 45%)")} emissiveIntensity={1} />
        </mesh>
        <pointLight color="hsl(45, 95%, 55%)" intensity={1.5} distance={8} />
        <pointLight color="hsl(35, 90%, 50%)" intensity={0.6} distance={5} position={[-2, 1, 0]} />
      </Float>
      <FloatingParticles count={90} color="hsl(45, 90%, 65%)" spread={5} />
    </>
  );
}

export function SceneResults() {
  return (
    <SceneShell opacity={0.45}>
      <CrystalDodecahedron />
    </SceneShell>
  );
}

/* ═══════════════════════════════════════════════════
   SCENE 8 — "Economics" — Octahedron with edge glow
   ═══════════════════════════════════════════════════ */
function OctahedronEdge() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);

  const geo = useMemo(() => new THREE.OctahedronGeometry(1.6, 0), []);
  const wireGeo = useMemo(() => new THREE.WireframeGeometry(new THREE.OctahedronGeometry(1.6, 0)), []);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15;
      meshRef.current.rotation.x += delta * 0.08;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y += delta * 0.15;
      wireRef.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.2}>
      <mesh ref={meshRef} geometry={geo}>
        <meshPhysicalMaterial
          color={new THREE.Color("hsl(180, 80%, 45%)")}
          metalness={0.15}
          roughness={0.05}
          transmission={0.9}
          thickness={1.2}
          transparent
          opacity={0.4}
          envMapIntensity={1.5}
        />
      </mesh>
      <lineSegments ref={wireRef} geometry={wireGeo}>
        <lineBasicMaterial color={new THREE.Color("hsl(180, 80%, 60%)")} transparent opacity={0.7} />
      </lineSegments>
      <pointLight color="hsl(180, 80%, 50%)" intensity={0.6} distance={5} />
    </Float>
  );
}

export function SceneEconomics() {
  return (
    <SceneShell>
      <OctahedronEdge />
    </SceneShell>
  );
}

/* ═══════════════════════════════════════════════════
   SCENE 9 — "Responsibility" — Twin orbiting spheres
   ═══════════════════════════════════════════════════ */
function TwinSpheres() {
  const groupRef = useRef<THREE.Group>(null);

  const mat1 = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("hsl(165, 80%, 48%)"),
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.9,
      thickness: 1.5,
      transparent: true,
      opacity: 0.7,
      envMapIntensity: 1.5,
    }),
    []
  );

  const mat2 = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("hsl(220, 70%, 55%)"),
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.9,
      thickness: 1.5,
      transparent: true,
      opacity: 0.7,
      envMapIntensity: 1.5,
    }),
    []
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.15;
    const children = groupRef.current.children;
    if (children[0]) {
      children[0].position.x = Math.cos(t * 0.5) * 1.2;
      children[0].position.z = Math.sin(t * 0.5) * 1.2;
    }
    if (children[1]) {
      children[1].position.x = Math.cos(t * 0.5 + Math.PI) * 1.2;
      children[1].position.z = Math.sin(t * 0.5 + Math.PI) * 1.2;
    }
  });

  return (
    <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.15}>
      <group ref={groupRef}>
        <mesh material={mat1}>
          <sphereGeometry args={[0.7, 48, 48]} />
        </mesh>
        <mesh material={mat2}>
          <sphereGeometry args={[0.6, 48, 48]} />
        </mesh>
        {/* Connection line */}
        <mesh>
          <torusGeometry args={[1.2, 0.015, 16, 64]} />
          <meshBasicMaterial color={new THREE.Color("hsl(165, 80%, 48%)")} transparent opacity={0.3} />
        </mesh>
        <pointLight color="hsl(165, 80%, 48%)" intensity={0.5} distance={5} />
      </group>
    </Float>
  );
}

export function SceneResponsibility() {
  return (
    <SceneShell>
      <TwinSpheres />
    </SceneShell>
  );
}

/* ═══════════════════════════════════════════════════
   SCENE 10 — "Team" — Organic cluster of spheres
   ═══════════════════════════════════════════════════ */
function OrganicCluster() {
  const groupRef = useRef<THREE.Group>(null);

  const positions = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 6; i++) {
      const phi = Math.acos(-1 + (2 * i) / 6);
      const theta = Math.sqrt(6 * Math.PI) * phi;
      pts.push([
        Math.cos(theta) * Math.sin(phi) * 1.2,
        Math.cos(phi) * 1.2,
        Math.sin(theta) * Math.sin(phi) * 1.2,
      ]);
    }
    return pts;
  }, []);

  const mat = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("hsl(165, 80%, 48%)"),
      metalness: 0.15,
      roughness: 0.08,
      transmission: 0.88,
      thickness: 1,
      transparent: true,
      opacity: 0.6,
      envMapIntensity: 1.5,
    }),
    []
  );

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
      const breath = 1 + Math.sin(Date.now() * 0.001) * 0.02;
      groupRef.current.scale.setScalar(breath);
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.15} floatIntensity={0.2}>
      <group ref={groupRef}>
        {positions.map((pos, i) => (
          <mesh key={i} position={pos} material={mat}>
            <sphereGeometry args={[0.35 + i * 0.03, 32, 32]} />
          </mesh>
        ))}
        {/* Central core */}
        <mesh>
          <sphereGeometry args={[0.25, 32, 32]} />
          <meshPhysicalMaterial
            color={new THREE.Color("hsl(165, 80%, 60%)")}
            emissive={new THREE.Color("hsl(165, 80%, 48%)")}
            emissiveIntensity={2}
            metalness={0}
            roughness={0}
          />
        </mesh>
        <pointLight color="hsl(165, 80%, 48%)" intensity={0.6} distance={5} />
      </group>
    </Float>
  );
}

export function SceneTeam() {
  return (
    <SceneShell>
      <OrganicCluster />
    </SceneShell>
  );
}

/* ═══════════════════════════════════════════════════
   SCENE 11 — "Formats" — Cylinder with stacked rings
   ═══════════════════════════════════════════════════ */
function CylinderRings() {
  const groupRef = useRef<THREE.Group>(null);

  const ringMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("hsl(165, 60%, 50%)"),
      metalness: 0.8,
      roughness: 0.15,
      envMapIntensity: 1.5,
    }),
    []
  );

  const glassMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("hsl(165, 80%, 48%)"),
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.92,
      thickness: 1,
      transparent: true,
      opacity: 0.4,
      envMapIntensity: 1.2,
    }),
    []
  );

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
    }
  });

  const rings = [-1.2, -0.6, 0, 0.6, 1.2];

  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
      <group ref={groupRef}>
        <mesh material={glassMat}>
          <cylinderGeometry args={[0.8, 0.8, 3, 32, 1, true]} />
        </mesh>
        {rings.map((y, i) => (
          <mesh key={i} position={[0, y, 0]} material={ringMat}>
            <torusGeometry args={[0.85 + i * 0.05, 0.03, 16, 64]} />
          </mesh>
        ))}
        <pointLight color="hsl(165, 80%, 48%)" intensity={0.5} distance={5} />
      </group>
    </Float>
  );
}

export function SceneFormats() {
  return (
    <SceneShell>
      <CylinderRings />
    </SceneShell>
  );
}

/* ═══════════════════════════════════════════════════
   SCENE CTA — Bright pulsing sphere
   ═══════════════════════════════════════════════════ */
function PulsingStar() {
  const meshRef = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      const breath = 1 + Math.sin(Date.now() * 0.002) * 0.05;
      meshRef.current.scale.setScalar(breath);
    }
    if (ring1.current) ring1.current.rotation.z += delta * 0.3;
    if (ring2.current) ring2.current.rotation.x += delta * 0.2;
    if (ring3.current) ring3.current.rotation.y += delta * 0.25;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.5, 48, 48]} />
        <meshPhysicalMaterial
          color={new THREE.Color("hsl(165, 80%, 55%)")}
          emissive={new THREE.Color("hsl(165, 80%, 48%)")}
          emissiveIntensity={3}
          metalness={0}
          roughness={0}
        />
      </mesh>
      <mesh ref={ring1}>
        <torusGeometry args={[1.3, 0.02, 16, 64]} />
        <meshPhysicalMaterial color={new THREE.Color("hsl(165, 80%, 48%)")} metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.6, 0.015, 16, 64]} />
        <meshPhysicalMaterial color={new THREE.Color("hsl(190, 90%, 50%)")} metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh ref={ring3} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[1.9, 0.015, 16, 64]} />
        <meshPhysicalMaterial color={new THREE.Color("hsl(165, 60%, 55%)")} metalness={0.9} roughness={0.1} />
      </mesh>
      <pointLight color="hsl(165, 80%, 48%)" intensity={1.2} distance={6} />
    </Float>
  );
}

export function SceneCta() {
  return (
    <SceneShell opacity={0.4}>
      <PulsingStar />
    </SceneShell>
  );
}
