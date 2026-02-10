import React from 'react';
import { Environment } from '@react-three/drei';

const FruitScene = () => {
    return (
        <>
            {/* Ambient light for base illumination */}
            <ambientLight intensity={0.3} color="#fdfcf8" />

            {/* Main key light — warm directional */}
            <directionalLight
                position={[5, 8, 5]}
                intensity={1.2}
                color="#fff8e8"
                castShadow
                shadow-mapSize-width={1024}
                shadow-mapSize-height={1024}
                shadow-camera-near={0.5}
                shadow-camera-far={50}
                shadow-camera-left={-10}
                shadow-camera-right={10}
                shadow-camera-top={10}
                shadow-camera-bottom={-10}
            />

            {/* Fill light — cooler, from opposite side */}
            <directionalLight
                position={[-3, 4, -3]}
                intensity={0.4}
                color="#c5d8ff"
            />

            {/* Rim/back light for edge definition */}
            <pointLight
                position={[0, 3, -5]}
                intensity={0.6}
                color="#C5A059"
                distance={20}
            />

            {/* Subtle bottom fill */}
            <pointLight
                position={[0, -3, 2]}
                intensity={0.2}
                color="#1A4325"
                distance={15}
            />

            {/* Environment map for realistic reflections */}
            <Environment preset="studio" environmentIntensity={0.3} />

            {/* Ground shadow receiver */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
                <planeGeometry args={[50, 50]} />
                <shadowMaterial opacity={0.15} />
            </mesh>
        </>
    );
};

export default FruitScene;
