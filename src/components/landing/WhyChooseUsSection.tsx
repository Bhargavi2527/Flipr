import { Home, Palette, TrendingUp } from "lucide-react";
import subtract1 from "@/assets/shapes/subtract-1.svg";

const WhyChooseUsSection = () => {
  const features = [
    {
      icon: Home,
      title: "Potential ROI",
      description:
        "Whether you are buying, or selling a house or property, we'll handle it for you. We'll work to get your contract for what you want.",
    },
    {
      icon: Palette,
      title: "Design",
      description:
        "We change and re-design things that make the place look beautiful. Use the design of your own and submit according to you.",
    },
    {
      icon: TrendingUp,
      title: "Marketing",
      description:
        "Ongoing communication will be timely and easy, with access to digital document storage for easy reference, and streamline your life by easily scheduling.",
    },
  ];

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Blue dot decoration */}
      <div className="absolute top-20 right-20 w-4 h-4 bg-primary rounded-full hidden md:block"></div>

      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose Us?
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 relative group"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-primary/10 rounded-xl mx-auto mb-6 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-primary mb-4">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}

          {/* Arrow decoration on the right */}
          <img
            src={subtract1}
            alt=""
            className="absolute -right-4 top-1/2 -translate-y-1/2 w-6 h-auto pointer-events-none hidden lg:block"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
