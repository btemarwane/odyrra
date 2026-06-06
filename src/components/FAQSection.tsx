import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useInView } from "@/hooks/useInView";
const faqs = [
  {
    question: "En combien de temps peut-on voir des résultats ?",
    answer:
      "Les premiers résultats peuvent apparaître en quelques semaines, selon la stratégie mise en place. Les actions payantes (publicité) sont rapides, tandis que le SEO et le branding offrent des résultats durables sur le moyen et long terme.",
  },
  {
    question: "Travaillez-vous avec tous les types de business ?",
    answer:
      "Oui. Nous accompagnons les startups, PME et marques établies, en adaptant chaque stratégie aux objectifs, au budget et au secteur d’activité.",
  },
  {
    question: "Comment mesurez-vous les performances ?",
    answer:
      "Nous utilisons des indicateurs clairs : trafic, leads, conversions, ventes et ROI. Des rapports simples et transparents permettent de suivre l’évolution des résultats.",
  },
  {
    question: "Proposez-vous des stratégies sur mesure ?",
    answer:
      "Absolument. Chaque projet commence par une analyse approfondie afin de créer une stratégie personnalisée, alignée avec vos objectifs business.",
  },
  {
    question: "Pourquoi choisir votre agence plutôt qu’une autre ?",
    answer:
      "Parce que nous sommes orientés résultats, pas seulement visibilité. Chaque action est pensée pour maximiser l’impact et le retour sur investissement.",
  },
];

const FAQSection = () => {
  const { ref: headerRef, isInView: headerInView } = useInView({ threshold: 0.1 });
  const { ref: accordionRef, isInView: accordionInView } = useInView({ threshold: 0.1 });

  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div 
            ref={headerRef}
            className={`text-center mb-12 ${headerInView ? "" : "opacity-0"}`}
          >
            <span className={`section-badge mb-4 inline-block ${headerInView ? "animate-blur-in" : ""}`}>
              FAQ
            </span>
            <h2 className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 ${headerInView ? "animate-fade-up animation-delay-100" : ""}`}>
              Questions{" "}
              <span className="text-gradient">fréquemment posées</span>
            </h2>
            <p className={`text-muted-foreground text-lg ${headerInView ? "animate-fade-up animation-delay-200" : ""}`}>
              Retrouvez ici les réponses aux questions les plus courantes sur
              nos services.
            </p>
          </div>

          {/* Accordion */}
          <div ref={accordionRef}>
            <Accordion
              type="single"
              collapsible
              className="space-y-4"
            >
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className={`card-elevated px-6 border-0 ${
                    accordionInView ? "animate-fade-up" : "opacity-0"
                  }`}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
