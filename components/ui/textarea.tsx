"use client";

import React from "react";
import { cn } from "../../lib/utils";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const Textarea: React.FC<TextareaProps> = ({ 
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
      <textarea
        className={cn(
          "w-full glass-effect rounded-xl px-4 py-3",
          "text-white placeholder:text-white/40",
          "focus:outline-none focus:ring-2 focus:ring-liquid-blue/50",
          "transition-all duration-300 resize-none",
          className
        )}
        rows={5}
        {...props}
      />
    </div>
  );
};