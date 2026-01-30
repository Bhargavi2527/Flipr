import { Button } from "@/components/ui/button";
import ellipse10 from "@/assets/shapes/ellipse-10.svg";

// Mock projects data (would come from backend in real implementation)
const mockProjects = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&auto=format&fit=crop&q=80",
    category: "Consultation",
    name: "Modern Villa",
    location: "Los Angeles, CA",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&auto=format&fit=crop&q=80",
    category: "Design",
    name: "Luxury Apartment",
    location: "New York, NY",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&auto=format&fit=crop&q=80",
    category: "Marketing & Design",
    name: "Beach House",
    location: "Miami, FL",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&auto=format&fit=crop&q=80",
    category: "Consultation & Marketing",
    name: "Urban Loft",
    location: "Chicago, IL",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=400&auto=format&fit=crop&q=80",
    category: "Consultation",
    name: "Suburban Home",
    location: "Austin, TX",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-16 md:py-24 bg-primary relative overflow-hidden">
      {/* Background decorations */}
      <img
        src={ellipse10}
        alt=""
        className="absolute bottom-10 left-10 w-24 opacity-20 pointer-events-none"
      />

      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Our Projects
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto">
            We know what buyers are looking for and suggest projects that will bring
            clients top dollar for the sale of their homes.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {mockProjects.map((project) => (
            <div
              key={project.id}
              className="bg-background rounded-xl overflow-hidden shadow-lg group"
            >
              {/* Project Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Project Info */}
              <div className="p-4">
                <p className="text-accent font-semibold text-sm mb-1">
                  {project.category}
                </p>
                <h3 className="text-foreground font-medium text-sm">
                  {project.name}, {project.location}
                </h3>
                <Button
                  size="sm"
                  className="mt-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-full text-xs px-4 w-full"
                >
                  Read More
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
