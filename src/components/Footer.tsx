import { Mail, Phone, MapPin, ArrowUp, Linkedin } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id.replace("#", ""));
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background border-t border-border/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="md:text-left">
            <h3 className="font-serif text-2xl font-bold text-white mb-4">
              Akash S
            </h3>
            <p className="text-muted-foreground mb-4">
              UI/UX & Graphic Designer passionate about creating impactful digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:text-left">
            <h4 className="font-serif font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-1 text-[15px]">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-[#C8FBC8] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:text-left">
            <h4 className="font-serif font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:akashsrv55@gmail.com"
                  className="flex items-center gap-2 text-muted-foreground hover:text-[#C8FBC8] transition-colors justify-start"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                  akashsrv55@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919489416939"
                  className="flex items-center gap-2 text-muted-foreground hover:text-[#C8FBC8] transition-colors justify-start"
                >
                  <Phone className="w-4 h-4" />
                  +91 94894 16939
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/akashs06/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app "
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex items-center gap-2 text-muted-foreground hover:text-[#C8FBC8] transition-colors justify-start"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground justify-start">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                Udumalpet, Tamil Nadu, India
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} Akash S. All rights reserved.</p>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-md bg-[#98FB98] hover:bg-[#C8FBC8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C8FBC8]"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5 text-[#121212]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
