"use client";

import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";

export const LiquidBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const drawLiquid = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const gradients = [
        { x: 0.3, y: 0.3, color: "rgba(0, 212, 255, 0.15)" },
        { x: 0.7, y: 0.5, color: "rgba(176, 106, 255, 0.15)" },
        { x: 0.5, y: 0.7, color: "rgba(0, 255, 245, 0.15)" },
      ];

      gradients.forEach((g, i) => {
        const x = canvas.width * g.x + Math.sin(time * 0.001 + i) * 100;
        const y = canvas.height * g.y + Math.cos(time * 0.001 + i) * 100;
        const radius = 300 + Math.sin(time * 0.002 + i) * 50;

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, g.color);
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      });

      time++;
      animationFrameId = requestAnimationFrame(drawLiquid);
    };

    drawLiquid();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 opacity-60"
    />
  );
};