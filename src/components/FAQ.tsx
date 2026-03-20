import { Section } from "./Section";
import { Typography } from "./Typography";
import { Accordion } from "./Accordion";

const faqs = [
  { q: "O acesso é imediato?", a: "Sim! Assim que o pagamento for aprovado, você recebe os dados de acesso no seu e-mail na mesma hora." },
  { q: "Por quanto tempo terei acesso?", a: "O acesso é vitalício. Você pode ver e rever o conteúdo quantas vezes precisar, para sempre." },
  { q: "Funciona para quem terminou há muito tempo?", a: "Sim. O protocolo serve para interromper o ciclo de apego, não importa se o término foi ontem ou há meses." },
  { q: "E se eu não gostar?", a: "Você tem 7 dias de garantia incondicional. Se não sentir que o método te ajudou, devolvemos 100% do seu dinheiro." }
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
