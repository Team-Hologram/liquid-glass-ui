"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "../../components/ui/glass-card";
import { useScrollAnimation } from "../../hooks/use-scroll-animation";
import { staggerContainer, fadeInUp } from "../../lib/animations";

const timelineData = [
  {
    year: "2024",
    title: "Founded",
    description: "Started with a vision to revolutionize digital experiences through liquid glass aesthetics.",
  },
  {
    year: "2024",
    title: "First Project",
    description: "Launched our flagship product with cutting-edge glassmorphism design.",
  },
  {
    year: "2024",
    title: "Team Expansion",
    description: "Grew to a team of passionate designers and developers.",
  },
  {
    year: "2025",
    title: "Global Recognition",
    description: "Received international awards for innovation in UI/UX design.",
  },
];

export const Timeline: React.FC = () => {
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
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-liquid glow-text"
          variants={fadeInUp}
        >
          Our Journey
        </motion.h2>

        <div className="max-w-4xl mx-auto">
          {timelineData.map((item, index) => (
            <motion.div
              key={index}
              className="relative pl-8 pb-12 last:pb-0"
              variants={fadeInUp}
            >
              {/* Timeline Line */}
              {index !== timelineData.length - 1 && (
                <div className="absolute left-0 top-8 bottom-0 w-px bg-gradient-to-b from-liquid-blue to-liquid-purple" />
              )}

              {/* Timeline Dot */}
              <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-gradient-to-r from-liquid-blue to-liquid-purple animate-glow" />

              <GlassCard className="ml-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white mb-2 md:mb-0">
                    {item.title}
                  </h3>
                  <span className="text-liquid-cyan text-lg font-semibold">
                    {item.year}
                  </span>
                </div>
                <p className="text-white/70">{item.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};