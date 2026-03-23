import { motion } from "motion/react";
import { Unlock as UnlockIcon, CheckCircle2 } from "lucide-react";
import { Section } from "./Section";
import { Typography } from "./Typography";

const modules = [
  "Protocolo Anti-Recaída (Qué hacer en el punto máximo del impulso)",
  "Mapeo de Disparadores Invisibles",
  "La Guía del Contacto Cero Psicológico",
  "Desconstrucción de la Imagen Romantizada",
  "Blindaje Digital (Stalking y Redes Sociales)",
  "Reconstrucción de la Identidad Post-Ruptura"
];

export const Unlock = () => {
  return (
    <Section className="bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="bg-zinc-900/50 border border-white/5 rounded-[48px] p-8 md:p-16 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/10 blur-[100px] rounded-full -z-10" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="w-12 h-12 rounded-2xl bg-brand-red/20 flex items-center justify-center">
                <UnlockIcon className="w-6 h-6 text-brand-red" />
              </div>
              <Typography variant="h2">Lo que vas a <br /> <span className="text-brand-red">desbloquear</span></Typography>
              <Typography variant="p">
                Un paso a paso práctico, sin rodeos, para que lo apliques en los momentos en que la nostalgia aprieta y la lucidez desaparece.
              </Typography>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {modules.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all"
                >
                  <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0" />
                  <span className="text-zinc-300 font-medium text-sm md:text-base">{m}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
