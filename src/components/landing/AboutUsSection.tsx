import { Button } from "@/components/ui/button";
import ellipse8 from "@/assets/shapes/ellipse-8.svg";
import subtract from "@/assets/shapes/subtract.svg";
import subtract4 from "@/assets/shapes/subtract-4.svg";

const AboutUsSection = () => {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Background decorations */}
      <img
        src={ellipse8}
        alt=""
        className="absolute left-0 top-1/2 -translate-y-1/2 w-64 pointer-events-none opacity-50"
      />

      <div className="container mx-auto px-4 md:px-8">
        {/* Images Grid */}
        <div className="relative max-w-4xl mx-auto mb-12">
          <div className="grid grid-cols-3 gap-4">
            {/* First Image */}
            <div className="relative">
              <img
                src={subtract}
                alt=""
                className="absolute -top-3 -left-3 w-16 h-16 pointer-events-none z-10"
              />
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=400&auto=format&fit=crop&q=80"
                  alt="Real estate"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Second Image */}
            <div className="relative -mt-6">
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&auto=format&fit=crop&q=80"
                  alt="Real estate"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Third Image */}
            <div className="relative">
              <img
                src={subtract4}
                alt=""
                className="absolute -top-3 -right-3 w-12 h-12 pointer-events-none z-10"
              />
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=400&auto=format&fit=crop&q=80"
                  alt="Real estate"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            About Us
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mb-6"></div>
          
          <p className="text-muted-foreground leading-relaxed mb-8">
            Fifteen years of experience in real estate, excellent customer service, and a
            commitment to work hard, listen and follow-through. We provide quality service to
            build relationships with clients and, more importantly, maintain those relationships
            by communicating effectively.
          </p>

          <Button
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-8"
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
