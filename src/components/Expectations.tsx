import { motion } from "motion/react";
import { Calendar, Target, Heart, Shield } from "lucide-react";
import { Section } from "./Section";
import { Typography } from "./Typography";

const steps = [
  { icon: Target, t: "Días 1-3", d: "Interrupción del ciclo de stalking y reconocimiento de los disparadores primarios." },
  { icon: Shield, t: "Días 4-7", d: "Implementación del blindaje digital y contención de impulsos nocturnos." },
  { icon: Heart, t: "Días 8-11", d: "Desromantización de la imagen del ex y recuperación de la lucidez emocional." },
  { icon: Calendar, t: "Días 12-14", d: "Consolidación de la nueva rutina y blindaje contra futuras recaídas." }
];

export const Expectations = () => {
  return (
    <Section className="bg-zinc-900/20">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <Typography variant="h2">Qué esperar de los <br /> próximos <span className="text-brand-red">14 días</span></Typography>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[32px] bg-zinc-900 border border-white/5 relative group hover:border-brand-red/30 transition-all"
            >
              <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-brand-red text-white flex items-center justify-center font-black text-xs italic shadow-lg">
                0{i + 1}
              </div>
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-red/10 flex items-center justify-center">
                  <s.icon className="w-6 h-6 text-brand-red" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-white font-black uppercase tracking-widest text-sm italic">{s.t}</h4>
                  <p className="text-zinc-500 text-sm leading-relaxed font-light">{s.d}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
