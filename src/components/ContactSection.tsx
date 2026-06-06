import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Send, Clock, Mail, Phone } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { z } from "zod";
import emailjs from "@emailjs/browser";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Le nom est requis").max(100, "Le nom est trop long"),
  email: z.string().trim().email("Email invalide").max(255, "Email trop long"),
  message: z.string().trim().min(1, "Le message est requis").max(1000, "Le message est trop long"),
});

const ContactSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      await emailjs.send(
        "service_4hot0jt",    // Replace with your EmailJS Service ID
        "template_ee6xj59",   // Replace with your EmailJS Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "th-fVWom0PhKgHlpy"     // Replace with your EmailJS Public Key
      );

      toast({
        title: "Message envoyé !",
        description: "Nous vous répondrons dans les 24 heures.",
      });

      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      toast({
        title: "Erreur",
        description: "Impossible d'envoyer le message. Réessayez plus tard.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
          {/* Left - Info */}
          <div ref={ref}>
            <span className={`section-badge mb-4 inline-block ${isInView ? "animate-blur-in" : "opacity-0"}`}>
              Contact
            </span>
            <h2 className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 ${isInView ? "animate-fade-up animation-delay-100" : "opacity-0"}`}>
              Parlons de votre <span className="text-gradient">projet</span>
            </h2>
            <p className={`text-muted-foreground text-lg mb-8 ${isInView ? "animate-fade-up animation-delay-200" : "opacity-0"}`}>
              Prêt à transformer votre vision en réalité ? Contactez-nous pour discuter de votre projet.
            </p>

            <div className="space-y-6">
              {[
                { icon: Clock, label: "Temps de réponse", value: "Sous 24 heures" },
                { icon: Mail, label: "Email", value: "contact@odyrra.agency" },
                { icon: Phone, label: "Téléphone", value: "+212 7 69 74 74 84" },
              ].map((item, i) => (
                <div key={item.label} className={`flex items-center gap-4 ${isInView ? "animate-slide-in-left" : "opacity-0"}`} style={{ animationDelay: `${300 + i * 100}ms` }}>
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <span className="block text-sm text-muted-foreground">{item.label}</span>
                    <span className="font-medium text-foreground">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div className={`card-elevated p-6 lg:p-8 ${isInView ? "animate-slide-in-right animation-delay-200" : "opacity-0"}`}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Nom complet *
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Votre nom"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={errors.name ? "border-destructive" : ""}
                />
                {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email *
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={errors.email ? "border-destructive" : ""}
                />
                {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message *
                </label>
                <Textarea
                  id="message"
                  placeholder="Décrivez votre projet..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={errors.message ? "border-destructive" : ""}
                />
                {errors.message && <p className="text-sm text-destructive mt-1">{errors.message}</p>}
              </div>

              <Button type="submit" size="lg" className="w-full gap-2" disabled={isSubmitting}>
                {isSubmitting ? "Envoi en cours..." : <>
                  Envoyer le message
                  <Send className="w-4 h-4" />
                </>}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Nous vous répondrons dans les 24 heures
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
