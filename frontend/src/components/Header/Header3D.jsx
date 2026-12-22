import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import FoodModel from '../FoodModel';

const Header3D = () => (
  <Canvas camera={{ position: [3, 12, 3], fov: 50 }}>
    <ambientLight intensity={1.5} />
    <FoodModel />
    <OrbitControls enableZoom={false} />
  </Canvas>
);

export default Header3D;
