import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { MapPin, Calendar, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-1.jpg";
import project3 from "@/assets/project-1.jpg";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Meadowbrook Residential",
      location: "North Valley District",
      image: project1,
      status: "Completed",
      type: "Residential",
      plots: 150,
      completion: "2024",
      roi: "25%",
      description:
        "Premium residential plots with modern amenities and excellent connectivity.",
    },
    {
      id: 2,
      title: "Commerce Hub Central",
      location: "Business District",
      image: project2,
      status: "In Progress",
      type: "Commercial",
      plots: 80,
      completion: "2024",
      roi: "30%",
      description:
        "Strategic commercial plots in the heart of the business district.",
    },
    {
      id: 3,
      title: "Green Valley Estates",
      location: "South Hills",
      image: project3,
      status: "Planning",
      type: "Mixed Use",
      plots: 200,
      completion: "2025",
      roi: "28%",
      description:
        "Eco-friendly development with sustainable infrastructure and green spaces.",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800";
      case "In Progress":
        return "bg-blue-100 text-blue-800";
      case "Planning":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our successful plot acquisitions and ongoing developments
            that showcase our expertise in identifying high-value opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden hover:shadow-luxury transition-all duration-300 hover:-translate-y-2 border-border/50"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} - ${project.description}`}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <Badge className={getStatusColor(project.status)}>
                    {project.status}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge
                    variant="secondary"
                    className="bg-primary text-primary-foreground"
                  >
                    {project.type}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-2">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-2 text-gold" />
                    {project.location}
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-gold rounded-full mr-2"></div>
                      <span className="text-muted-foreground">
                        {project.plots} Plots
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-3 w-3 mr-2 text-gold" />
                      <span className="text-muted-foreground">
                        {project.completion}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2 text-green-600" />
                      <span className="font-semibold text-green-600">
                        {project.roi} ROI
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gold hover:text-gold hover:bg-gold/10"
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="bg-gradient-primary hover:bg-primary text-primary-foreground shadow-luxury"
          >
            <Link to="/projects">View All Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
