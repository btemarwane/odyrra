import { useInView } from "@/hooks/useInView";

// Ensure these image files exist in your public/gallery/ folder!
const clients = [
  { name: "2M", src: "/gallery/22.png" },
  { name: "Auto Hall ", src: "/gallery/toto.jpg" },
  { name: "Chaumet", src: "/gallery/step.png" },
  { name: "Tiffany & Co.", src: "/gallery/tis.png" },
  { name: "Anfaplace", src: "/gallery/si.png" },
  { name: "Alpha 55", src: "/gallery/mb.jpg" },
  { name: "Optimadents", src: "/gallery/optima.jpg" },
  
];

const ReferencesSection = () => {
  const { ref: headerRef, isInView: headerInView } = useInView({ threshold: 0.1 });
  const { ref: gridRef, isInView: gridInView } = useInView({ threshold: 0.1 });

  return (
    // 1. Changed background to white and text to dark
    <section className="py-20 md:py-32 bg-white text-slate-900">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div 
          ref={headerRef}
          className={`mb-16 ${headerInView ? "animate-fade-up" : "opacity-0"}`}
        >
          {/* 2. Changed title text to dark slate */}
          <h2 className="font-display text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            Nos références
          </h2>
          <div className="h-1 w-20 bg-blue-600 rounded-full"></div>
        </div>

        {/* Clients Grid */}
        <div 
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 max-w-full mx-auto"
        >
          {clients.map((client, i) => (
            <div
              key={i}
              className={`
                aspect-[4/3] flex items-center justify-center p-6 
                bg-slate-50 border border-slate-100 rounded-xl
                hover:bg-white hover:border-slate-200 hover:shadow-lg transition-all duration-300
                group cursor-default
                ${gridInView ? "animate-fade-up" : "opacity-0"}
              `}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="text-center w-full h-full flex items-center justify-center">
                
                {/* 3. IMAGES ENABLED 
                    - Removed 'invert' (used for dark mode).
                    - Added 'grayscale' for a clean look that shows color on hover.
                */}
                <img 
                  src={client.src} 
                  alt={client.name} 
                  className="max-w-full max-h-[60%] object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  // Fallback: If image fails to load, it hides the image tag so text can show (optional logic, CSS only here)
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}
                />

                {/* Text Fallback (Hidden if image loads successfully, but useful if files are missing) */}
                <span className="hidden text-sm font-semibold tracking-wide uppercase text-slate-400">
                  {client.name}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ReferencesSection;