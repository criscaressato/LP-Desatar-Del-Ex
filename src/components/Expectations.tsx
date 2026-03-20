import { motion } from "motion/react";
import { Calendar, Target, Heart, Shield } from "lucide-react";
import { Section } from "./Section";
import { Typography } from "./Typography";

const steps = [
  { icon: Target, t: "Dias 1-3", d: "Interrupção do ciclo de stalking e reconhecimento dos gatilhos primários." },
  { icon: Shield, t: "Dias 4-7", d: "Implementação da blindagem digital e contenção de impulsos noturnos." },
  { icon: Heart, t: "Dias 8-11", d: "Desromantização da imagem do ex e retomada da lucidez emocional." },
  { icon: Calendar, t: "Dias 12-14", d: "Consolidação da nova rotina e blindagem contra futuras recaídas." }
];

export const Expectations = () => {
  return (
    <Section className="bg-zinc-900/20">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <Typography variant="h2">O que esperar dos <br /> próximos <span className="text-brand-red">14 dias</span></Typography>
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
