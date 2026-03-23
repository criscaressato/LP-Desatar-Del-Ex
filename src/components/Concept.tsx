import { Brain, Shield, Zap } from "lucide-react";
import { Section } from "./Section";
import { Typography } from "./Typography";

export const Concept = () => {
  return (
    <Section className="bg-zinc-900/30">
      <div className="max-w-7xl mx-auto text-center space-y-16">
        <div className="max-w-3xl mx-auto space-y-6">
          <Typography variant="h2">No se trata de olvidar. <br /> Se trata de <span className="text-brand-red">desactivar</span>.</Typography>
          <Typography variant="p">
            Desatar del Ex no es un consejo de amiga. Es un protocolo de intervención cognitiva para los momentos en que pierdes el control.
          </Typography>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Brain, t: "Mapeo", d: "Identifica los disparadores exactos que te hacen recaer." },
            { icon: Shield, t: "Contención", d: "Protocolos inmediatos para cuando el impulso de stalkear aparezca." },
            { icon: Zap, t: "Liberación", d: "Recupera el control de tu narrativa y de tu paz." }
          ].map((item, i) => (
            <div key={i} className="p-10 rounded-[40px] bg-zinc-900 border border-white/5 space-y-6">
              <div className="w-16 h-16 rounded-3xl bg-brand-red/10 flex items-center justify-center mx-auto">
                <item.icon className="w-8 h-8 text-brand-red" />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight text-white">{item.t}</h3>
              <p className="text-zinc-500 font-light leading-relaxed">{item.d}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
