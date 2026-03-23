import { motion } from "motion/react";
import { AlertCircle, Search, MessageSquare } from "lucide-react";
import { Section } from "./Section";
import { Typography } from "./Typography";

const problems = [
  {
    icon: Search,
    title: "La Adicción al Stalking",
    description: "Prometiste que no ibas a mirar, pero en 5 minutos estás analizando quién le dio like a la foto o a quién siguió ahora."
  },
  {
    icon: MessageSquare,
    title: "La Recaída del 'Hola'",
    description: "Un momento de carencia, un trago o una canción y mandas ese mensaje que te hará sentir como basura mañana."
  },
  {
    icon: AlertCircle,
    title: "El Bucle de la Nostalgia",
    description: "Tu mente solo recuerda las partes buenas, ignorando el motivo real de la ruptura y manteniéndote atada a un fantasma."
  }
];

export const Problem = () => {
  return (
    <Section id="problem" className="bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <Typography variant="span" className="text-brand-red">El Ciclo del Auto-Sabotaje</Typography>
            <Typography variant="h2">¿Por qué <br /> sigues volviendo?</Typography>
            <Typography variant="p">
              La ruptura ocurrió, pero tu mente sigue en un campo de batalla. Sabes que no debes, pero el impulso es más fuerte que tu razón.
            </Typography>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {problems.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-[32px] bg-white/5 border border-white/5 flex gap-6 group hover:border-brand-red/20 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-red/10 flex items-center justify-center shrink-0 group-hover:bg-brand-red group-hover:text-white transition-all">
                  <p.icon className="w-6 h-6 text-brand-red group-hover:text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white uppercase tracking-tight">{p.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed font-light">{p.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};
