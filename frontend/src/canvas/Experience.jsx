import React, { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF, Center } from '@react-three/drei';

function Model({ url }) {
  // useMemo prevents re-loading the model if the URL stays the same
  const { scene } = useGLTF(url);
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  return <primitive object={clonedScene} />;
}

export default function Experience({ modelUrl }) {
  return (
    <Canvas 
      dpr={[1, 1.5]} // Lower density to save GPU memory
      gl={{ antialias: false, powerPreference: "high-performance" }} 
      camera={{ fov: 45 }} 
      style={{ height: '100%', width: '100%' }}
    >
      <color attach="background" args={['#f9fafb']} />
      <Suspense fallback={null}>
        <Stage environment="city" intensity={0.5} adjustCamera={true}>
          <Center>
            <Model url={modelUrl} />
          </Center>
        </Stage>
      </Suspense>
      <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.75} />
    </Canvas>
  );
}
