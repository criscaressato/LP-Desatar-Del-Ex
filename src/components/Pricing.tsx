import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, ArrowRight, ShieldCheck } from "lucide-react";
import { Section } from "./Section";
import { Button } from "./Button";
import { UpsellPopup } from "./UpsellPopup";

export const Pricing = () => {
  const [isUpsellOpen, setIsUpsellOpen] = useState(false);
  const [vagas, setVagas] = useState(7);

  useEffect(() => {
    if (vagas <= 2) return;
    const timeout = setTimeout(() => {
      setVagas(prev => prev - 1);
    }, 25000);
    return () => clearTimeout(timeout);
  }, [vagas]);

  const handleEssencialClick = () => setIsUpsellOpen(true);

  const handleUpgrade = () => {
    setIsUpsellOpen(false);
    const premiumCard = document.getElementById('premium-card');
    premiumCard?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Section id="pricing" className="bg-zinc-950 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Elige tu acceso a <span className="text-brand-red">Desatar del Ex</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto items-start">
          {/* ESSENCIAL */}
          <div className="bg-zinc-900/30 border border-white/5 p-8 md:p-10 rounded-[32px] flex flex-col justify-between hover:border-zinc-700 transition-all">
            <div className="space-y-8">
              <div>
                <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.2em]">Plan Esencial</span>
                <div className="flex items-baseline gap-1 mt-4">
                  <span className="text-zinc-500 text-lg font-medium">R$</span>
                  <span className="text-5xl font-bold text-white">17</span>
                </div>
              </div>
              <div className="space-y-4">
                {["Protocolo Base de Desconexión", "Checklist Anti-Disparadores", "Guía Práctica"].map((f, i) => (
                  <div key={i} className="flex items-start gap-3 text-zinc-300">
                    <Check className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                    <span className="text-sm font-light">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <Button variant="secondary" fullWidth onClick={() => handleEssencialClick()} className="mt-10 py-3 text-xs font-bold uppercase tracking-widest opacity-80">
              QUIERO EL ESENCIAL
            </Button>
          </div>

          {/* PREMIUM */}
          <div id="premium-card" className="bg-zinc-900 border-2 border-brand-red p-8 md:p-10 rounded-[40px] flex flex-col justify-between relative shadow-[0_0_50px_rgba(225,29,72,0.15)]">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-red text-white px-8 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] shadow-xl whitespace-nowrap">RECOMENDADO</div>
            <div className="space-y-8">
              <div>
                <span className="text-brand-red text-[10px] font-bold uppercase tracking-[0.2em]">Plan Premium</span>
                <div className="flex items-baseline gap-1 mt-4">
                  <span className="text-zinc-500 text-lg font-medium">R$</span>
                  <span className="text-5xl font-bold text-white">47</span>
                </div>
              </div>
              <div className="space-y-6">
                <div className="pb-4 border-b border-white/5">
                  <p className="text-brand-red text-[10px] font-bold uppercase tracking-widest mb-4">Todo lo del Esencial, más:</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-zinc-200"><ShieldCheck className="w-4 h-4 text-brand-red" /><span className="text-sm font-medium">Mapa de Disparadores Completo</span></div>
                    <div className="flex items-center gap-3 text-zinc-200"><ShieldCheck className="w-4 h-4 text-brand-red" /><span className="text-sm font-medium">Desafío de Reconstrucción</span></div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10"><h4 className="text-white font-bold text-xs uppercase tracking-widest mb-2">BONO — Arsenal Anti-Recaída</h4><p className="text-zinc-400 text-[11px] leading-relaxed font-light">App SOS, Urgencias de Madrugada y Modo Desromantización.</p></div>
                </div>
              </div>
            </div>
            <Button variant="primary" fullWidth href="https://mariana-portiolli.mycartpanda.com/checkout/208598412:1" className="mt-10 py-6 text-base font-bold uppercase tracking-widest group">
              <span>QUIERO EL PREMIUM COMPLETO</span>
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <AnimatePresence mode="wait">
              <motion.div key={vagas} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 flex items-center justify-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                <p className="text-white text-[11px] font-black uppercase tracking-[0.2em]">Solo quedan {vagas} cupos</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <UpsellPopup isOpen={isUpsellOpen} onClose={() => setIsUpsellOpen(false)} onUpgrade={() => handleUpgrade()} />
    </Section>
  );
};
