import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ellipse1 from "@/assets/shapes/ellipse-1.svg";
import subtract from "@/assets/shapes/subtract.svg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-20 md:pt-24 overflow-hidden"
    >
      {/* Background decorations */}
      <img
        src={ellipse1}
        alt=""
        className="absolute top-0 right-0 w-[600px] opacity-50 pointer-events-none"
      />

      <div className="container mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground mb-6">
              Consultation,
              <br />
              Design,
              <br />
              <span className="text-primary">& Marketing</span>
            </h1>
            <p className="text-muted-foreground text-lg mb-8 max-w-md">
              We help you find the perfect property with our expert consultation,
              innovative design solutions, and strategic marketing approach.
            </p>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8"
            >
              Learn More
            </Button>
          </div>

          {/* Right Content - Hero Image & Form */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-muted to-muted/50 rounded-2xl overflow-hidden aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop&q=80"
                  alt="Real estate consultation"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Corner decoration */}
              <img
                src={subtract}
                alt=""
                className="absolute -top-4 -left-4 w-20 h-20 pointer-events-none"
              />
            </div>

            {/* Consultation Form Card */}
            <div className="absolute -right-4 md:right-0 top-1/2 -translate-y-1/2 bg-background shadow-xl rounded-2xl p-6 w-72 md:w-80 z-10">
              <h3 className="text-primary font-bold text-lg mb-1 text-center">
                Get a Free
              </h3>
              <h4 className="text-primary font-bold text-xl mb-6 text-center">
                Consultation
              </h4>

              <form className="space-y-4">
                <Input
                  placeholder="Full Name"
                  className="bg-muted border-0 rounded-lg"
                />
                <Input
                  type="email"
                  placeholder="Enter Email Address"
                  className="bg-muted border-0 rounded-lg"
                />
                <Input
                  type="tel"
                  placeholder="Mobile Number"
                  className="bg-muted border-0 rounded-lg"
                />
                <Input
                  placeholder="Area, City"
                  className="bg-muted border-0 rounded-lg"
                />
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
                >
                  Get Quick Quote
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
