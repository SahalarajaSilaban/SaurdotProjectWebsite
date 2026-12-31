import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import {
  Box2,
  Box3,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  Shape,
  Vector3,
} from 'three';
import { AKSARA_BATAK_SVGS, HERO_LOGO_CONFIG } from '../../data/siteContent';

interface ExtrudedMeshData {
  geometry: ExtrudeGeometry;
  isSilver: boolean;
}

const ExactLogo3DMesh: React.FC<{ onReady?: () => void }> = ({ onReady }) => {
  const svgData = useLoader(SVGLoader, HERO_LOGO_CONFIG.svgSrc);
  const groupRef = useRef<Group>(null);
  const { viewport, pointer } = useThree();

  const { parts, scaleFactor, centerOffset } = useMemo(() => {
    const meshes: ExtrudedMeshData[] = [];
    const box = new Box3();

    for (const path of svgData.paths) {
      const styleFill =
        (path.userData?.style?.fill as string | undefined) || path.color.getStyle();
      const normalized = styleFill.toLowerCase();
      if (normalized === '#ffffff' || normalized === 'rgb(255,255,255)') continue;

      const isSilver =
        normalized.includes('8a8d94') ||
        (path.color.r > 0.35 && path.color.g > 0.35 && path.color.b > 0.35);

      if (path.userData?.style) {
        path.userData.style.fillRule = 'evenodd';
      }

      const shapes = SVGLoader.createShapes(path);
      if (shapes.length === 0) continue;

      const shapePts = shapes[0].getPoints(6);
      const box2 = new Box2().setFromPoints(shapePts);
      const isFineMotto = !isSilver && box2.min.y > 940;
      const isHeadline = !isSilver && box2.min.y > 810 && box2.min.y <= 940;

      const depth = isSilver ? 18 : isFineMotto ? 5.5 : isHeadline ? 11 : 22;
      const bevelThickness = isFineMotto ? 0.55 : isHeadline ? 1.0 : 1.35;
      const bevelSize = isFineMotto ? 0.18 : isHeadline ? 0.32 : 0.42;

      const geometry = new ExtrudeGeometry(shapes, {
        depth,
        bevelEnabled: true,
        bevelThickness,
        bevelSize,
        bevelSegments: 2,
        curveSegments: 8,
      });

      geometry.translate(0, 0, -depth / 2);
      geometry.computeBoundingBox();
      if (geometry.boundingBox) {
        box.union(geometry.boundingBox);
      }

      meshes.push({ geometry, isSilver });
    }

    const center = new Vector3();
    box.getCenter(center);

    const size = new Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, 1);
    const baseScale = 1 / maxDim;

    return {
      parts: meshes,
      scaleFactor: baseScale,
      centerOffset: center,
    };
  }, [svgData]);

  useEffect(() => {
    onReady?.();
    return () => {
      parts.forEach((p) => p.geometry.dispose());
    };
  }, [onReady, parts]);

  const worldSize = Math.min(viewport.width * 0.72, viewport.height * 0.78, 5.4);
  const s = scaleFactor * worldSize;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetX = pointer.y * 0.14;
    const targetY = pointer.x * 0.24;
    groupRef.current.rotation.x = MathUtils.lerp(groupRef.current.rotation.x, targetX, delta * 3);
    groupRef.current.rotation.y = MathUtils.lerp(groupRef.current.rotation.y, targetY, delta * 3);
  });

  return (
    <Float speed={1.35} rotationIntensity={0.12} floatIntensity={0.28}>
      <group ref={groupRef}>
        <group scale={[s, -s, s]}>
          <group position={[-centerOffset.x, -centerOffset.y, -centerOffset.z]}>
            {parts.map((part, idx) => (
              <mesh key={idx} geometry={part.geometry}>
                {part.isSilver ? (
                  <meshPhysicalMaterial
                    color="#a4a7ae"
                    metalness={0.62}
                    roughness={0.26}
                    clearcoat={0.55}
                    clearcoatRoughness={0.2}
                  />
                ) : (
                  <meshPhysicalMaterial
                    color="#171213"
                    metalness={0.32}
                    roughness={0.34}
                    clearcoat={0.65}
                    clearcoatRoughness={0.18}
                  />
                )}
              </mesh>
            ))}
          </group>
        </group>
      </group>
    </Float>
  );
};

interface GlyphParticle {
  geoIndex: number;
  basePos: [number, number, number];
  scale: number;
  orbitSpeed: number;
  floatAmp: number;
  phase: number;
  rotSpeed: [number, number, number];
  sparkleSpeed: number;
}

