import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import heroImage from "@/assets/hero-devices.png";
import Cat from "@/assets/cat.png";
import Cat1 from "@/assets/cat.png";

const avatars = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
];

const HeroSection = () => {
  return (
    <section className="hero-gradient pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Badge with avatars */}
          <div className="badge-pill mb-8 animate-blur-in">
            <div className="flex -space-x-2">
              {avatars.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Client ${i + 1}`}
                  className="w-7 h-7 rounded-full border-2 border-background object-cover"
                />
              ))}
            </div>
            <span className="text-muted-foreground">
            Accélérez votre croissance digitale maintenant.
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 animate-fade-up animation-delay-100">
          Maximisez l'impact commercial de {" "}
            <span className="text-gradient">votre marque.</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 animate-fade-up animation-delay-200">
          Stratégies de marketing digital, gestion des réseaux sociaux et publicité ciblée. Transformez votre audience en clients fidèles avec notre agence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-scale-in animation-delay-300">
            <Button size="lg" className="gap-2 group" asChild>
              <a href="#contact">
              Lancer ma campagne
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#pricing">Nos solutions</a>
            </Button>
          </div>

          {/* Hero Image */}
          <div className="relative w-full max-w-5xl mx-auto animate-fade-up animation-delay-400">
            <div className="animate-float">
              <img
                src={Cat1}
                alt="Création de sites web professionnels au Maroc"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 md:mt-24 max-w-4xl mx-auto">
          {[
            { label: "Stratégie Ciblée", value: "Audience précise" },
            { label: "Créativité", value: "Contenu viral" },
            { label: "+100 Campagnes", value: "Lancées" },
            { label: "ROI Maximisé", value: "Résultats mesurables" },
          ].map((stat, i) => (
            <div
              key={i}
              className="stat-card animate-scale-in"
              style={{ animationDelay: `${500 + i * 100}ms` }}
            >
              <CheckCircle className="w-5 h-5 text-accent mb-2" />
              <span className="text-sm text-muted-foreground">{stat.label}</span>
              <span className="font-display font-semibold text-foreground">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
