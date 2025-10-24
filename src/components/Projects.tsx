import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export const Projects = () => {
  const projects = [
    {
      title: "Firora",
      description: "A collaboration tool aimed at enhancing team productivity.",
      image: "/firora.jpg",
      link: "https://www.behance.net/gallery/237009229/Fixora-Trusted-Local-Service-Partner-UI-Case-Study",
    },
    {
      title: "Monz Creative School",
      description: "A modern educational platform supporting creative learners.",
      image: "/Monz Creative School.png",
      link: "https://www.behance.net/gallery/229639095/Monz-Creative-School-Blog-Detail-UI-Design",
    },
    {
      title: "Illustrated Branding",
      description: "Digital branding using unique illustrations.",
      image: "/Illustrated Branding.png",
      link: "https://www.behance.net/gallery/231086691/Taste-Type-Illustrated-Branding-Posters",
    },
    {
      title: "Educational Blog",
      description: "A user-friendly blog platform for sharing insightful articles.",
      image: "/Educational Blog.png",
      link: "https://www.behance.net/gallery/229640319/Educational-Blog-Listing-UI-for-Monz-Creative-School",
    },
  ];

  return (
    <section id="projects" className="pt-4 md:pt-8 pb-20 md:pb-32 bg-[#121212]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A selection of my recent work showcasing diverse design challenges and creative solutions
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-border/50 hover:border-[#98FB98]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#98FB98]/10 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-[#C8FBC8] transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {project.description}
                </p>
                <Button
                  className="w-full mt-4 bg-[#98FB98] hover:bg-[#C8FBC8] text-[#121212] font-bold text-base py-2 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 hover:scale-105"
                  asChild
                >
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    View on Behance
                    <ExternalLink className="ml-2 w-5 h-5" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex flex-col items-center mt-12">
          <p className="text-white text-center font-medium md:text-base mb-5">
            To explore additional projects and detailed case studies, visit my Behance profile.
          </p>
          <Button
            className="w-auto mx-auto block mt-4 bg-[#98FB98] hover:bg-[#C8FBC8] text-[#121212] font-bold text-base py-2 px-6 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 hover:scale-105"
            asChild
          >
            <a href="https://www.behance.net/akashsrv/moodboards" target="_blank" rel="noopener noreferrer">
              View More on Behance
              <ExternalLink className="ml-2 w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
