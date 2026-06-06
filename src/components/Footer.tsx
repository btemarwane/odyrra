import { Facebook, Instagram, Linkedin, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#f6f7fb] text-[#1d2671] border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* LEFT */}
          <div>
            <h3 className="text-xl font-bold mb-2">NEWSLETTER</h3>
            <p className="text-sm text-slate-600 mb-4">
              Restez informé(e) de nos dernières actualités.
            </p>

            {/* Newsletter */}
            <div className="flex border rounded-full overflow-hidden mb-4">
              <input
                type="email"
                placeholder="Entrez votre email"
                className="flex-1 px-4 py-2 text-sm outline-none"
              />
              <button className="px-4 text-sm bg-blue-500 text-white hover:bg-blue-600">
                À très vite
              </button>
            </div>

            {/* Social */}
           <div className="flex gap-3 mb-3">
      <a
        href="https://www.facebook.com/odyrra/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-9 h-9 flex items-center justify-center bg-[#1d2671] text-white rounded-full"
      >
        <Facebook size={16} />
      </a>

      <a
        href="https://x.com/odyrra/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-9 h-9 flex items-center justify-center bg-[#1d2671] text-white rounded-full"
      >
        X
      </a>

      <a
        href="https://www.instagram.com/odyrra/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-9 h-9 flex items-center justify-center bg-[#1d2671] text-white rounded-full"
      >
        <Instagram size={16} />
      </a>

      <a
        href="https://www.linkedin.com/odyrra/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-9 h-9 flex items-center justify-center bg-[#1d2671] text-white rounded-full"
      >
        <Linkedin size={16} />
      </a>
    </div>

            <p className="text-sm font-medium">
              contact@odyrra.agency
            </p>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-lg font-bold mb-3">LES SERVICES</h3>
            <ul className="space-y-2 text-sm">
              <li>Branding & identité visuelle</li>
              <li>Marketing digital</li>
              <li>Social media & contenu</li>
              <li>Production créative</li>
              <li>Publicité & stratégie</li>
            </ul>
          </div>

         {/* EXPLORE */}
<div>
  <h3 className="text-lg font-bold mb-3">EXPLORER</h3>

  <ul className="space-y-2 text-sm">
    <li>
      <a href="#" className="hover:text-blue-600">Accueil</a>
    </li>

    <li>
      <a href="#projets" className="hover:text-blue-600">Projets</a>
    </li>

    <li>
      <a href="#services" className="hover:text-blue-600">Services</a>
    </li>

    <li>
      <a href="#contact" className="hover:text-blue-600">Contact</a>
    </li>

    <li>
      <a href="#devis" className="hover:text-blue-600">
        Demander un devis
      </a>
    </li>
  </ul>
</div>

        </div>

        {/* Bottom */}
        <div className="border-t mt-10 pt-4 flex flex-col md:flex-row justify-between text-xs text-slate-600">
          <div>
            Mentions légales | Casablanca, Maroc
          </div>

          <div>
            Copyright 2026 © odyrra — Agence marketing & digital.
          </div>
        </div>

      </div>

     
    </footer>
  );
}