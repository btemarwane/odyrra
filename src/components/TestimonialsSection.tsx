import { Star } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const testimonials = [
  {
    name: "Youssef Benali",
    title: "Professionnel & Rapide",
    date: "12 Juin",
    content:
      "Odyrra a construit notre site web en un temps record. Le processus était fluide et le résultat a dépassé nos attentes.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Sarah Amrani",
    title: "Excellente Expérience",
    date: "2 Juillet",
    content:
      "Travailler avec l'agence était une évidence. Notre boutique en ligne est moderne, responsive et attire déjà de nouveaux clients.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Omar Haddad",
    title: "Qualité Exceptionnelle",
    date: "19 Juillet",
    content:
      "L'équipe a livré exactement ce dont nous avions besoin. Le design est élégant et les performances sont impeccables.",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Fatima Zahra",
    title: "Hautement Recommandé",
    date: "3 Août",
    content:
      "L'agence a aidé notre entreprise à briller en ligne. Du branding au développement web, tout a été géré avec soin et professionnalisme.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
];

const TestimonialCard = ({ item }: any) => (
  <div className="w-[340px] shrink-0 mx-3 rounded-2xl bg-background shadow-lg p-6">
    <div className="flex items-center justify-between mb-4">
      <span className="text-sm font-medium">{item.title}</span>
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className="w-4 h-4 fill-yellow-400 text-yellow-400"
          />
        ))}
      </div>
    </div>

    <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
      “{item.content}”
    </p>

    <div className="flex items-center gap-3">
      <img
        src={item.avatar}
        alt={item.name}
        className="w-10 h-10 rounded-full object-cover"
      />
      <div>
        <span className="block text-sm font-medium">{item.name}</span>
        <span className="text-xs text-muted-foreground">{item.date}</span>
      </div>
    </div>
  </div>
);

const TestimonialsSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section className="py-24 bg-secondary/30 overflow-hidden">
      {/* Animations */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .marquee {
          animation: marquee 35s linear infinite;
        }

        .marquee-reverse {
          animation-direction: reverse;
        }

        .marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="container mx-auto">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-primary/10 text-primary text-sm">
            Témoignages
          </span>
          <h2 className="text-4xl font-bold mb-4">
            Ce que nos clients{" "}
            <span className="text-primary">disent de nous</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Des expériences réelles de clients satisfaits.
          </p>
        </div>

        {/* Row 1 */}
        <div className="relative max-w-6xl mx-auto overflow-hidden">
          {/* Left Fade */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-background to-transparent z-10" />

          <div className="marquee flex min-w-[200%] py-6">
            {[...testimonials, ...testimonials].map((item, i) => (
              <TestimonialCard key={i} item={item} />
            ))}
          </div>

          {/* Right Fade */}
          <div className="pointer-events-none absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-background to-transparent z-10" />
        </div>

        {/* Row 2 */}
        <div className="relative max-w-6xl mx-auto overflow-hidden mt-8">
          {/* Left Fade */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-background to-transparent z-10" />

          <div className="marquee marquee-reverse flex min-w-[200%] py-6">
            {[...testimonials, ...testimonials].map((item, i) => (
              <TestimonialCard key={`reverse-${i}`} item={item} />
            ))}
          </div>

          {/* Right Fade */}
          <div className="pointer-events-none absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-background to-transparent z-10" />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
