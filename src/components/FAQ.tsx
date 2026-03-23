import { Section } from "./Section";
import { Typography } from "./Typography";
import { Accordion } from "./Accordion";

const faqs = [
  { q: "¿El acceso es inmediato?", a: "¡Sí! En cuanto se apruebe el pago, recibirás los datos de acceso en tu correo electrónico en ese mismo momento." },
  { q: "¿Por cuánto tiempo tendré acceso?", a: "El acceso es de por vida. Puedes ver y volver a ver el contenido tantas veces como necesites, para siempre." },
  { q: "¿Funciona para quien terminó hace mucho tiempo?", a: "Sí. El protocolo sirve para interrumpir el ciclo de apego, no importa si la ruptura fue ayer o hace meses." },
  { q: "¿Y si no me gusta?", a: "Tienes 7 días de garantía incondicional. Si no sientes que el método te ayudó, te devolvemos el 100% de tu dinero." }
];

export const FAQ = () => {
  return (
    <Section className="bg-zinc-950">
      <div className="max-w-3xl mx-auto space-y-12">
        <Typography variant="h2" className="text-center">FAQ</Typography>
        <div className="space-y-2">
          {faqs.map((f, i) => (
            <Accordion key={i} title={f.q} content={f.a} />
          ))}
        </div>
      </div>
    </Section>
  );
};
