import { motion } from "motion/react";
import { Gift, Smartphone, Zap, Moon } from "lucide-react";
import { Section } from "./Section";
import { Typography } from "./Typography";

const bonuses = [
  {
    icon: Smartphone,
    title: "App SOS Emocional",
    desc: "Un protocolo de audio y texto para que lo abras en el momento exacto en que sientas el impulso de mandar un mensaje.",
    img: "https://marianatavares.online/wp-content/uploads/2025/02/sos-emocional.png"
  },
  {
    icon: Moon,
    title: "Urgencias de Madrugada",
    desc: "La guía de contención para las horas en que la soledad aprieta y la lucidez desaparece.",
    img: "https://marianatavares.online/wp-content/uploads/2025/02/pronto-socorro.png"
  },
  {
    icon: Zap,
    title: "Modo Desromantización",
    desc: "La biblioteca de 'verdades crudas' para que leas cuando tu mente intente convencerte de que él/ella era perfecto/a.",
    img: "https://marianatavares.online/wp-content/uploads/2026/03/Modo-Desromantizacao-ok.jpg"
  }
];

export const Bonuses = () => {
  return (
    <Section className="bg-zinc-950">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
            <Gift className="w-3 h-3" />
            Bonos Exclusivos (Solo en el Plan Premium)
          </div>
          <Typography variant="h2">Tu arsenal <br /> <span className="text-brand-red">anti-recaída</span></Typography>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {bonuses.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-zinc-900/50 border border-white/5 rounded-[40px] overflow-hidden group hover:border-brand-red/20 transition-all flex flex-col"
            >
              <div className="aspect-video overflow-hidden bg-zinc-800">
                <img 
                  src={b.img} 
                  alt={b.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 space-y-4 flex-grow">
                <div className="flex items-center gap-3">
                  <b.icon className="w-5 h-5 text-brand-red" />
                  <h4 className="text-white font-black uppercase tracking-tight text-lg italic">{b.title}</h4>
                </div>
                <p className="text-zinc-500 text-sm leading-relaxed font-light">{b.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
