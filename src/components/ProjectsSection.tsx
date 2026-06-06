import { useInView } from "@/hooks/useInView";
import { ArrowRight } from "lucide-react";
import Faa from "../assets/fa.png";
import sistep from "../assets/sis.jpeg";
import autohall from "../assets/auto.jpg";

const projects = [
  {
    title: "2M",
    tags: ["Rachid chow", "Post de Prod"],
    image: Faa,
  },
  {
    title: "Auto Hall",
    tags: ["WEBSITE", "UX DESIGN"],
    image: autohall,
  },
  {
    title: "SISTEP industrial",
    tags: ["CAMPAGNE DIGITALE", "BRAND CONTENT"],
    image: sistep,
  },
];

const ProjectsSection = () => {
  const { ref: headerRef, isInView: headerInView } = useInView({ threshold: 0.1 });
  const { ref: gridRef, isInView: gridInView } = useInView({ threshold: 0.1 });

  return (
    <section id="works" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div 
          ref={headerRef}
          className={`mb-16 text-center lg:text-left transition-all duration-700 ${headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <p className="text-blue-500 text-sm font-bold uppercase tracking-widest mb-4">
            WORKS
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 uppercase leading-none max-w-4xl">
            WORK AND TALENT BE THE SOLUTION.
          </h2>
        </div>

        {/* Projects Grid */}
        <div 
          ref={gridRef} 
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {projects.map((project, i) => (
            <div
              key={project.title}
              // UPDATE HERE: 
              // 1. I removed 'aspect-[4/3]' from the main class string.
              // 2. I added logic: IF i===2 use 'md:aspect-[2.5/1]' (wide/short), ELSE use 'aspect-[4/3]'.
              className={`relative group overflow-hidden rounded-lg shadow-lg cursor-pointer transition-all duration-700 
              ${gridInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
              ${i === 2 
                ? "md:col-span-2 w-full aspect-video md:aspect-[2.5/1]" 
                : "aspect-[4/3]"
              } 
              `}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 md:p-8 flex flex-col justify-end transition-opacity duration-300">
                <h3 className="text-white text-2xl md:text-3xl font-bold mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {project.title}
                </h3>
                
                <div className="flex flex-wrap gap-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/30 bg-white/10 backdrop-blur-sm text-white text-xs font-semibold px-4 py-1.5 rounded-sm uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Link */}
        <div className="mt-12 flex justify-center lg:justify-end">
          <button className="group inline-flex items-center gap-2 text-gray-900 text-sm font-bold uppercase tracking-widest hover:text-blue-500 transition-colors">
            Découvrir plus
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;