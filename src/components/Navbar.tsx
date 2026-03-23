import { useState, useEffect } from "react";
import { Zap } from "lucide-react";

interface NavbarProps {
  onCtaClick?: () => void;
}

export const Navbar = ({ onCtaClick }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 py-4 ${
        isScrolled ? "bg-zinc-950/80 backdrop-blur-xl border-b border-white/5 py-3" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-red flex items-center justify-center shadow-[0_0_15px_rgba(225,29,72,0.4)]">
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="text-xl font-black uppercase tracking-tighter text-white">Desatar del Ex</span>
        </div>

        <button 
          onClick={() => onCtaClick?.()}
          className="hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all active:scale-95"
        >
          <span>Acceso Inmediato</span>
        </button>
      </div>
    </nav>
  );
};
