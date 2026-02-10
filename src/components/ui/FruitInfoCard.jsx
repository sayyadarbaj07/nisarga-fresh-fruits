import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FruitInfoCard = ({ fruit, index, isActive }) => {
    if (!fruit) return null;

    return (
        <AnimatePresence mode="wait">
            {isActive && (
                <motion.div
                    key={fruit.name}
                    className={`fruit-info-card ${fruit.name === 'Ruby Strawberry' ? 'strawberry-premium-ui' : ''}`}
                    initial={{ opacity: 0, x: -60, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, x: 60, filter: 'blur(10px)' }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                    {/* Glassmorphism Background for Strawberry */}
                    {fruit.name === 'Ruby Strawberry' && (
                        <div className="strawberry-glass-bg" />
                    )}

                    {/* Signature Badge for Strawberry */}
                    {fruit.name === 'Ruby Strawberry' && (
                        <motion.div
                            className="strawberry-signature-badge"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            SIGNATURE HARVEST
                        </motion.div>
                    )}

                    {/* Counter */}
                    <div className="fruit-info-counter">
                        <span className="fruit-info-counter-current">
                            {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="fruit-info-counter-divider">/</span>
                        <span className="fruit-info-counter-total">05</span>
                    </div>

                    {/* Category badge */}
                    <motion.div
                        className="fruit-info-badge"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15, duration: 0.4 }}
                    >
                        <span className="fruit-info-badge-line" />
                        <span className="fruit-info-badge-text">{fruit.category}</span>
                    </motion.div>

                    {/* Fruit name */}
                    <motion.h2
                        className="fruit-info-name"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25, duration: 0.5 }}
                    >
                        {fruit.name}
                    </motion.h2>

                    {/* Origin */}
                    <motion.div
                        className="fruit-info-origin"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.4 }}
                    >
                        <span className="fruit-info-origin-label">Origin</span>
                        <span className="fruit-info-origin-value">{fruit.origin}</span>
                    </motion.div>

                    {/* Berry Specs for Strawberry */}
                    {fruit.name === 'Ruby Strawberry' && (
                        <motion.div
                            className="strawberry-specs-grid"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            <div className="spec-item">
                                <span className="spec-label">Fragrance</span>
                                <div className="spec-dots">
                                    {[1, 2, 3, 4, 5].map(i => <div key={i} className="spec-dot active" />)}
                                </div>
                            </div>
                            <div className="spec-item">
                                <span className="spec-label">Sweetness</span>
                                <div className="spec-dots">
                                    {[1, 2, 3, 4].map(i => <div key={i} className="spec-dot active" />)}
                                    <div className="spec-dot" />
                                </div>
                            </div>
                            <div className="spec-item">
                                <span className="spec-label">Anthocyanin</span>
                                <div className="spec-dots">
                                    {[1, 2, 3, 4, 5].map(i => <div key={i} className="spec-dot active" />)}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Description */}
                    <motion.p
                        className="fruit-info-description"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.45, duration: 0.4 }}
                    >
                        {fruit.description}
                    </motion.p>

                    {/* Progress bar */}
                    <motion.div
                        className="fruit-info-progress"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                    >
                        <div
                            className="fruit-info-progress-fill"
                            style={{ backgroundColor: fruit.color }}
                        />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FruitInfoCard;
