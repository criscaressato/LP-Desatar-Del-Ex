import { motion } from "motion/react";
import { Zap } from "lucide-react";
import { Button } from "./Button";
import { Typography } from "./Typography";

interface HeroProps {
  onCtaClick: () => void;
}

export const Hero = ({ onCtaClick }: HeroProps) => {
  return (
    <header className="relative pt-24 md:pt-32 pb-12 md:pb-16 px-4 md:px-6 overflow-hidden">
      {/* Luzes de Fundo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[400px] md:h-[600px] bg-brand-red/5 blur-[80px] md:blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-red/10 border border-brand-red/20 text-brand-red text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
            <Zap className="w-3 h-3" />
            Protocolo de 14 Días
          </div>
          
          <Typography variant="h1" className="mb-8">
            Desatar <br className="hidden md:block" /> del Ex
          </Typography>
          
          <p className="text-lg md:text-3xl text-zinc-400 mb-10 max-w-3xl mx-auto leading-tight font-light text-balance">
            No recaes porque ames demasiado. <br className="hidden md:block" />
            <span className="text-white font-medium">Recaes porque pierdes la lucidez cuando el disparador se activa.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
            <Button onClick={() => onCtaClick()} showArrow>
              QUIERO EMPEZAR AHORA
            </Button>
          </div>

          <div className="relative rounded-[24px] md:rounded-[40px] overflow-hidden border border-white/10 max-w-5xl mx-auto bg-zinc-900 shadow-3xl">
            <img 
              src="https://marianatavares.online/wp-content/uploads/2026/03/Imagem-PV-ok.jpg" 
              alt="Desatar do Ex" 
              className="w-full h-auto block"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </header>
  );
};
