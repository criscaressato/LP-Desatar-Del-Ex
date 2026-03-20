import { ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function LegalModal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-2xl glass p-8 md:p-12 relative max-h-[90vh] overflow-y-auto rounded-[40px] border-white/10"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 glass hover:bg-white/10 transition-colors rounded-full"
            >
              <X className="w-6 h-6 text-white" />
            </button>
            <h2 className="text-3xl font-black uppercase mb-8 tracking-tighter text-white text-glow">{title}</h2>
            <div className="font-medium text-sm leading-relaxed text-zinc-400 space-y-4">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
