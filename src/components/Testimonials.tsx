import { Section } from "./Section";
import { Typography } from "./Typography";
import { VisualTestimonialCard } from "./VisualTestimonialCard";

const testimonials = [
  { content: "O SOS Emocional me salvou de mandar mensagem de madrugada. Eu estava no auge da carência e o protocolo me trouxe de volta pra realidade.", author: "Juliana M.", role: "Aluna Premium", image: "https://picsum.photos/seed/j1/100/100" },
  { content: "Finalmente entendi que eu não amava ele, eu estava viciada na dopamina do stalking. O Desatar do Ex abriu meus olhos.", author: "Carla S.", role: "Aluna Premium", image: "https://picsum.photos/seed/j2/100/100" },
  { content: "O Modo Desromantização é o que eu leio todo dia quando acordo. Me mantém firme no contato zero.", author: "Beatriz R.", role: "Aluna Premium", image: "https://picsum.photos/seed/j3/100/100" }
];

export const Testimonials = () => {
  return (
    <Section className="bg-zinc-900/10">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <Typography variant="h2">Quem já <span className="text-brand-red">desatou</span></Typography>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <VisualTestimonialCard 
              key={i} 
              content={t.content}
              author={t.author}
              role={t.role}
              image={t.image}
              index={i} 
            />
          ))}
        </div>
      </div>
    </Section>
  );
};
