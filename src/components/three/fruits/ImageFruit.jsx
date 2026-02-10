import React, { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

const ImageFruit = React.forwardRef(({ imageUrl, scale = 1, visible = true, ...props }, ref) => {
    const meshRef = useRef();
    const groupRef = useRef();

    // Use forwardRef to expose the group for ScrollStage to animate
    React.useImperativeHandle(ref, () => groupRef.current);

    // Load the texture
    const texture = useLoader(THREE.TextureLoader, imageUrl);

    useFrame((state) => {
        if (meshRef.current) {
            // Maintaining the subtle float from before
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.05;
        }
    });

    if (!visible) return null;

    return (
        <group ref={groupRef} scale={scale} {...props}>
            <mesh ref={meshRef}>
                <planeGeometry args={[2, 2]} />
                <meshBasicMaterial
                    map={texture}
                    transparent={true}
                    side={THREE.DoubleSide}
                    alphaTest={0.1}
                />
            </mesh>

            {/* Subtle glow/shadow behind the image to keep it premium */}
            <mesh position={[0, 0, -0.05]} scale={1.1}>
                <planeGeometry args={[2, 2]} />
                <meshBasicMaterial
                    color="#000000"
                    transparent={true}
                    opacity={0.2}
                    map={texture}
                    side={THREE.DoubleSide}
                />
            </mesh>
        </group>
    );
});

ImageFruit.displayName = 'ImageFruit';
export default ImageFruit;
