import React, { useMemo, useState } from "react";
import {
  Globe,
  Palette,
  TrendingUp,
  Smartphone,
  Search,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";

type ServiceItem = {
  title: string;
  description: string;
  icon: React.ElementType;
  image: string;
};

const services: ServiceItem[] = [
  {
    title: "Website Development",
    description:
      "Custom websites built with modern technologies, optimized for speed and conversions.",
    icon: Globe,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Brand Design",
    description:
      "Complete branding packages including logo, color palette, and visual identity.",
    icon: Palette,
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Digital Marketing",
    description:
      "Data-driven marketing strategies to grow your audience and increase revenue.",
    icon: TrendingUp,
    image:
      "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Mobile Apps",
    description:
      "Native and cross-platform mobile applications for iOS and Android.",
    icon: Smartphone,
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "SEO Optimization",
    description:
      "Improve your search rankings and drive organic traffic to your website.",
    icon: Search,
    image:
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Social Media",
    description:
      "Strategic social media management to build your brand presence online.",
    icon: MessageSquare,
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function PricingSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = useMemo(() => services[activeIndex], [activeIndex]);

  return (
    <section id="services" className="relative bg-white py-20 text-slate-900 md:py-28">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 opacity-[0.05]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(37,99,235,0.5) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />
        </div>

        <div className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-blue-100 blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-cyan-100 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-sky-100 blur-3xl animate-pulse" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="animate-[fadeInUp_0.8s_ease-out]">
            <div className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              <span className="inline-block h-3 w-3 rounded-full border border-blue-500 bg-blue-500/10" />
              Our Expertise
            </div>

            <h2 className="max-w-2xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Our Digital Services
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
              We create modern digital experiences designed to elevate your brand,
              drive results, and make your business stand out.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex w-fit items-center justify-center rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-blue-500/20 transition-all duration-500 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-500/30"
          >
            Discover Our Services
          </a>
        </div>

        {/* Main content */}
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left sticky preview */}
          <div className="relative self-start lg:sticky lg:top-24">
            <div className="absolute -left-8 bottom-8 h-40 w-40 rounded-full bg-blue-100 blur-2xl" />

            <div className="absolute left-[68%] top-[10%] z-20 flex h-10 w-10 items-center justify-center rounded-full border border-blue-500 bg-white shadow-[0_0_30px_rgba(59,130,246,0.25)] animate-bounce">
              <div className="h-3 w-3 rounded-full bg-blue-500" />
            </div>

            <div className="group relative overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(37,99,235,0.15)]">
              <img
                key={activeService.image}
                src={activeService.image}
                alt={activeService.title}
                className="h-[320px] w-full object-cover transition-all duration-700 ease-out md:h-[430px] group-hover:scale-105 animate-[fadeIn_0.6s_ease-out]"
              />

              <div className="absolute inset-0 bg-gradient-to-tr from-white/70 via-white/20 to-blue-500/10" />

              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(37,99,235,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.04)_1px,transparent_1px)] bg-[size:28px_28px] opacity-40" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="mb-3 inline-flex rounded-full border border-blue-200 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 backdrop-blur-sm transition-all duration-500">
                  {activeService.title}
                </div>

                <p className="max-w-lg text-sm leading-6 text-slate-700 md:text-base">
                  {activeService.description}
                </p>
              </div>
            </div>
          </div>

          {/* Right services list */}
          <div className="space-y-2">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isActive = activeIndex === index;

              return (
                <div
                  key={service.title}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={`group relative cursor-pointer rounded-2xl border px-5 py-6 transition-all duration-500 ease-out hover:-translate-y-1 ${
                    isActive
                      ? "border-blue-200 bg-blue-50/70 shadow-lg shadow-blue-100/60"
                      : "border-transparent bg-transparent hover:border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                        isActive
                          ? "scale-110 border-blue-500 bg-blue-600 text-white shadow-[0_12px_30px_rgba(59,130,246,0.25)]"
                          : "border-slate-200 bg-white text-slate-500 group-hover:scale-105 group-hover:border-blue-300 group-hover:text-blue-600"
                      }`}
                    >
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3
                        className={`text-2xl font-extrabold leading-tight transition-all duration-300 md:text-3xl ${
                          isActive
                            ? "text-slate-900"
                            : "text-slate-800 group-hover:text-blue-700"
                        }`}
                      >
                        {service.title}
                      </h3>

                      <p
                        className={`mt-3 max-w-2xl text-sm leading-7 transition-all duration-300 md:text-base ${
                          isActive
                            ? "text-slate-600"
                            : "text-slate-500 group-hover:text-slate-600"
                        }`}
                      >
                        {service.description}
                      </p>
                    </div>

                    <div
                      className={`ml-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                        isActive
                          ? "rotate-0 border-blue-500 bg-white text-blue-600 shadow-[0_10px_30px_rgba(59,130,246,0.18)]"
                          : "border-slate-200 bg-white text-slate-500 group-hover:rotate-45 group-hover:border-blue-300 group-hover:text-blue-600"
                      }`}
                    >
                      <ArrowUpRight size={26} />
                    </div>
                  </div>

                  <div
                    className={`mt-5 h-[2px] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 ${
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(1.04);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}