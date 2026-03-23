import { UserCheck, UserX, Check, X } from "lucide-react";
import { Section } from "./Section";
import { Typography } from "./Typography";

export const ForWhom = () => {
  return (
    <Section className="bg-zinc-950">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <Typography variant="h2">¿Es esto para ti?</Typography>
          <Typography variant="p" className="max-w-2xl mx-auto">
            Desatar del Ex no es para todo el mundo. Es para quien decidió que ya ha sufrido lo suficiente.
          </Typography>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* SIM */}
          <div className="p-10 rounded-[40px] bg-emerald-500/5 border border-emerald-500/10 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-emerald-500" />
              </div>
              <h3 className="text-2xl font-black text-emerald-500 uppercase tracking-tight italic">Es para ti si...</h3>
            </div>
            <div className="space-y-4">
              {[
                "Stalkeas y te arrepientes justo después.",
                "Sientes que tu ex aún tiene control sobre tu humor.",
                "Quieres dejar de recaer y mandar mensajes.",
                "Estás cansada de vivir en función de un fantasma."
              ].map((t, i) => (
                <div key={i} className="flex items-start gap-3 text-zinc-300">
                  <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-1" />
                  <span className="text-lg font-light">{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* NÃO */}
          <div className="p-10 rounded-[40px] bg-brand-red/5 border border-brand-red/10 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-red/20 flex items-center justify-center">
                <UserX className="w-6 h-6 text-brand-red" />
              </div>
              <h3 className="text-2xl font-black text-brand-red uppercase tracking-tight italic">NO es para ti si...</h3>
            </div>
            <div className="space-y-4">
              {[
                "Quieres una fórmula mágica para que él/ella vuelva.",
                "Prefieres seguir sufriendo para llamar la atención.",
                "No estás dispuesta a seguir un protocolo práctico.",
                "Crees que el tiempo solo lo resolverá todo."
              ].map((t, i) => (
                <div key={i} className="flex items-start gap-3 text-zinc-500">
                  <X className="w-5 h-5 text-brand-red shrink-0 mt-1" />
                  <span className="text-lg font-light">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
