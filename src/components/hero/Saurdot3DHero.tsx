import React, { Component, Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import * as THREE from 'three';
import { ChevronDown } from 'lucide-react';
import { AKSARA_BATAK_SVGS, HERO_LOGO_CONFIG, UI_LABELS } from '../../data/siteContent';
import { useLanguage } from '../../context/LanguageContext';

class CanvasErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface ExtrudedMeshData {
  geometry: THREE.ExtrudeGeometry;
  isSilver: boolean;
}

/**
 * Extrudes the exact 2D shapes from `LogoFor3D-vector.svg` into solid 3D geometry
 * without altering the logo's proportions, curves, or typography.
 */
const ExactLogo3DMesh: React.FC = () => {
  const svgData = useLoader(SVGLoader, HERO_LOGO_CONFIG.svgSrc);
  const groupRef = useRef<THREE.Group>(null);
  const { viewport, pointer } = useThree();

  const { parts, scaleFactor, centerOffset } = useMemo(() => {
    const meshes: ExtrudedMeshData[] = [];
    const box = new THREE.Box3();

    for (const path of svgData.paths) {
      const styleFill = (path.userData?.style?.fill as string | undefined) || path.color.getStyle();
      const normalized = styleFill.toLowerCase();
      // Skip any stray white fills if present
      if (normalized === '#ffffff' || normalized === 'rgb(255,255,255)') continue;

      const isSilver =
        normalized.includes('8a8d94') ||
        (path.color.r > 0.35 && path.color.g > 0.35 && path.color.b > 0.35);

      // Ensure evenodd hole detection so all letter counters (A, R, D, O) & Gorga cutouts stay open
      if (path.userData?.style) {
        path.userData.style.fillRule = 'evenodd';
      }

      const shapes = SVGLoader.createShapes(path);
      if (shapes.length === 0) continue;

      // Measure 2D vertical position in the 1080x1080 SVG so extrusion depth
      // matches stroke thickness (preventing deep side-wall parallax from occluding small letter counters)
      const shapePts = shapes[0].getPoints(6);
      const box2 = new THREE.Box2().setFromPoints(shapePts);
      const isFineMotto = !isSilver && box2.min.y > 940; // "SATAHI SAOLOAN" (~5px stroke)
      const isHeadline = !isSilver && box2.min.y > 810 && box2.min.y <= 940; // "SAURDOT"

      const depth = isSilver ? 18 : isFineMotto ? 5.5 : isHeadline ? 11 : 22;
      const bevelThickness = isFineMotto ? 0.55 : isHeadline ? 1.0 : 1.35;
      const bevelSize = isFineMotto ? 0.18 : isHeadline ? 0.32 : 0.42;

      const geometry = new THREE.ExtrudeGeometry(shapes, {
        depth,
        bevelEnabled: true,
        bevelThickness,
        bevelSize,
        bevelSegments: 3,
        curveSegments: 10,
      });

      // Center extrusion along Z so roof, Singa-Singa emblem, and typography share one balanced 3D mid-plane
      geometry.translate(0, 0, -depth / 2);

      geometry.computeBoundingBox();
      if (geometry.boundingBox) {
        box.union(geometry.boundingBox);
      }

      meshes.push({ geometry, isSilver });
    }

    const center = new THREE.Vector3();
    box.getCenter(center);

    const size = new THREE.Vector3();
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
    return () => {
      parts.forEach((p) => p.geometry.dispose());
    };
  }, [parts]);

  // Scale generously to fill the hero viewport cleanly across desktop & mobile
  const worldSize = Math.min(viewport.width * 0.72, viewport.height * 0.78, 5.4);
  const s = scaleFactor * worldSize;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetX = pointer.y * 0.14;
    const targetY = pointer.x * 0.24;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      delta * 3
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      delta * 3
    );
  });

  return (
    <Float speed={1.35} rotationIntensity={0.12} floatIntensity={0.28}>
      <group ref={groupRef}>
        <group scale={[s, -s, s]}>
          <group position={[-centerOffset.x, -centerOffset.y, -centerOffset.z]}>
            {parts.map((part, idx) => (
              <mesh key={idx} geometry={part.geometry} castShadow receiveShadow>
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

/**
 * 19 Aksara Batak SVG letters extruded into small, varied-size white 3D glyphs
 * that drift and sparkle softly around the 3D Saurdot logo.
 */
const FlyingAksaraBatak: React.FC = () => {
  const loadedSvgs = useLoader(SVGLoader, AKSARA_BATAK_SVGS);
  const { viewport } = useThree();

  const glyphGeometries = useMemo(() => {
    return loadedSvgs.map((svg) => {
      const shapes: THREE.Shape[] = [];
      for (const p of svg.paths) {
        if (p.userData?.style) {
          p.userData.style.fillRule = 'evenodd';
        }
        shapes.push(...SVGLoader.createShapes(p));
      }
      const geo = new THREE.ExtrudeGeometry(shapes, {
        depth: 20,
        bevelEnabled: true,
        bevelThickness: 2.5,
        bevelSize: 1.5,
        bevelSegments: 2,
        curveSegments: 6,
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
      // Pseudo-random deterministic distribution so letters frame the logo evenly
      const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.35;
      const ringRadius = 0.62 + ((i * 37) % 100) / 140; // keeps clear of dead center
      const x = Math.cos(angle) * spreadX * ringRadius * 0.85;
      const y = Math.sin(angle) * spreadY * ringRadius * 0.85;
      const z = -1.8 + ((i * 53) % 100) / 28; // varied depth (-1.8 .. +1.7)

      // Varied subtle sizes (not too big)
      const sizeOptions = [0.00048, 0.00062, 0.00076, 0.0009, 0.00105];
      const scale = sizeOptions[i % sizeOptions.length];

      items.push({
        geoIndex: i % glyphGeometries.length,
        basePos: [x, y, z],
        scale,
        orbitSpeed: 0.22 + (i % 5) * 0.07,
        floatAmp: 0.16 + (i % 4) * 0.06,
        phase: i * 1.17,
        rotSpeed: [
          ((i % 3) - 1) * 0.18,
          0.22 + (i % 4) * 0.08,
          ((i % 5) - 2) * 0.09,
        ],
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
  geometry: THREE.ExtrudeGeometry;
  particle: GlyphParticle;
}> = ({ geometry, particle }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.x =
        particle.basePos[0] + Math.sin(t * particle.orbitSpeed + particle.phase) * particle.floatAmp;
      meshRef.current.position.y =
        particle.basePos[1] +
        Math.cos(t * particle.orbitSpeed * 0.9 + particle.phase) * particle.floatAmp;
      meshRef.current.rotation.x += particle.rotSpeed[0] * delta;
      meshRef.current.rotation.y += particle.rotSpeed[1] * delta;
      meshRef.current.rotation.z += particle.rotSpeed[2] * delta;
    }
    if (matRef.current) {
      // Gentle white sparkle shimmer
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

const HeroFallback: React.FC = () => (
  <div className="relative z-10 flex items-center justify-center px-6">
    <img
      src="/media/logo/LogoFor3D.png"
      alt="SAURDOT Satahi Saoloan"
      className="max-h-[68vh] w-auto max-w-[82vw] rounded-3xl object-contain drop-shadow-2xl"
    />
  </div>
);

export const Saurdot3DHero: React.FC<{ onScrollDown?: () => void }> = ({ onScrollDown }) => {
  const { t } = useLanguage();

  return (
    <section
      className="relative flex h-screen w-full items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 48%, #f2e4d3 0%, #dfb89b 28%, #b34946 66%, #7d2224 100%)',
      }}
      aria-label="Saurdot 3D Hero"
    >
      {/* Batak Gorga accents from user's folder — warm & uplifting framing */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/media/Gorga/processed/gorga-05-simetris-cream.svg"
          alt=""
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[88vh] w-auto -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.18]"
        />
        <img
          src="/media/Gorga/processed/gorga-01-lineart-gold.svg"
          alt=""
          aria-hidden="true"
          className="absolute -left-16 top-1/2 hidden h-[85vh] w-auto -translate-y-1/2 object-contain opacity-[0.26] md:block"
        />
        <img
          src="/media/Gorga/processed/gorga-01-lineart-gold.svg"
          alt=""
          aria-hidden="true"
          className="absolute -right-16 top-1/2 hidden h-[85vh] w-auto -translate-y-1/2 -scale-x-100 object-contain opacity-[0.26] md:block"
        />
      </div>

      {/* Fullscreen Interactive 3D Canvas */}
      <div className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing">
        <CanvasErrorBoundary fallback={<HeroFallback />}>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 7.2], fov: 42 }}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={1.05} />
            <directionalLight position={[5, 6, 8]} intensity={2.6} color="#fff7ec" />
            <directionalLight position={[-6, -3, 6]} intensity={1.5} color="#ffd9b3" />
            <directionalLight position={[0, 4, -5]} intensity={1.4} color="#ffffff" />
            <pointLight position={[0, 0, 5]} intensity={1.1} color="#ffe9cc" />

            <Suspense fallback={null}>
              <ExactLogo3DMesh />
              <FlyingAksaraBatak />
            </Suspense>

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              rotateSpeed={0.65}
              minPolarAngle={Math.PI / 2.4}
              maxPolarAngle={Math.PI / 1.7}
              minAzimuthAngle={-Math.PI / 3.5}
              maxAzimuthAngle={Math.PI / 3.5}
            />
          </Canvas>
        </CanvasErrorBoundary>
      </div>

      {/* Subtle scroll cue */}
      <button
        type="button"
        onClick={onScrollDown}
        className="group absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 rounded-full bg-[#1a0c0e]/45 px-4 py-1.5 text-[#f5efe6] backdrop-blur-sm transition hover:bg-[#1a0c0e]/70"
        aria-label={t(UI_LABELS.hero.scrollHint)}
      >
        <span className="font-mono-editorial text-[11px] uppercase tracking-[0.22em]">
          {t(UI_LABELS.hero.dragHint)}
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#f5efe6]" />
      </button>
    </section>
  );
};
