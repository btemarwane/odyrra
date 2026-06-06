export default function ServicesTicker() {
  const items = [
    "Stratégie Ciblée",
    "Créativité Digitale",
    "ROI Maximisé",
    "+100 Campagnes",
    "Budget Optimisé",
    "Clients Idéaux",
    "Impact Visuel",
    "Storytelling Puissant",
    "Leads Qualifiés",
  ];

  const loopItems = [...items, ...items];

  return (
    <section className="relative w-full overflow-hidden border-y border-white/10 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 py-4">

      {/* fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-blue-600 to-transparent z-10"></div>
      <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-blue-600 to-transparent z-10"></div>

      {/* ticker */}
      <div className="ticker-track flex w-max items-center whitespace-nowrap">
        {loopItems.map((item, i) => (
          <div key={i} className="flex items-center mx-6">

            <span className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold text-lg md:text-xl tracking-wide hover:bg-white/20 transition">
              {item}
            </span>

            <span className="mx-6 text-2xl text-white font-black">
              ✦
            </span>

          </div>
        ))}
      </div>

    </section>
  );
}