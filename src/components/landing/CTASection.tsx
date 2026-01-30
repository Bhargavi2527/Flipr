import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-16 md:py-24 relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="relative bg-primary rounded-3xl overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80"
              alt="Beautiful home"
              className="w-full h-full object-cover opacity-30"
            />
          </div>

          {/* Content */}
          <div className="relative z-10 py-16 md:py-24 px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4 max-w-2xl mx-auto">
              Learn more about our listing process, as well as our additional
              staging and design work.
            </h2>
            <Button
              variant="outline"
              className="bg-background text-foreground hover:bg-background/90 border-0 rounded-full px-8 mt-4"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
