import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { label: "Services", href: "#pricing" },
    { label: "Projets", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <nav
      className={`
        absolute  top-0 left-0 right-0 z-50 
        transition-all duration-300
        ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm dark:bg-black/90 dark:border-gray-800"
            : "bg-transparent py-4"
        }
      `}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 font-display text-xl font-bold text-gray-900 dark:text-white">
            <img
              src="/lll.png"
              alt="Odyrra Logo"
              className="w-10 h-16 rounded-full object-cover" 
            />
            Odyrra
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  isScrolled ? "text-gray-700 dark:text-gray-200" : "text-gray-800 dark:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex">
            <Button asChild className="rounded-full">
              <a href="#contact">Commencer</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-900 dark:text-white"
            onClick={() => setIsOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isOpen && (
          <div className="fixed inset-0 z-[60] bg-white dark:bg-black flex flex-col animate-in slide-in-from-right-full duration-300">
            
            <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800 h-20">
               <a href="#" className="flex items-center gap-2 font-display text-xl font-bold text-gray-900 dark:text-white">
                <img src="/t.jpg" alt="Logo" className="w-8 h-8 rounded-full" />
                Odyrra
              </a>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <X className="w-6 h-6 text-gray-900 dark:text-white" />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-3xl font-bold text-gray-900 dark:text-white hover:text-blue-600 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="p-8 pb-10 safe-area-bottom">
              <Button className="w-full h-14 text-lg rounded-full font-semibold" asChild>
                <a href="#contact">Commencer</a>
              </Button>
            </div>
            
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;