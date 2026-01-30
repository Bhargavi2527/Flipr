import ellipse10 from "@/assets/shapes/ellipse-10.svg";
import subtract4 from "@/assets/shapes/subtract-4.svg";
import subtract5 from "@/assets/shapes/subtract-5.svg";

const NotAverageRealtorSection = () => {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Background decorations */}
      <img
        src={ellipse10}
        alt=""
        className="absolute top-10 left-10 w-24 opacity-50 pointer-events-none"
      />

      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="relative z-10">
            {/* Blue dot decoration */}
            <div className="w-4 h-4 bg-primary rounded-full mb-6"></div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Not Your Average Realtor
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We will ensure your listings are engaging and will accurately
              capture the look and feel of your property through beautiful
              immersive photography, interactive floorplans and virtual home
              staging.
            </p>

            {/* Orange dot decoration */}
            <div className="w-3 h-3 bg-accent rounded-full mt-8"></div>
          </div>

          {/* Right Content - Images */}
          <div className="relative">
            <div className="flex items-center gap-4">
              {/* First image with corner decoration */}
              <div className="relative flex-1">
                <img
                  src={subtract4}
                  alt=""
                  className="absolute -bottom-3 -left-3 w-16 h-16 pointer-events-none"
                />
                <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                  <img
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&auto=format&fit=crop&q=80"
                    alt="Real estate professional"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Second image with corner decoration */}
              <div className="relative flex-1 mt-12">
                <img
                  src={subtract5}
                  alt=""
                  className="absolute -top-3 -right-3 w-8 h-8 pointer-events-none"
                />
                <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                  <img
                    src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=400&auto=format&fit=crop&q=80"
                    alt="Real estate team"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Blue dot decorations */}
            <div className="absolute -top-4 right-1/3 w-4 h-4 bg-primary rounded-full opacity-60"></div>
            <div className="absolute -bottom-2 right-1/4 w-2 h-2 bg-accent rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotAverageRealtorSection;
