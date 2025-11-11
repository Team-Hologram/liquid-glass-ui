"use client";

import { PageTransition } from "../../components/layout/page-transition";
import { PortfolioGrid } from "../../components/sections/portfolio-grid";
import { GradientOrb } from "../../components/effects/gradient-orb";
import { motion } from "framer-motion";
import { fadeInUp } from "../../lib/animations";
import { Button } from "../../components/ui/button";
import { Filter } from "lucide-react";
import { useState } from "react";

const categories = ["All", "Web App", "Mobile App", "Website", "UI Design", "3D Experience", "FinTech"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <PageTransition>
      <div className="pt-32 pb-20 relative overflow-hidden">
        <GradientOrb
          className="top-20 right-0"
          size={500}
          color="from-liquid-pink/30 to-liquid-purple/30"
        />

        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            className="text-center mb-12"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-liquid glow-text">
              Portfolio
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Explore our collection of innovative projects that push the
              boundaries of design and technology.
            </p>
          </motion.div>

          {/* Filter */}
          <motion.div
            className="flex flex-wrap justify-center gap-3 mb-16"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
          >
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "primary" : "ghost"}
                size="sm"
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </motion.div>

          {/* Portfolio Grid */}
          <PortfolioGrid />
        </div>
      </div>
    </PageTransition>
  );
}