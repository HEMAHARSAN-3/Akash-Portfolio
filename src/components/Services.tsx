import { Palette, Layers, Code, Sparkles } from "lucide-react";

export const Services = () => {
  const services = [
    {
      icon: Palette,
      title: "Graphic Design",
      description:
        "Creating visually stunning assets, from logos to marketing materials, that tell your brand's story.",
    },
    {
      icon: Layers,
      title: "UI & UX Design",
      description:
        "Designing intuitive and engaging interfaces for web and mobile app users that they love to interact with.",
    },
    {
      icon: Code,
      title: "Web Design",
      description:
        "Building beautiful, responsive, and high-performing websites that drive growth and conversions.",
    },
    {
      icon: Sparkles,
      title: "Branding",
      description:
        "Developing strong, consistent brand identities that resonate with your target audience and build loyalty.",
    },
  ];

  return (
    <section id="services" className="bg-[#121212] pt-12 pb-24">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-['Playfair Display',serif] text-5xl md:text-6xl font-serif font-bold text-white mb-4">
              What I Do
            </h2>
            <p className="text-xl text-gray-300">
              I offer a range of design services to help your business stand out.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group flex items-start bg-[#181818] border border-[#222] rounded-2xl px-4 py-5 md:py-6 md:px-6 shadow-[0_2px_24px_rgba(0,0,0,0.13)] max-w-md w-full mx-auto transition-all duration-300 hover:scale-105 hover:border-[#C8FBC8]/50"
                >
                  <span className="flex items-center justify-center bg-black rounded-full w-12 h-12 mr-4 shadow-lg shadow-black/30 group-hover:bg-[#C8FBC8]/10 transition-colors">
                    <Icon className="w-6 h-6 text-lime-400 group-hover:text-[#C8FBC8] transition-colors" />
                  </span>
                  <div className="flex-1">
                    <div className="text-white font-bold text-2xl font-sans mb-1 group-hover:text-[#C8FBC8] transition-colors">
                      {service.title}
                    </div>
                    <p className="text-gray-300 text-base leading-normal">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
