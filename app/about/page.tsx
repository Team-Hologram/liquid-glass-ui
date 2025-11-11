"use client";

import { PageTransition } from "../../components/layout/page-transition";
import { Timeline } from "../../components/sections/timeline";
import { GlassCard } from "../../components/ui/glass-card";
import { GradientOrb } from "../../components/effects/gradient-orb";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../../lib/animations";
import { Users, Target, Lightbulb, Award } from "lucide-react";

const values = [
  {
    icon: Users,
    title: "Collaboration",
    description: "We believe in the power of teamwork and open communication.",
  },
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for perfection in every pixel and line of code.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We push boundaries and explore new design frontiers.",
  },
  {
    icon: Award,
    title: "Quality",
    description: "We deliver nothing less than exceptional results.",
  },
];

export default function About() {
  return (
    <PageTransition>
      <div className="pt-32 pb-20 relative overflow-hidden">
        <GradientOrb
          className="top-0 right-0"
          size={500}
          color="from-liquid-purple/30 to-liquid-pink/30"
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
              About Us
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              We are a team of passionate designers and developers dedicated to
              crafting the future of digital experiences.
            </p>
          </motion.div>

          {/* Mission Statement */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20"
          >
            <GlassCard className="max-w-4xl mx-auto text-center">
              <motion.h2
                variants={fadeInUp}
                className="text-3xl font-bold text-white mb-6"
              >
                Our Mission
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-white/70">
                To revolutionize digital design through innovative liquid glass
                aesthetics, creating interfaces that are not just functional,
                but truly mesmerizing. We believe that the future of design lies
                in the perfect blend of beauty, performance, and user experience.
              </motion.p>
            </GlassCard>
          </motion.div>

          {/* Core Values */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-20"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl font-bold text-center mb-12 text-liquid glow-text"
            >
              Our Values
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <GlassCard className="text-center h-full">
                    <motion.div
                      className="w-16 h-16 rounded-2xl bg-gradient-to-br from-liquid-blue to-liquid-purple flex items-center justify-center mx-auto mb-6"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <value.icon className="text-white" size={32} />
                    </motion.div>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {value.title}
                    </h3>
                    <p className="text-white/70">{value.description}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Timeline */}
          <Timeline />
        </div>
      </div>
    </PageTransition>
  );
}