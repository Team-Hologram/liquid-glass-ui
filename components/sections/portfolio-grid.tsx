"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "../../components/ui/glass-card";
import { useScrollAnimation } from "../../hooks/use-scroll-animation";
import { staggerContainer, scaleIn } from "../../lib/animations";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Quantum Dashboard",
    category: "Web App",
    description: "A futuristic analytics dashboard with real-time 3D visualizations.",
    color: "from-liquid-blue to-liquid-cyan",
  },
  {
    title: "Nexus Mobile",
    category: "Mobile App",
    description: "Revolutionary mobile experience with liquid glass navigation.",
    color: "from-liquid-purple to-liquid-pink",
  },
  {
    title: "Holographic Portfolio",
    category: "Website",
    description: "An immersive portfolio website featuring holographic effects.",
    color: "from-liquid-cyan to-liquid-blue",
  },
  {
    title: "AI Interface",
    category: "UI Design",
    description: "Next-generation AI assistant interface with natural interactions.",
    color: "from-liquid-pink to-liquid-purple",
  },
  {
    title: "Metaverse Hub",
    category: "3D Experience",
    description: "Virtual reality platform with stunning glass aesthetics.",
    color: "from-liquid-blue to-liquid-purple",
  },
  {
    title: "Crypto Wallet",
    category: "FinTech",
    description: "Secure and beautiful cryptocurrency wallet application.",
    color: "from-liquid-cyan to-liquid-pink",
  },
];

export const PortfolioGrid: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(ref);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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
            Featured Projects
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Explore our portfolio of cutting-edge projects that showcase the
            power of liquid glass design.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={scaleIn}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <GlassCard className="h-full overflow-hidden group cursor-pointer">
                {/* Project Image Placeholder */}
                <div
                  className={`w-full h-48 rounded-xl mb-6 bg-gradient-to-br ${project.color} relative overflow-hidden`}
                >
                  <motion.div
                    className="absolute inset-0 bg-black/20"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  />
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0,
                      scale: hoveredIndex === index ? 1 : 0.8,
                    }}
                  >
                    <ExternalLink className="text-white" size={32} />
                  </motion.div>
                </div>

                {/* Project Info */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">
                      {project.title}
                    </h3>
                    <span className="text-sm text-liquid-cyan px-3 py-1 rounded-full glass-effect">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-white/70">{project.description}</p>
                </div>

                {/* Animated Bottom Border */}
                <motion.div
                  className={`mt-6 h-1 bg-gradient-to-r ${project.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: hoveredIndex === index ? "100%" : 0 }}
                  transition={{ duration: 0.4 }}
                />
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};