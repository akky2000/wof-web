import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FF6B3D]  ">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-2xl md:text-3xl font-bold text-primary-foreground italic">
          woof of india.
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection("about")}
            className="text-primary-foreground hover:text-accent transition-colors font-medium"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("team")}
            className="text-primary-foreground hover:text-accent transition-colors font-medium"
          >
            Team
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="text-primary-foreground hover:text-accent transition-colors font-medium"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("blogs")}
            className="text-primary-foreground hover:text-accent transition-colors font-medium"
          >
            Blogs
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-primary-foreground hover:text-accent transition-colors font-medium"
          >
            Contact
          </button>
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
        <div className="md:hidden bg-primary/95 backdrop-blur-lg border-t border-primary-foreground/20">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection("about")}
              className="text-primary-foreground hover:text-accent transition-colors font-medium text-left py-2"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("team")}
              className="text-primary-foreground hover:text-accent transition-colors font-medium text-left py-2"
            >
              Team
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-primary-foreground hover:text-accent transition-colors font-medium text-left py-2"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("blogs")}
              className="text-primary-foreground hover:text-accent transition-colors font-medium text-left py-2"
            >
              Blogs
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-primary-foreground hover:text-accent transition-colors font-medium text-left py-2"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
