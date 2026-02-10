import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 150;

const ParticleField = ({ scrollProgress = 0 }) => {
    const meshRef = useRef();

    const { positions, colors, sizes } = useMemo(() => {
        const pos = new Float32Array(PARTICLE_COUNT * 3);
        const col = new Float32Array(PARTICLE_COUNT * 3);
        const siz = new Float32Array(PARTICLE_COUNT);

        const goldColor = new THREE.Color('#C5A059');
        const greenColor = new THREE.Color('#1A4325');
        const whiteColor = new THREE.Color('#ffffff');

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            // Distribute in a wide area
            pos[i * 3] = (Math.random() - 0.5) * 20;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;

            // Mixed brand colors
            const colorChoice = Math.random();
            let color;
            if (colorChoice < 0.4) {
                color = goldColor;
            } else if (colorChoice < 0.7) {
                color = greenColor;
            } else {
                color = whiteColor;
            }
            col[i * 3] = color.r;
            col[i * 3 + 1] = color.g;
            col[i * 3 + 2] = color.b;

            siz[i] = Math.random() * 0.04 + 0.01;
        }

        return { positions: pos, colors: col, sizes: siz };
    }, []);

    const initialPositions = useMemo(() => new Float32Array(positions), [positions]);

    useFrame((state) => {
        if (!meshRef.current) return;
        const time = state.clock.elapsedTime;
        const posAttr = meshRef.current.geometry.attributes.position;

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const ix = i * 3;
            const baseX = initialPositions[ix];
            const baseY = initialPositions[ix + 1];
            const baseZ = initialPositions[ix + 2];

            // Gentle floating drift
            posAttr.array[ix] = baseX + Math.sin(time * 0.3 + i * 0.5) * 0.3;
            posAttr.array[ix + 1] = baseY + Math.sin(time * 0.2 + i * 0.7) * 0.4 + scrollProgress * -2;
            posAttr.array[ix + 2] = baseZ + Math.cos(time * 0.25 + i * 0.3) * 0.2;
        }
        posAttr.needsUpdate = true;
    });

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                    count={PARTICLE_COUNT}
                />
                <bufferAttribute
                    attach="attributes-color"
                    args={[colors, 3]}
                    count={PARTICLE_COUNT}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                vertexColors
                transparent
                opacity={0.6}
                sizeAttenuation
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
};

export default ParticleField;
