"use client";

import React from "react";
import { motion } from "framer-motion";
import { liquidMorph } from "../../lib/animations";

interface GradientOrbProps {
  size?: number;
  color?: string;
  className?: string;
}

export const GradientOrb: React.FC<GradientOrbProps> = ({
  size = 400,
  color = "from-liquid-blue to-liquid-purple",
  className = "",
}) => {
  return (
    <motion.div
      className={`absolute bg-gradient-to-br ${color} blur-3xl opacity-30 ${className}`}
      style={{ width: size, height: size }}
      variants={liquidMorph}
      initial="initial"
      animate="animate"
    />
  );
};