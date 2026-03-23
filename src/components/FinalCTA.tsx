import { Section } from "./Section";
import { Typography } from "./Typography";
import { Button } from "./Button";

interface FinalCTAProps { onCtaClick: () => void; }

export const FinalCTA = ({ onCtaClick }: FinalCTAProps) => {
  return (
    <Section className="bg-brand-red py-24 md:py-32 text-center text-white">
      <div className="max-w-4xl mx-auto space-y-10">
        <Typography variant="h2" className="text-white">Tu libertad emocional <br /> comienza con un clic.</Typography>
        <Typography variant="p" className="text-white/80">Deja de ser rehén de tu pasado. Recupera el control de tu vida ahora.</Typography>
        <div className="flex justify-center">
          <Button variant="secondary" size="lg" onClick={() => onCtaClick()} className="shadow-2xl">QUIERO MI LIBERTAD AHORA</Button>
        </div>
      </div>
    </Section>
  );
};
