"use client";

import { PageTransition } from "../../components/layout/page-transition";
import { ServiceGrid } from "../../components/sections/service-grid";
import { GradientOrb } from "../../components/effects/gradient-orb";
import { GlassCard } from "../../components/ui/glass-card";
import { Button } from "../../components/ui/button";
import { motion } from "framer-motion";
import { fadeInUp } from "../../lib/animations";
import { CheckCircle, ArrowRight } from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description: "We dive deep into understanding your vision, goals, and audience.",
  },
  {
    number: "02",
    title: "Design",
    description: "Our team crafts stunning, user-centric designs with liquid glass aesthetics.",
  },
  {
    number: "03",
    title: "Development",
    description: "We bring designs to life with clean, performant code and smooth animations.",
  },
  {
    number: "04",
    title: "Launch",
    description: "We ensure a flawless launch and provide ongoing support and optimization.",
  },
];

export default function Services() {
  return (
    <PageTransition>
      <div className="pt-32 pb-20 relative overflow-hidden">
        <GradientOrb
          className="top-0 left-0"
          size={600}
          color="from-liquid-cyan/30 to-liquid-blue/30"
        />

        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            className="text-center mb-20"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-liquid glow-text">
              Our Services
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Comprehensive solutions to transform your digital presence with
              cutting-edge design and technology.
            </p>
          </motion.div>

          {/* Services Grid */}
          <ServiceGrid />

          {/* Process */}
          <motion.div
            className="mt-32"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl font-bold text-center mb-16 text-liquid glow-text"
            >
              Our Process
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <GlassCard>
                    <div className="text-6xl font-bold text-liquid mb-4 opacity-50">
                      {step.number}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-white/70">{step.description}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            className="mt-32 text-center"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <GlassCard className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-6">
                Ready to Start Your Project?
              </h2>
              <p className="text-lg text-white/70 mb-8">
                Let's collaborate and create something extraordinary together.
              </p>
              <Button size="lg" glow className="group">
                Get Started
                
              </Button>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}