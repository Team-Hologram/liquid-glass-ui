"use client";

import { PageTransition } from "../../components/layout/page-transition";
import { ContactForm } from "../../components/sections/contact-form";
import { GradientOrb } from "../../components/effects/gradient-orb";
import { motion } from "framer-motion";
import { fadeInUp } from "../../lib/animations";

export default function Contact() {
  return (
    <PageTransition>
      <div className="pt-32 pb-20 relative overflow-hidden">
        <GradientOrb
          className="top-0 left-1/2 -translate-x-1/2"
          size={600}
          color="from-liquid-blue/30 to-liquid-cyan/30"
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
              Contact Us
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Have a project in mind? We'd love to hear from you. Send us a
              message and we'll respond as soon as possible.
            </p>
          </motion.div>

          {/* Contact Form */}
          <ContactForm />
        </div>
      </div>
    </PageTransition>
  );
}