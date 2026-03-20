import { Target, Zap, ShieldCheck, RefreshCcw } from 'lucide-react';
import { Section } from './Section';
import { Typography } from './Typography';

export function Solution() {
  const steps = [
    {
      title: "Corte de Suprimentos",
      description: "Aprenda a técnica do 'Contato Zero' sem recaídas emocionais.",
      icon: <Target className="w-8 h-8" />
    },
    {
      title: "Reprogramação",
      description: "Mude a forma como seu cérebro processa as memórias do ex.",
      icon: <Zap className="w-8 h-8" />
    },
    {
      title: "Blindagem",
      description: "Crie uma barreira emocional contra manipulações e 'saudades' falsas.",
      icon: <ShieldCheck className="w-8 h-8" />
    },
    {
      title: "Retomada",
      description: "O plano prático para você voltar a brilhar sozinho(a).",
      icon: <RefreshCcw className="w-8 h-8" />
    }
  ];

  return (
    <Section className="bg-zinc-950 border-y border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
          <div className="flex-1">
            <Typography variant="h2" className="mb-6 leading-none">
              O MÉTODO <br />
              <span className="text-brand-red text-glow">INFALÍVEL</span>
            </Typography>
            <Typography variant="p" className="text-xl font-medium text-zinc-400">
              Não é mágica, é psicologia aplicada e estratégia de guerra emocional. 
              Você vai desatar os nós que te prendem ao passado em 4 fases claras.
            </Typography>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            {steps.map((s, i) => (
              <div key={i} className="glass p-6 rounded-2xl hover:bg-white/10 transition-all duration-300">
                <div className="mb-4 text-brand-red">{s.icon}</div>
                <Typography variant="h3" className="text-sm mb-2 text-white">{s.title}</Typography>
                <Typography variant="p" className="text-xs font-medium leading-tight text-zinc-500">{s.description}</Typography>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
