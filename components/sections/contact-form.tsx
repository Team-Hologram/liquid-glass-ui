"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "../../components/ui/glass-card";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Button } from "../../components/ui/button";
import { WaveAnimation } from "../../components/effects/wave-animation";
import { fadeInUp } from "../../lib/animations";
import { Send, Mail, MapPin, Phone } from "lucide-react";

const contactInfo = [
  { icon: Mail, label: "Email", value: "hello@liquidglass.com" },
  { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
  { icon: MapPin, label: "Location", value: "San Francisco, CA" },
];

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your form submission logic here
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="py-20 relative">
      <WaveAnimation />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-liquid glow-text">
            Get In Touch
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Let's create something amazing together. Reach out and let's start
            a conversation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => (
              <GlassCard key={index}>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-liquid-blue to-liquid-purple flex items-center justify-center flex-shrink-0">
                    <info.icon className="text-white" size={24} />
                  </div>
                  <div>
                    <div className="text-white/60 text-sm">{info.label}</div>
                    <div className="text-white font-semibold">{info.value}</div>
                  </div>
                </div>
              </GlassCard>
            ))}

            <GlassCard className="mt-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Why Choose Us?
              </h3>
              <ul className="space-y-3 text-white/70">
                <li className="flex items-start">
                  <span className="text-liquid-cyan mr-2">✓</span>
                  Cutting-edge design expertise
                </li>
                <li className="flex items-start">
                  <span className="text-liquid-cyan mr-2">✓</span>
                  Innovative technical solutions
                </li>
                <li className="flex items-start">
                  <span className="text-liquid-cyan mr-2">✓</span>
                  Dedicated support team
                </li>
                <li className="flex items-start">
                  <span className="text-liquid-cyan mr-2">✓</span>
                  Pixel-perfect execution
                </li>
              </ul>
            </GlassCard>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <GlassCard>
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  label="Name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <Input
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <Textarea
                  label="Message"
                  name="message"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />

                <Button type="submit" className="w-full" glow>
                  Send Message
                  <Send className="ml-2" size={18} />
                </Button>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};