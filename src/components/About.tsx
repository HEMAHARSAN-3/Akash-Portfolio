import profileImage from "@/assets/profile.jpg";

export const About = () => {
  const timeline = [
    {
      year: "2025",
      title: "Freelance UI/UX Designer",
      description: "Working with clients worldwide to build modern web experiences.",
    },
    {
      year: "2025",
      title: "Pumo Technovation",
      description: "Completed a comprehensive certification on User Experience and User Interface principles.",
    },
    {
      year: "2024-2025",
      title: "Sutherland Global Service | Technical Support",
      description: "Handled customer support for Amazon UK via chat and email.",
    },
    {
      year: "2021-2024",
      title: "B.Com.(CA) | Sri Amaraavathi College of Arts and Science",
      description: "Completed my Bachelor of Commerce with Computer Applications degree.",
    },
  ];

  return (
    <section id="about" className="pt-4 md:pt-8 pb-20 md:pb-32 bg-[#121212]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image Column - Left Side */}
            <div className="relative animate-fade-in flex justify-center lg:justify-start">
              <div className="relative w-full max-w-md">
                <img
                  src="/aboutme3.png"
                  alt="Personal photo for About Me section"
                  className="w-full h-auto rounded-full"
                />
              </div>
            </div>

            {/* Content Column - Right Side */}
            <div className="animate-fade-in-up w-full lg:max-w-2xl self-start">
              <h2 className="font-['Playfair Display',serif] text-5xl md:text-6xl font-serif font-bold mb-6">About Me</h2>
              
              <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                Aspiring Graphic & UI/UX Designer passionate about clean, user-focused, and interactive design. 
                Proficient in Figma, Adobe XD, Photoshop, Illustrator, and visual storytelling. Eager to bring fresh 
                ideas, collaborate with creative teams, and deliver impactful digital experiences.
              </p>

              {/* Education & Certifications */}
              <div>
                <h3 className="text-xl md:text-2xl font-serif font-bold mb-4">
                  Education & Certifications journey
                </h3>
                <div className="space-y-1">
                  {timeline.map((item, index) => (
                    <div
                      key={index}
                      className="relative pl-8 border-l-2 border-border pb-2 last:pb-0 animate-fade-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {/* Green dot indicator */}
                      <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-[hsl(100,60,65%)] border-2 border-background" />
                      <div className="mb-2">
                        <span className="text-muted-foreground text-xs">{item.year}</span>
                      </div>
                      <h4 className="text-base font-semibold mb-2 text-foreground">
                        {item.title}
                      </h4>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
