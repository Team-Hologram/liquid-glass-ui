"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "../../components/ui/glass-card";
import { useScrollAnimation } from "../../hooks/use-scroll-animation";
import { staggerContainer, scaleIn } from "../../lib/animations";
import { Palette, Code, Layers, Zap, Globe, Smartphone } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Crafting beautiful, intuitive interfaces with cutting-edge glassmorphism aesthetics.",
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Building performant, scalable web applications with modern frameworks.",
  },
  {
    icon: Layers,
    title: "3D Graphics",
    description: "Creating immersive 3D experiences that push the boundaries of web design.",
  },
  {
    icon: Zap,
    title: "Animation",
    description: "Bringing designs to life with smooth, engaging motion and micro-interactions.",
  },
  {
    icon: Globe,
    title: "Brand Identity",
    description: "Developing unique visual identities that resonate with your audience.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Designing and developing beautiful mobile experiences for iOS and Android.",
  },
];

export const ServiceGrid: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(ref);

  return (
    <section ref={ref} className="py-20">
      <motion.div
        className="container mx-auto px-4"
        variants={staggerContainer}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
      >
        <motion.div variants={scaleIn} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-liquid glow-text">
            Our Services
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            We offer a comprehensive suite of services to bring your digital
            vision to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div key={index} variants={scaleIn}>
              <GlassCard className="h-full group">
                <motion.div
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-liquid-blue to-liquid-purple flex items-center justify-center mb-6"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <service.icon className="text-white" size={32} />
                </motion.div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-white/70">{service.description}</p>

                {/* Hover Effect Line */}
                <div className="mt-6 h-1 w-0 bg-gradient-to-r from-liquid-blue to-liquid-purple group-hover:w-full transition-all duration-500" />
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};