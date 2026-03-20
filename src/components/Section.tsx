import React from "react";

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export const Section = ({ children, id, className = "" }: SectionProps) => {
  return (
    <section id={id} className={`py-16 md:py-24 px-6 ${className}`}>
      {children}
    </section>
  );
};
