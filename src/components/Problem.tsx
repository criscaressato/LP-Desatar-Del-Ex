import { motion } from "motion/react";
import { AlertCircle, Search, MessageSquare } from "lucide-react";
import { Section } from "./Section";
import { Typography } from "./Typography";

const problems = [
  {
    icon: Search,
    title: "O Vício do Stalking",
    description: "Você prometeu que não ia olhar, mas em 5 minutos está analisando quem curtiu a foto ou quem ele(a) seguiu agora."
  },
  {
    icon: MessageSquare,
    title: "A Recaída do 'Oi'",
    description: "Um momento de carência, um drink ou uma música e você manda aquela mensagem que vai te fazer se sentir um lixo amanhã."
  },
  {
    icon: AlertCircle,
    title: "O Loop da Saudade",
    description: "Sua mente só lembra das partes boas, ignorando o motivo real do término e te mantendo presa a um fantasma."
  }
];

export const Problem = () => {
  return (
    <Section id="problem" className="bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <Typography variant="span" className="text-brand-red">O Ciclo da Auto-Sabotagem</Typography>
            <Typography variant="h2">Por que você <br /> continua voltando?</Typography>
            <Typography variant="p">
              O término aconteceu, mas sua mente continua em um campo de batalha. Você sabe que não deve, mas o impulso é mais forte que a sua razão.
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
