import { Target, Zap, ShieldCheck, RefreshCcw } from 'lucide-react';
import { Section } from './Section';
import { Typography } from './Typography';

export function Solution() {
  const steps = [
    {
      title: "Corte de Suministros",
      description: "Aprende la técnica del 'Contacto Cero' sin recaídas emocionales.",
      icon: <Target className="w-8 h-8" />
    },
    {
      title: "Reprogramación",
      description: "Cambia la forma en que tu cerebro procesa los recuerdos del ex.",
      icon: <Zap className="w-8 h-8" />
    },
    {
      title: "Blindaje",
      description: "Crea una barrera emocional contra manipulaciones y 'nostalgias' falsas.",
      icon: <ShieldCheck className="w-8 h-8" />
    },
    {
      title: "Recuperación",
      description: "El plan práctico para que vuelvas a brillar solo(a).",
      icon: <RefreshCcw className="w-8 h-8" />
    }
  ];

  return (
    <Section className="bg-zinc-950 border-y border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
          <div className="flex-1">
            <Typography variant="h2" className="mb-6 leading-none">
              EL MÉTODO <br />
              <span className="text-brand-red text-glow">INFALIBLE</span>
            </Typography>
            <Typography variant="p" className="text-xl font-medium text-zinc-400">
              No es magia, es psicología aplicada y estrategia de guerra emocional. 
              Vas a desatar los nudos que te atan al pasado en 4 fases claras.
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
