import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Group, Mesh, MeshPhongMaterial } from 'three';
import { ModelBoundary, preloadModel, useStudioModel } from './StudioModel';

const path = '/helix.glb';
preloadModel(path);

function Helices() {
  const scene = useStudioModel(path);
  const [left, right] = useMemo(() => {
    const model = scene.clone();
    model.traverse(child => {
      if (child instanceof Mesh) {
        child.material = new MeshPhongMaterial({ color: child.material.color, shininess: 30 });
      }
    });
    return [model, model.clone()];
  }, [scene]);

  const leftRef = useRef<Group>(null);
  const rightRef = useRef<Group>(null);
  useFrame(({ clock, viewport }) => {
    const t = clock.elapsedTime;
    const x = viewport.width / 2 - 0.25;
    const y = 0.2 * Math.sin(t);
    if (leftRef.current && rightRef.current) {
      leftRef.current.position.set(-x, y, 0);
      rightRef.current.position.set(x, -y, 0);
      leftRef.current.rotation.set(0, t * 0.42, 0.12);
      rightRef.current.rotation.set(0, Math.PI - t * 0.42, -0.12);
    }
  });

  return (
    <>
      <group ref={leftRef}><primitive object={left} /></group>
      <group ref={rightRef}><primitive object={right} /></group>
    </>
  );
}

export function DNADualCanvas({ active }: { active: boolean }) {
  return (
    <ModelBoundary>
      <Canvas
        dpr={1}
        frameloop={active ? 'always' : 'demand'}
        camera={{ position: [0, 0, 18], fov: 30 }}
        gl={{ antialias: false, alpha: true, stencil: false }}
      >
        <hemisphereLight args={['#ffffff', '#567289', 1.3]} />
        <directionalLight position={[6, 12, 8]} intensity={2} />
        <directionalLight position={[-6, 6, 4]} intensity={1.2} color="#7cd4fd" />
        <Suspense fallback={null}><Helices /></Suspense>
      </Canvas>
    </ModelBoundary>
  );
}