const FlyingAksaraBatak: React.FC = () => {
  const loadedSvgs = useLoader(SVGLoader, AKSARA_BATAK_SVGS);
  const { viewport } = useThree();

  const glyphGeometries = useMemo(() => {
    return loadedSvgs.map((svg) => {
      const shapes: Shape[] = [];
      for (const p of svg.paths) {
        if (p.userData?.style) {
          p.userData.style.fillRule = 'evenodd';
        }
        shapes.push(...SVGLoader.createShapes(p));
      }
      const geo = new ExtrudeGeometry(shapes, {
        depth: 20,
        bevelEnabled: true,
        bevelThickness: 2.5,
        bevelSize: 1.5,
        bevelSegments: 2,
        curveSegments: 5,
      });
      geo.center();
      geo.computeBoundingBox();
      return geo;
    });
  }, [loadedSvgs]);

  useEffect(() => {
    return () => {
      glyphGeometries.forEach((g) => g.dispose());
    };
  }, [glyphGeometries]);

  const particles = useMemo<GlyphParticle[]>(() => {
    const spreadX = Math.max(viewport.width * 0.56, 4.6);
    const spreadY = Math.max(viewport.height * 0.44, 2.8);
    const items: GlyphParticle[] = [];
    const count = 26;

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.35;
      const ringRadius = 0.62 + ((i * 37) % 100) / 140;
      const x = Math.cos(angle) * spreadX * ringRadius * 0.85;
      const y = Math.sin(angle) * spreadY * ringRadius * 0.85;
      const z = -1.8 + ((i * 53) % 100) / 28;

      const sizeOptions = [0.00048, 0.00062, 0.00076, 0.0009, 0.00105];
      const scale = sizeOptions[i % sizeOptions.length];

      items.push({
        geoIndex: i % glyphGeometries.length,
        basePos: [x, y, z],
        scale,
        orbitSpeed: 0.22 + (i % 5) * 0.07,
        floatAmp: 0.16 + (i % 4) * 0.06,
        phase: i * 1.17,
        rotSpeed: [((i % 3) - 1) * 0.18, 0.22 + (i % 4) * 0.08, ((i % 5) - 2) * 0.09],
        sparkleSpeed: 1.6 + (i % 6) * 0.45,
      });
    }
    return items;
  }, [glyphGeometries.length, viewport.height, viewport.width]);

  return (
    <group>
      {particles.map((item, idx) => (
        <AksaraGlyphMesh
          key={idx}
          geometry={glyphGeometries[item.geoIndex]}
          particle={item}
        />
      ))}
    </group>
  );
};

const AksaraGlyphMesh: React.FC<{
  geometry: ExtrudeGeometry;
  particle: GlyphParticle;
}> = ({ geometry, particle }) => {
  const meshRef = useRef<Mesh>(null);
  const matRef = useRef<MeshStandardMaterial>(null);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.x =
        particle.basePos[0] +
        Math.sin(t * particle.orbitSpeed + particle.phase) * particle.floatAmp;
      meshRef.current.position.y =
        particle.basePos[1] +
        Math.cos(t * particle.orbitSpeed * 0.9 + particle.phase) * particle.floatAmp;
      meshRef.current.rotation.x += particle.rotSpeed[0] * delta;
      meshRef.current.rotation.y += particle.rotSpeed[1] * delta;
      meshRef.current.rotation.z += particle.rotSpeed[2] * delta;
    }
    if (matRef.current) {
      const pulse = 0.5 + 0.5 * Math.sin(t * particle.sparkleSpeed + particle.phase * 2.1);
      matRef.current.emissiveIntensity = 0.35 + pulse * 0.75;
      matRef.current.opacity = 0.68 + pulse * 0.3;
    }
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={particle.basePos}
      scale={[particle.scale, -particle.scale, particle.scale]}
    >
      <meshStandardMaterial
        ref={matRef}
        color="#ffffff"
        emissive="#fff4e6"
        emissiveIntensity={0.65}
        transparent
        opacity={0.85}
        roughness={0.22}
        metalness={0.15}
      />
    </mesh>
  );
};

export interface Saurdot3DSceneProps {
  isActive: boolean;
  maxDpr: number;
  enableOrbit?: boolean;
  onReady: () => void;
  onFallback: () => void;
}

const Saurdot3DScene: React.FC<Saurdot3DSceneProps> = ({
  isActive,
  maxDpr,
  enableOrbit = true,
  onReady,
  onFallback,
}) => {
  return (
    <Canvas
      dpr={[1, maxDpr]}
      frameloop={isActive ? 'always' : 'never'}
      camera={{ position: [0, 0, 7.2], fov: 42 }}
      gl={{ antialias: maxDpr > 1, alpha: true, powerPreference: 'high-performance' }}
      style={{ touchAction: enableOrbit ? 'none' : 'pan-y' }}
      onCreated={({ gl }) => {
        gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
        if (!enableOrbit) {
          gl.domElement.style.touchAction = 'pan-y';
        }
        const ctx = gl.getContext();
        const dbg = ctx.getExtension('WEBGL_debug_renderer_info');
        const rendererName = dbg
          ? String(ctx.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '')
          : String(ctx.getParameter(ctx.RENDERER) || '');
        if (/swiftshader|llvmpipe|software|basic render/i.test(rendererName)) {
          onFallback();
        }
      }}
    >
      <ambientLight intensity={1.05} />
      <directionalLight position={[5, 6, 8]} intensity={2.6} color="#fff7ec" />
      <directionalLight position={[-6, -3, 6]} intensity={1.5} color="#ffd9b3" />
      <directionalLight position={[0, 4, -5]} intensity={1.4} color="#ffffff" />
      <pointLight position={[0, 0, 5]} intensity={1.1} color="#ffe9cc" />

      <Suspense fallback={null}>
        <ExactLogo3DMesh onReady={onReady} />
        <FlyingAksaraBatak />
      </Suspense>

      {enableOrbit && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.65}
          minPolarAngle={Math.PI / 2.4}
          maxPolarAngle={Math.PI / 1.7}
          minAzimuthAngle={-Math.PI / 3.5}
          maxAzimuthAngle={Math.PI / 3.5}
        />
      )}
    </Canvas>
  );
};

export default Saurdot3DScene;
