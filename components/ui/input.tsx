"use client";

import React from "react";
import { cn } from "../../lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ 
  className, 
  label, 
  ...props 
}) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium text-white/80">
          {label}
        </label>
      )}
      <input
        className={cn(
          "w-full glass-effect rounded-xl px-4 py-3",
          "text-white placeholder:text-white/40",
          "focus:outline-none focus:ring-2 focus:ring-liquid-blue/50",
          "transition-all duration-300",
          className
        )}
        {...props}
      />
    </div>
  );
};