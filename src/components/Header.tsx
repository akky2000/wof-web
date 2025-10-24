import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ✨ Custom slow scroll function with easing
  const smoothScrollTo = (targetY: number, duration = 1000) => {
    const startY = window.scrollY;
    const distance = targetY - startY;
    let startTime: number | null = null;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = easeInOutCubic(progress);
      window.scrollTo(0, startY + distance * easedProgress);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  // 🔥 Updated scroll handler using custom slow scroll
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80; // adjust for fixed header
      const targetY = element.getBoundingClientRect().top + window.scrollY + yOffset;
      smoothScrollTo(targetY, 1200); // 1.2s slow scroll
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FF6B3D] ">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Brand */}
        <div className="text-2xl md:text-3xl font-bold text-primary-foreground italic">
          woof of india.
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {["about", "team", "services", "blogs", "contact"].map((section, i) => (
            <button
              key={section}
              onClick={() => scrollToSection(section)}
              className="text-primary-foreground hover:text-accent transition-colors font-medium relative group"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-white group-hover:w-full transition-all duration-300"></span>
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-primary-foreground hover:text-accent"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-primary/95 backdrop-blur-lg border-t border-primary-foreground/20 animate-fadeInDown">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {["about", "team", "services", "blogs", "contact"].map((section, i) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="text-primary-foreground hover:text-accent transition-all font-medium text-left py-2 transform hover:translate-x-2 duration-300"
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
