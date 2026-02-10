import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import FruitScene from './FruitScene';

const FruitCanvas = ({ children, className = '', style = {} }) => {
    return (
        <div className={`fruit-canvas-container ${className}`} style={style}>
            <Canvas
                shadows
                dpr={[1, 2]}
                camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 100 }}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: 'high-performance',
                }}
                style={{ background: 'transparent' }}
            >
                <Suspense fallback={null}>
                    <FruitScene />
                    {children}
                </Suspense>
            </Canvas>
        </div>
    );
};

export default FruitCanvas;
