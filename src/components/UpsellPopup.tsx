import { motion, AnimatePresence } from "motion/react";
import { AlertTriangle, X } from "lucide-react";

interface UpsellPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade?: () => void;
}

export const UpsellPopup = ({ isOpen, onClose, onUpgrade }: UpsellPopupProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onClose()}
            className="absolute inset-0 bg-black/95 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative w-full max-w-[380px] bg-[#050505] border-[3px] border-[#00FF00] rounded-[24px] p-6 shadow-[0_0_40px_rgba(0,255,0,0.2)] overflow-hidden"
          >
            <button 
              onClick={() => onClose()}
              className="absolute top-3 right-3 text-zinc-600 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col items-center text-center space-y-4">
              <div className="relative">
                <div className="absolute inset-0 bg-[#00FF00]/20 blur-xl rounded-full" />
                <AlertTriangle className="w-16 h-16 text-[#00FF00] relative z-10" strokeWidth={1.5} />
              </div>

              <div className="space-y-1">
                <h3 className="text-3xl font-black text-white uppercase tracking-tighter italic">
                  É sério?
                </h3>
                <p className="text-zinc-100 text-sm font-bold leading-tight max-w-[280px] mx-auto">
                  Por apenas R$30 a mais, você leva o Plano Premium com o arsenal indispensável que te segura na recaída.
                </p>
              </div>

              <div className="space-y-3 w-full">
                <p className="text-[#00FF00] text-[11px] font-bold uppercase tracking-wider">
                  App SOS Emocional, Pronto-Socorro da Madrugada e Modo Desromantização.
                </p>
                <p className="text-zinc-500 text-[10px] font-medium uppercase tracking-widest italic">
                  esse plano completo não é vendido separadamente em nenhum outro lugar
                </p>
              </div>

              <div className="w-full space-y-3 pt-1">
                <button
                  onClick={() => onUpgrade?.()}
                  className="w-full bg-[#00FF00] hover:bg-[#00DD00] text-black font-black py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(0,255,0,0.4)] hover:scale-[1.02] active:scale-[0.98] text-sm uppercase tracking-tighter flex items-center justify-center"
                >
                  Quero o Plano Premium Agora
                </button>
                <a
                  href="https://mariana-portiolli.mycartpanda.com/checkout/208432350"
                  className="text-zinc-600 hover:text-zinc-400 text-[9px] font-bold uppercase tracking-[0.2em] transition-colors"
                >
                  quero seguir só com o essencial, sem os bônus
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
