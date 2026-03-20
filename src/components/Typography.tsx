import React from "react";

interface TypographyProps {
  children: React.ReactNode;
  variant?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
}

export const Typography = ({ children, variant = "p", className = "" }: TypographyProps) => {
  const styles = {
    h1: "text-6xl md:text-9xl font-black uppercase tracking-tighter leading-[0.85] text-white",
    h2: "text-4xl md:text-6xl font-black uppercase tracking-tight leading-tight text-white",
    h3: "text-2xl md:text-3xl font-bold uppercase tracking-tight text-white",
    p: "text-lg md:text-xl text-zinc-400 font-light leading-relaxed",
    span: "text-sm font-bold uppercase tracking-widest"
  };

  const Component = variant;
  return <Component className={`${styles[variant]} ${className}`}>{children}</Component>;
};
