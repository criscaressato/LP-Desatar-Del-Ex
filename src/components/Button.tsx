import React from "react";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
  showArrow?: boolean;
  href?: string;
}

export const Button = ({ 
  children, 
  onClick, 
  variant = "primary", 
  size = "md", 
  fullWidth = false,
  className = "",
  showArrow = false,
  href
}: ButtonProps) => {
  const baseStyles = "inline-flex items-center justify-center font-bold uppercase tracking-widest transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-brand-red text-white hover:bg-rose-700 shadow-[0_0_20px_rgba(225,29,72,0.3)] hover:shadow-[0_0_30px_rgba(225,29,72,0.5)]",
    secondary: "bg-white text-black hover:bg-zinc-200",
    outline: "bg-transparent border-2 border-white/20 text-white hover:bg-white/5 hover:border-white/40",
    ghost: "bg-transparent text-zinc-400 hover:text-white"
  };

  const sizes = {
    sm: "px-4 py-2 text-[10px] rounded-lg",
    md: "px-8 py-4 text-xs rounded-xl",
    lg: "px-10 py-6 text-sm rounded-2xl"
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedStyles}>
        {children}
        {showArrow && <ArrowRight className="ml-2 w-4 h-4" />}
      </a>
    );
  }

  return (
    <button onClick={() => onClick?.()} className={combinedStyles}>
      {children}
      {showArrow && <ArrowRight className="ml-2 w-4 h-4" />}
    </button>
  );
};
