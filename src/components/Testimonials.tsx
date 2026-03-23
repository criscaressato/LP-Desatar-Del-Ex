import { Section } from "./Section";
import { Typography } from "./Typography";
import { VisualTestimonialCard } from "./VisualTestimonialCard";

const testimonials = [
  { content: "El SOS Emocional me salvó de mandar un mensaje de madrugada. Estaba en el punto máximo de la carencia y el protocolo me trajo de vuelta a la realidad.", author: "Juliana M.", role: "Alumna Premium", image: "https://picsum.photos/seed/j1/100/100" },
  { content: "Finalmente entendí que no lo amaba, estaba adicta a la dopamina del stalking. Desatar del Ex me abrió los ojos.", author: "Carla S.", role: "Alumna Premium", image: "https://picsum.photos/seed/j2/100/100" },
  { content: "El Modo Desromantización es lo que leo todos los días al despertar. Me mantiene firme en el contacto cero.", author: "Beatriz R.", role: "Alumna Premium", image: "https://picsum.photos/seed/j3/100/100" }
];

export const Testimonials = () => {
  return (
    <Section className="bg-zinc-900/10">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <Typography variant="h2">Quienes ya <span className="text-brand-red">desataron</span></Typography>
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
