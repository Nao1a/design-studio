import { Suspense, useMemo } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei/core/OrbitControls';
import { Box3, Mesh, MeshPhongMaterial, Vector3 } from 'three';
import { ModelBoundary, preloadModel, useStudioModel } from './StudioModel';

const path = '/studio.glb';
preloadModel(path);

function StudioModel() {
  const scene = useStudioModel(path);
  const viewport = useThree(state => state.viewport);
  const model = useMemo(() => {
    const copy = scene.clone();
    const center = new Box3().setFromObject(copy, true).getCenter(new Vector3());
    copy.position.sub(center);
    // Direct lighting avoids generating cube maps and shadow textures on startup.
    const steel = new MeshPhongMaterial({ color: '#aabecb', specular: '#effaff', shininess: 48 });
    copy.traverse(child => {
      if (child instanceof Mesh) child.material = steel;
    });
    return copy;
  }, [scene]);

  return (
    <group scale={Math.min(viewport.width, viewport.height) * 0.61} rotation={[0, 0, 0.45]}>
      <primitive object={model} />
    </group>
  );
}

export function HeroCanvas({ active }: { active: boolean }) {
  return (
    <ModelBoundary>
      <Canvas
        dpr={[1, 1.25]}
        frameloop={active ? 'always' : 'demand'}
        camera={{ position: [0, 0, 3.6], fov: 38 }}
        gl={{ antialias: true, alpha: true, stencil: false }}
        className="cursor-grab active:cursor-grabbing"
      >
        <hemisphereLight args={['#ffffff', '#38516d', 1.15]} />
        <directionalLight position={[4, 6, 4]} intensity={2.3} />
        <directionalLight position={[-4, 1, -2]} intensity={1.6} color="#a3ddff" />
        <Suspense fallback={null}>
          <StudioModel />
          <OrbitControls
            enableZoom={false} enablePan={false} enableDamping dampingFactor={0.08}
            rotateSpeed={1.3} minPolarAngle={Math.PI * 0.15} maxPolarAngle={Math.PI * 0.85}
            autoRotate={active} autoRotateSpeed={1.25}
          />
        </Suspense>
      </Canvas>
    </ModelBoundary>
  );
}
