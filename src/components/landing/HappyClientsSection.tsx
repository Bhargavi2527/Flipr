import ellipse10 from "@/assets/shapes/ellipse-10.svg";

// Mock clients data (would come from backend in real implementation)
const mockClients = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    name: "Rowhan Smith",
    designation: "CEO, Foreclosure",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    name: "Shipra Kayak",
    designation: "Brand Designer",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    name: "John Lepore",
    designation: "CEO, Foreclosure",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    name: "Marry Freeman",
    designation: "Marketing Manager at Mixit",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    name: "Lucy",
    designation: "Sales Rep at Alibaba",
  },
];

const HappyClientsSection = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24 relative overflow-hidden">
      {/* Blue dot decoration */}
      <div className="absolute top-16 left-16 w-3 h-3 bg-primary rounded-full"></div>
      <img
        src={ellipse10}
        alt=""
        className="absolute top-20 right-20 w-20 opacity-50 pointer-events-none hidden md:block"
      />

      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Happy Clients
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {mockClients.map((client) => (
            <div
              key={client.id}
              className="text-center p-4"
            >
              {/* Client Image */}
              <div className="w-16 h-16 mx-auto mb-4 rounded-full overflow-hidden border-2 border-primary/20">
                <img
                  src={client.image}
                  alt={client.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Client Description */}
              <p className="text-muted-foreground text-xs leading-relaxed mb-4 line-clamp-5">
                {client.description}
              </p>

              {/* Client Info */}
              <h4 className="text-accent font-semibold text-sm">
                {client.name}
              </h4>
              <p className="text-muted-foreground text-xs">
                {client.designation}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HappyClientsSection;
