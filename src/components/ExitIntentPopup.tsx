import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, AlertCircle, ArrowRight } from "lucide-react";

export const ExitIntentPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [hasShown]);

  const handleClose = () => setIsVisible(false);
  const handleReturn = () => setIsVisible(false);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => handleClose()}
            className="absolute inset-0 bg-black/95 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-zinc-900 border-2 border-brand-red rounded-[32px] p-8 md:p-10 shadow-[0_0_50px_rgba(225,29,72,0.3)] overflow-hidden"
          >
            <button 
              onClick={() => handleClose()}
              className="absolute top-4 right-4 text-zinc-600 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-brand-red/10 flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-brand-red" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black uppercase tracking-tighter text-white leading-tight">
                  ¡Espera! <br /> No te rindas ahora.
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed font-light">
                  La recaída es un ciclo. Si te vas ahora sin un método, las probabilidades de que vuelvas a stalkear y sufrir esta noche son del 90%.
                </p>
              </div>

              <div className="w-full space-y-4 pt-2">
                <button
                  onClick={() => handleReturn()}
                  className="w-full bg-brand-red text-white font-bold py-4 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center group"
                >
                  <span>Me daré esta oportunidad</span>
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button
                  onClick={() => handleClose()}
                  className="text-zinc-600 hover:text-zinc-400 text-[10px] font-bold uppercase tracking-widest transition-colors"
                >
                  No, prefiero seguir intentándolo solo
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
