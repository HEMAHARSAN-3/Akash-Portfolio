import { Button } from "@/components/ui/button";

export const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Dark main bg */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "#121212" }}
      />
      {/* Top left green shade */}
      <div
        className="absolute z-10 -top-[150px] -left-[150px] md:-top-[200px] md:-left-[200px] w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full bg-emerald-400/25 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      {/* Content */}
      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-5xl mx-auto text-center animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 leading-tight animate-fade-in-up text-foreground">
            Crafting Digital
            <br />
            Experiences
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto animate-fade-in">
            A passionate UI/UX Designer creating modern and intuitive web applications.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
            <Button
              onClick={scrollToProjects}
              className="w-full max-w-[200px] bg-[#98FB98] hover:bg-[#C8FBC8] text-[hsl(160,30%,15%)] font-semibold shadow-lg transition-all mx-auto sm:mx-0 hover:shadow-[#C8FBC8]/40 hover:scale-105"
            >
              View My Work
            </Button>
            <Button
              variant="outline"
              onClick={scrollToContact}
              className="w-full max-w-[200px] border-[#98FB98] hover:border-[#C8FBC8] hover:bg-[#C8FBC8]/10 text-[#98FB98] hover:text-white mx-auto sm:mx-0 hover:shadow-lg hover:shadow-[#C8FBC8]/40 hover:scale-105"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
