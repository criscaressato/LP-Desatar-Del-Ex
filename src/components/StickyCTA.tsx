import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "./Button";

interface StickyCTAProps {
  show: boolean;
  onClick: () => void;
}

export const StickyCTA = ({ show, onClick }: StickyCTAProps) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-6 right-6 z-50 md:hidden"
        >
          <Button
            variant="primary"
            fullWidth
            onClick={onClick}
            className="shadow-[0_20px_40px_rgba(225,29,72,0.3)] py-5 text-sm font-black uppercase tracking-widest"
          >
            <span>QUIERO EL PREMIUM AHORA</span>
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
