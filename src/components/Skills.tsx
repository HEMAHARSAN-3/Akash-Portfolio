import {
  Palette,
  Search,
  Figma as FigmaIcon,
  FileText,
  Navigation,
  Layers,
  User,
  Wrench,
  Square,
  Monitor,
  Smartphone,
  Sparkles,
  Eye,
  Code,
  Code2,
  Braces,
  Repeat,
  Brain,
  Heart
} from "lucide-react";

export const Skills = () => {
  const tools = [
    { name: "Adobe Photoshop", icon: Palette },
    { name: "Adobe XD", icon: Search },
    { name: "Figma", icon: FigmaIcon },
    { name: "Adobe Illustrator", icon: Palette },
    { name: "Adobe Indesign", icon: FileText },
    { name: "Miro", icon: Navigation },
    { name: "Framer", icon: Layers }
  ];
  const hardSkills = [
    { name: "User Research", icon: User },
    { name: "Prototyping", icon: Wrench },
    { name: "Wireframing", icon: Square },
    { name: "Web Design", icon: Monitor },
    { name: "Mobile App Design", icon: Smartphone },
    { name: "Branding", icon: Sparkles },
    { name: "Visual Design", icon: Eye },
    { name: "HTML", icon: Code },
    { name: "CSS (Basics)", icon: Code2 },
    { name: "Java Script (Basics)", icon: Braces }
  ];
  const techniques = [
    { name: "Adaptability", icon: Repeat },
    { name: "Creative Thinking", icon: Brain },
    { name: "Empathy", icon: User }
  ];

  return (
    <section id="skills" className="pt-6 md:pt-10 pb-20 md:pb-32 bg-[#121212]">
      <div className="container mx-auto px-4">
        <div className="w-full max-w-6xl mx-auto">
          <div className="text-center mb-10 md:mb-14 animate-fade-in">
            <h2 className="font-['Playfair Display',serif] text-5xl md:text-6xl font-serif font-bold mb-4 text-[hsl(100,60%,90%)] drop-shadow-lg">
              Skills & Expertise
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              My toolbox for creating beautiful and functional digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-8">
            {/* Tools */}
            <div className="flex flex-col items-center">
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3 text-white text-center">Tools</h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {tools.map((tool, i) => (
                  <span
                    key={tool.name}
                    className="flex items-center gap-2 px-5 py-2 rounded-full bg-[#181818] text-[#98FB98] border border-[hsl(101,38%,41%)] font-medium shadow hover:bg-[#C8FBC8]/15 hover:scale-105 transition-all duration-300 text-base select-none cursor-pointer"
                    style={{
                      fontFamily: 'inherit',
                      transitionDelay: `${i * 30}ms`
                    }}
                  >
                    <tool.icon className="w-5 h-5 mr-1 text-[#98FB98] shrink-0" />
                    {tool.name}
                  </span>
                ))}
              </div>
            </div>
            {/* Hard Skills */}
            <div className="flex flex-col items-center">
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3 text-white text-center">Hard Skills</h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {hardSkills.map((skill, i) => (
                  <span
                    key={skill.name}
                    className="flex items-center gap-2 px-5 py-2 rounded-full bg-[#181818] text-[#98FB98] border border-[hsl(101,38%,41%)] font-medium shadow hover:bg-[#C8FBC8]/15 hover:scale-105 transition-all duration-300 text-base select-none cursor-pointer"
                    style={{
                      fontFamily: 'inherit',
                      transitionDelay: `${i * 30}ms`
                    }}
                  >
                    <skill.icon className="w-5 h-5 mr-1 text-[#98FB98] shrink-0" />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
            {/* Techniques */}
            <div className="flex flex-col items-center">
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3 text-white text-center">Techniques</h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {techniques.map((technique, i) => (
                  <span
                    key={technique.name}
                    className="flex items-center gap-2 px-5 py-2 rounded-full bg-[#181818] text-[#98FB98] border border-[hsl(101,38%,41%)] font-medium shadow hover:bg-[#C8FBC8]/15 hover:scale-105 transition-all duration-300 text-base select-none cursor-pointer"
                    style={{
                      fontFamily: 'inherit',
                      transitionDelay: `${i * 30}ms`
                    }}
                  >
                    <technique.icon className="w-5 h-5 mr-1 text-[#98FB98] shrink-0" />
                    {technique.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
