import React, { useRef, useEffect, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';

import ImageFruit from './fruits/ImageFruit';

// Import images to let Vite handle them correctly
import orangeImg from '../../assets/orange.png';
import appleImg from '../../assets/apple.png';
import bananaImg from '../../assets/banana.png';
import kiwiImg from '../../assets/kewi.png';
import strawberryImg from '../../assets/straberry.png';

const FRUITS_DATA = [
    {
        name: 'Valencia Orange',
        category: 'Premium Citrus',
        origin: 'Spain & South Africa',
        description: 'Exceptional sweetness and juice content, sourced from heritage groves.',
        imageUrl: orangeImg,
        color: '#e87020',
    },
    {
        name: 'Crisp Fuji Apple',
        category: 'Global Reserve',
        origin: 'Japan & Washington State',
        description: 'Remarkable firmness and honey-like sweetness with laser-scan perfection.',
        imageUrl: appleImg,
        color: '#cc2233',
    },
    {
        name: 'Grand Cavendish',
        category: 'Exotic Reserve',
        origin: 'Ecuador & Costa Rica',
        description: 'Perfectly ripened under tropical canopy for unmatched creaminess.',
        imageUrl: bananaImg,
        color: '#e8c834',
    },
    {
        name: 'Heritage Kiwi',
        category: 'Antioxidant Rich',
        origin: 'New Zealand (Zespri)',
        description: 'Vibrant green flesh with a refreshing, tang-sweet profile.',
        imageUrl: kiwiImg,
        color: '#7a5a30',
    },
    {
        name: 'Ruby Strawberry',
        category: 'Boutique Harvest',
        origin: 'California & Egypt',
        description: 'Intensely fragrant and deep red to the core.',
        imageUrl: strawberryImg,
        color: '#cc1133',
    },
];

const ScrollStage = ({ scrollProgress = 0, onFruitChange }) => {
    const fruitsRef = useRef([]);
    const { camera, viewport } = useThree();
    const prevFruitIndex = useRef(-1);
    const isMobile = viewport.width < 6; // Rough estimate for mobile viewport in 3D units

    // Store refs for each fruit
    const setFruitRef = useCallback((index) => (el) => {
        fruitsRef.current[index] = el;
    }, []);

    // Calculate which fruit is active based on scroll progress
    const activeFruitIndex = Math.min(
        Math.floor(scrollProgress * FRUITS_DATA.length),
        FRUITS_DATA.length - 1
    );

    // Notify parent of fruit change
    useEffect(() => {
        if (activeFruitIndex !== prevFruitIndex.current) {
            prevFruitIndex.current = activeFruitIndex;
            if (onFruitChange) {
                onFruitChange(activeFruitIndex, FRUITS_DATA[activeFruitIndex]);
            }
        }
    }, [activeFruitIndex, onFruitChange]);

    useFrame(() => {
        const totalFruits = FRUITS_DATA.length;

        fruitsRef.current.forEach((fruitGroup, index) => {
            if (!fruitGroup) return;

            // Calculate per-fruit progress (0-1 when this fruit is the active one)
            const fruitStart = index / totalFruits;
            const fruitEnd = (index + 1) / totalFruits;
            const fruitProgress = Math.max(0, Math.min(1, (scrollProgress - fruitStart) / (fruitEnd - fruitStart)));

            const isActive = index === activeFruitIndex;
            const isPast = index < activeFruitIndex;
            const isFuture = index > activeFruitIndex;

            // Target values
            let targetX = 0;
            let targetY = 0;
            let targetZ = 0;
            let targetScale = isMobile ? 0.7 : 1.0;
            let targetRotY = fruitProgress * Math.PI * 2;
            let targetOpacity = 1;

            if (isActive) {
                // Active fruit: centered, zooms in slightly, rotates
                const enterProgress = Math.min(fruitProgress * 3, 1); // Fast entrance
                const exitProgress = Math.max(0, (fruitProgress - 0.7) / 0.3); // Fade out at end

                if (isMobile) {
                    // On mobile, keep more centered but higher to clear the info card at bottom
                    targetX = (1 - enterProgress) * 3;
                    targetY = 0.8 - exitProgress * 2; // Move up for mobile
                    targetScale = (0.6 + enterProgress * 0.5) * 1.2;
                } else {
                    targetX = (1 - enterProgress) * 4; // Slide in from right
                    targetScale = 0.8 + enterProgress * 0.7; // Scale up
                    targetY = -exitProgress * 2; // Drop down when leaving
                }

                // Camera subtle dolly
                const cameraDist = isMobile ? 6 : (5 - enterProgress * 0.8 + exitProgress * 0.5);
                camera.position.z += (cameraDist - camera.position.z) * 0.05;
            } else if (isPast) {
                targetX = -5;
                targetScale = 0.3;
                targetOpacity = 0;
            } else {
                targetX = 5;
                targetScale = 0.3;
                targetOpacity = 0;
            }

            // Smooth interpolation (lerp)
            fruitGroup.position.x += (targetX - fruitGroup.position.x) * 0.08;
            fruitGroup.position.y += (targetY - fruitGroup.position.y) * 0.08;
            fruitGroup.position.z += (targetZ - fruitGroup.position.z) * 0.08;

            const currentScale = fruitGroup.scale.x;
            const newScale = currentScale + (targetScale - currentScale) * 0.08;
            fruitGroup.scale.set(newScale, newScale, newScale);

            fruitGroup.rotation.y += (targetRotY - fruitGroup.rotation.y) * 0.05;

            // Visibility
            fruitGroup.visible = !(isPast || isFuture) || Math.abs(scrollProgress - (index / totalFruits)) < 0.2;
        });
    });

    return (
        <group>
            {FRUITS_DATA.map((fruit, index) => {
                return (
                    <ImageFruit
                        key={fruit.name}
                        ref={setFruitRef(index)}
                        imageUrl={fruit.imageUrl}
                        scale={0.3}
                        position={[index === 0 ? 0 : 5, 0, 0]}
                        visible={true}
                    />
                );
            })}
        </group>
    );
};

export { FRUITS_DATA };
export default ScrollStage;
