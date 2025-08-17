import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Calendar,
  TrendingUp,
  Users,
  DollarSign,
  Building,
} from "lucide-react";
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
      totalPlots: 150,
      soldPlots: 150,
      completion: "December 2023",
      roi: "25%",
      investmentValue: "$15M",
      description:
        "Premium residential plots with modern amenities and excellent connectivity to major business districts.",
      features: [
        "Gated community with 24/7 security",
        "Underground utilities and fiber optic cables",
        "Parks and recreational facilities",
        "Direct highway access",
        "Shopping complex within 1km",
      ],
      highlights: {
        appreciation: "40% in 2 years",
        avgPlotSize: "5,000 sq ft",
        priceRange: "$80K - $120K",
      },
    },
    {
      id: 2,
      title: "Commerce Hub Central",
      location: "Business District",
      image: project2,
      status: "In Progress",
      type: "Commercial",
      totalPlots: 80,
      soldPlots: 65,
      completion: "June 2024",
      roi: "30%",
      investmentValue: "$25M",
      description:
        "Strategic commercial plots in the heart of the business district with high footfall and excellent visibility.",
      features: [
        "Prime commercial location",
        "Metro station within walking distance",
        "High-rise development approved",
        "IT corridor proximity",
        "Banking and financial services nearby",
      ],
      highlights: {
        appreciation: "35% projected",
        avgPlotSize: "3,000 sq ft",
        priceRange: "$200K - $400K",
      },
    },
    {
      id: 3,
      title: "Green Valley Estates",
      location: "South Hills",
      image: project3,
      status: "Planning",
      type: "Mixed Use",
      totalPlots: 200,
      soldPlots: 0,
      completion: "March 2025",
      roi: "28%",
      investmentValue: "$35M",
      description:
        "Eco-friendly development with sustainable infrastructure, green building norms, and smart city features.",
      features: [
        "LEED certified development",
        "Solar power infrastructure",
        "Rainwater harvesting systems",
        "Smart city technology integration",
        "Nature preserve adjacent",
      ],
      highlights: {
        appreciation: "45% projected",
        avgPlotSize: "4,500 sq ft",
        priceRange: "$100K - $180K",
      },
    },
  ];

  const completedProjects = projects.filter((p) => p.status === "Completed");
  const ongoingProjects = projects.filter((p) => p.status === "In Progress");
  const upcomingProjects = projects.filter((p) => p.status === "Planning");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "In Progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Planning":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const ProjectCard = ({ project }: { project: (typeof projects)[0] }) => (
    <Card className="group overflow-hidden hover:shadow-luxury transition-all duration-300 hover:-translate-y-2 border-border/50">
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} - ${project.description}`}
          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className={getStatusColor(project.status)}>
            {project.status}
          </Badge>
          <Badge
            variant="secondary"
            className="bg-primary text-primary-foreground"
          >
            {project.type}
          </Badge>
        </div>
        {project.status === "In Progress" && (
          <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-sm font-semibold text-primary">
              {Math.round((project.soldPlots / project.totalPlots) * 100)}% Sold
            </span>
          </div>
        )}
      </div>

      <CardContent className="p-6">
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-2">
              {project.title}
            </h3>
            <div className="flex items-center text-muted-foreground mb-3">
              <MapPin className="h-4 w-4 mr-2 text-gold" />
              {project.location}
            </div>
            <p className="text-muted-foreground">{project.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center">
              <Building className="h-4 w-4 mr-2 text-gold" />
              <span>{project.totalPlots} Total Plots</span>
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2 text-gold" />
              <span>{project.completion}</span>
            </div>
            <div className="flex items-center">
              <TrendingUp className="h-4 w-4 mr-2 text-green-600" />
              <span className="font-semibold text-green-600">
                {project.roi} ROI
              </span>
            </div>
            <div className="flex items-center">
              <DollarSign className="h-4 w-4 mr-2 text-gold" />
              <span>{project.investmentValue}</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-primary mb-3">Key Highlights</h4>
            <div className="grid grid-cols-1 gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Appreciation:</span>
                <span className="font-semibold text-green-600">
                  {project.highlights.appreciation}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg Plot Size:</span>
                <span className="font-semibold">
                  {project.highlights.avgPlotSize}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Price Range:</span>
                <span className="font-semibold">
                  {project.highlights.priceRange}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-primary mb-3">Features</h4>
            <ul className="space-y-1">
              {project.features.slice(0, 3).map((feature, index) => (
                <li
                  key={index}
                  className="flex items-start text-sm text-foreground"
                >
                  <div className="w-2 h-2 bg-gold rounded-full mr-3 mt-2"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-border">
            <Button className="w-full bg-gradient-gold hover:bg-gold text-primary">
              View Project Details
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20 text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold">
              Our Project Portfolio
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
              Explore our successful plot acquisitions and developments that
              showcase our expertise in identifying high-value investment
              opportunities across residential, commercial, and mixed-use
              sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gold mb-2">
                500+
              </div>
              <div className="text-muted-foreground">Plots Purchased</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gold mb-2">
                $100M+
              </div>
              <div className="text-muted-foreground">Total Investment</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gold mb-2">
                98%
              </div>
              <div className="text-muted-foreground">Success Rate</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gold mb-2">
                30%
              </div>
              <div className="text-muted-foreground">Avg ROI</div>
            </div>
          </div>
        </div>
      </section>

      {/* Completed Projects */}
      {completedProjects.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Completed Projects
              </h2>
              <p className="text-xl text-muted-foreground">
                Successfully delivered projects with proven returns
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {completedProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ongoing Projects */}
      {ongoingProjects.length > 0 && (
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Projects in Progress
              </h2>
              <p className="text-xl text-muted-foreground">
                Current developments with available investment opportunities
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {ongoingProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Projects */}
      {upcomingProjects.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Upcoming Projects
              </h2>
              <p className="text-xl text-muted-foreground">
                Future developments in the planning phase
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {upcomingProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Interested in Our Next Project?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Get early access to our upcoming plot opportunities and secure the
            best deals before they go public.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gold hover:bg-gold-light text-primary"
            >
              <a href="/contact">Join Our VIP List</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <a href="/services">Learn About Our Process</a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
