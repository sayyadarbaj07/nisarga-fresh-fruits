import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Thermometer,
  ShieldCheck,
  Leaf,
  ArrowRight,
  Award,
} from "lucide-react";
import { Link } from "react-router-dom";

import FruitCanvas from "../components/three/FruitCanvas";
import ScrollStage, { FRUITS_DATA } from "../components/three/ScrollStage";
import ParticleField from "../components/three/ParticleField";
import ScrollIndicator from "../components/ui/ScrollIndicator";
import FruitInfoCard from "../components/ui/FruitInfoCard";

const Home = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeFruit, setActiveFruit] = useState({ index: 0, data: FRUITS_DATA[0] });
  const scrollContainerRef = useRef(null);
  const lastInteraction = useRef(Date.now());

  // Track scroll position for the 3D section
  useEffect(() => {
    const handleScroll = () => {
      // Update interaction on scroll
      lastInteraction.current = Date.now();

      if (!scrollContainerRef.current) return;
      const container = scrollContainerRef.current;
      const rect = container.getBoundingClientRect();
      const containerHeight = container.offsetHeight - window.innerHeight;

      if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
        const progress = Math.abs(rect.top) / containerHeight;
        setScrollProgress(Math.max(0, Math.min(1, progress)));
      } else if (rect.top > 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(1);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track other interactions (mouse, touch, keyboard)
  useEffect(() => {
    const updateInteraction = () => {
      lastInteraction.current = Date.now();
    };

    const events = ['mousemove', 'mousedown', 'keydown', 'touchstart'];
    events.forEach(event => window.addEventListener(event, updateInteraction, { passive: true }));

    return () => {
      events.forEach(event => window.removeEventListener(event, updateInteraction));
    };
  }, []);

  // Auto-rotation timer
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      if (now - lastInteraction.current >= 10000) {
        if (!scrollContainerRef.current) return;

        const totalFruits = FRUITS_DATA.length;
        const nextIndex = (activeFruit.index + 1) % totalFruits;
        const container = scrollContainerRef.current;
        const containerHeight = container.offsetHeight - window.innerHeight;

        // Target progress slightly into the next fruit's zone
        const targetProgress = nextIndex / totalFruits + 0.05;
        const targetScroll = container.offsetTop + (targetProgress * containerHeight);

        window.scrollTo({
          top: targetScroll,
          behavior: 'smooth'
        });

        // Note: window.scrollTo triggers 'scroll' event, which resets lastInteraction via handleScroll
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [activeFruit.index]);

  const handleFruitChange = useCallback((index, data) => {
    setActiveFruit({ index, data });
  }, []);

  const stats = [
    { value: "64+", label: "Importing Nations" },
    { value: "180k", label: "Tons Exported Annually" },
    { value: "12", label: "Logistics Hubs" },
    { value: "0%", label: "Quality Compromise" },
  ];

  const services = [
    {
      icon: Thermometer,
      title: "Precision Thermal Control",
      description:
        "Advanced real-time monitoring of atmosphere and temperature levels.",
    },
    {
      icon: ShieldCheck,
      title: "Elite Certification",
      description:
        "Surpassing GlobalG.A.P and organic standards across all territories.",
    },
    {
      icon: Leaf,
      title: "Regenerative Sourcing",
      description:
        "Committed to ethical partnerships that preserve the land for generations.",
    },
  ];

  return (
    <div className="bg-background-light">
      {/* ========== 3D HERO SECTION ========== */}
      <section className="hero-3d-intro">
        <div className="hero-3d-intro-bg">
          <div className="hero-3d-intro-gradient" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="w-12 h-px bg-accent"></span>
              <span className="text-accent text-[10px] font-bold tracking-[0.4em] uppercase">
                The Pinnacle of Global Agriculture
              </span>
            </div>

            <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.1] mb-8">
              Elevating the <br />
              <span className="italic bg-gradient-to-r from-accent via-[#E5C185] to-accent bg-clip-text text-transparent">
                Art of Citrus
              </span>
            </h1>

            <p className="text-slate-300 text-lg md:text-xl font-light mb-12 leading-relaxed max-w-xl">
              Experience our premium collection in stunning 3D. Scroll down to
              explore the world's most exquisite fruits.
            </p>

            <div className="flex flex-wrap gap-6">
              <Link
                to="/products"
                className="bg-accent text-primary px-10 py-4 font-bold text-[10px] tracking-[0.25em] uppercase transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:-translate-y-0.5"
              >
                Explore Collection
              </Link>
              <a
                href="#fruit-showcase"
                className="px-10 py-4 border border-white/20 text-white font-bold text-[10px] tracking-[0.25em] uppercase hover:bg-white hover:text-primary transition-all"
              >
                3D Showcase ↓
              </a>
            </div>
          </motion.div>
        </div>

        <ScrollIndicator />
      </section>

      {/* ========== 3D FRUIT SCROLL SHOWCASE ========== */}
      <section
        id="fruit-showcase"
        ref={scrollContainerRef}
        className="fruit-showcase-section"
      >
        {/* Sticky 3D Canvas */}
        <div className="fruit-showcase-canvas-wrapper">
          {/* Background gradient that shifts with scroll */}
          <div
            className="fruit-showcase-bg"
            style={{
              background: `radial-gradient(ellipse at center, ${activeFruit.data?.color || '#1A4325'
                }15 0%, #0a1f10 60%, #050f08 100%)`,
            }}
          />

          {/* 3D Canvas */}
          <FruitCanvas
            className="fruit-showcase-canvas"
            style={{ position: 'absolute', inset: 0 }}
          >
            <ScrollStage
              scrollProgress={scrollProgress}
              onFruitChange={handleFruitChange}
            />
            <ParticleField scrollProgress={scrollProgress} />
          </FruitCanvas>

          {/* Fruit Info Overlay */}
          <div className="fruit-showcase-info">
            <FruitInfoCard
              fruit={activeFruit.data}
              index={activeFruit.index}
              isActive={true}
            />
          </div>

          {/* Scroll progress indicator */}
          <div className="fruit-showcase-progress-bar">
            <div
              className="fruit-showcase-progress-fill"
              style={{ height: `${scrollProgress * 100}%` }}
            />
          </div>

          {/* Side label */}
          <div className="fruit-showcase-side-label">
            <span>PREMIUM COLLECTION</span>
          </div>
        </div>
      </section>

      {/* ========== STATS SECTION ========== */}
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="text-center lg:border-r border-white/10 px-4 last:border-r-0"
              >
                <p className="text-4xl md:text-6xl font-serif text-accent mb-4">
                  {stat.value}
                </p>
                <p className="text-[9px] font-bold text-white/50 uppercase tracking-[0.3em]">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SERVICES PREVIEW ========== */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <h2 className="text-4xl md:text-6xl font-serif text-primary leading-tight mb-8">
                Uncompromising <br />
                <span className="italic text-secondary">Global Logistics</span>
              </h2>
              <p className="text-slate-600 text-lg font-light mb-12 leading-relaxed">
                Our proprietary cold-chain infrastructure ensures that the
                journey from tree to table maintains the cellular integrity of
                every piece of fruit.
              </p>

              <div className="space-y-8">
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex gap-6"
                  >
                    <service.icon className="text-accent" size={30} />
                    <div>
                      <h4 className="text-lg font-bold mb-1">
                        {service.title}
                      </h4>
                      <p className="text-sm text-slate-500 font-light">
                        {service.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2 relative"
            >
              <div className="aspect-[4/5] bg-primary relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&q=80"
                  alt="Logistics"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/800x600?text=Logistics";
                  }}
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-accent p-12 hidden md:block">
                <p className="text-primary font-serif text-3xl italic">
                  "The Gold Standard in Fruit Trade"
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
