"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "../../components/ui/button";
import { GradientOrb } from "../../components/effects/gradient-orb";
import { ArrowRight, Sparkles } from "lucide-react";
import gsap from "gsap";

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-title", {
        opacity: 0,
        y: 100,
        duration: 1,
        ease: "power4.out",
        stagger: 0.2,
      });

      gsap.from(".hero-subtitle", {
        opacity: 0,
        y: 50,
        duration: 1,
        delay: 0.5,
        ease: "power4.out",
      });

      gsap.from(".hero-cta", {
        opacity: 0,
        scale: 0.8,
        duration: 0.8,
        delay: 1,
        ease: "back.out(1.7)",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated Gradient Orbs */}
      <GradientOrb
        className="top-20 -left-32"
        size={600}
        color="from-liquid-blue/40 to-liquid-cyan/40"
      />
      <GradientOrb
        className="top-40 -right-32"
        size={500}
        color="from-liquid-purple/40 to-liquid-pink/40"
      />

      <motion.div
        style={{ y, opacity }}
        className="container mx-auto px-4 text-center relative z-10"
      >
        {/* Badge */}
        <motion.div
          className="inline-flex items-center space-x-2 glass-effect px-4 py-2 rounded-full mb-8"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          
        </motion.div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
          <div className="hero-title text-liquid glow-text">
            Liquid Glass
          </div>
          <div className="hero-title text-white mt-2">
            UI Experience
          </div>
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto">
          Immerse yourself in a world of translucent beauty, where design meets
          fluidity and innovation transcends boundaries.
        </p>

        {/* CTA Buttons */}
        <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" glow className="group">
            Explore Projects
            
          </Button>
          <Button size="lg" variant="secondary">
            Learn More
          </Button>
        </div>

        {/* Floating Glass Cards */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { title: "Glassmorphism", value: "100%" },
            { title: "Smooth Animations", value: "60 FPS" },
            { title: "3D Effects", value: "Real-time" },
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              className="glass-effect rounded-2xl p-6 reflection-effect"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.05 }}
            >
              <div className="text-3xl font-bold text-liquid mb-2">
                {stat.value}
              </div>
              <div className="text-white/70">{stat.title}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};