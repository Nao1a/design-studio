import { Component, type ReactNode } from 'react';
import { useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const configure = (loader: GLTFLoader) => loader.setMeshoptDecoder(MeshoptDecoder);

export function useStudioModel(url: string) {
  return useLoader(GLTFLoader, url, configure).scene;
}

export function preloadModel(url: string) {
  useLoader.preload(GLTFLoader, url, configure);
}

// A failed WebGL context or asset should never take down the rest of the page.
export class ModelBoundary extends Component<{children: ReactNode}, {failed: boolean}> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}
