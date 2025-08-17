import Layout from "@/components/layout/Layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  FileCheck,
  HandHeart,
  TrendingUp,
  Shield,
  Users,
  CheckCircle,
  ArrowRight,
  Clock,
  Award,
} from "lucide-react";
import { Link } from "react-router-dom";

const Services = () => {
  const mainServices = [
    {
      icon: Search,
      title: "Plot Identification & Research",
      description:
        "Comprehensive market research and analysis to identify high-potential plots in prime locations.",
      details: [
        "Advanced market research and trend analysis",
        "Location scouting with growth potential assessment",
        "Comparative market analysis (CMA)",
        "Infrastructure development timeline review",
        "Future development plans research",
      ],
      duration: "1-2 weeks",
      price: "From $2,500",
    },
    {
      icon: FileCheck,
      title: "Legal Verification & Due Diligence",
      description:
        "Thorough legal checks ensuring clear titles and proper documentation for secure investments.",
      details: [
        "Title deed verification and chain of ownership",
        "Legal documentation review and validation",
        "Zoning and land use compliance check",
        "Encumbrance certificate verification",
        "Survey and boundary verification",
      ],
      duration: "2-3 weeks",
      price: "From $1,800",
    },
    {
      icon: HandHeart,
      title: "Negotiation & Purchase Management",
      description:
        "Professional negotiation services and end-to-end transaction management.",
      details: [
        "Strategic price negotiation",
        "Deal structuring and terms optimization",
        "Contract preparation and review",
        "Transaction coordination and management",
        "Closing process supervision",
      ],
      duration: "3-4 weeks",
      price: "2.5% of purchase price",
    },
  ];

  const additionalServices = [
    {
      icon: TrendingUp,
      title: "Investment Advisory",
      description:
        "Strategic guidance based on market trends and investment goals",
      features: ["ROI Analysis", "Portfolio Planning", "Market Forecasting"],
    },
    {
      icon: Shield,
      title: "Risk Management",
      description: "Comprehensive risk assessment and mitigation strategies",
      features: ["Risk Assessment", "Insurance Guidance", "Legal Protection"],
    },
    {
      icon: Users,
      title: "Post-Purchase Support",
      description: "Ongoing support for development and value enhancement",
      features: [
        "Development Planning",
        "Permit Assistance",
        "Value Optimization",
      ],
    },
  ];

  const process = [
    {
      step: 1,
      title: "Initial Consultation",
      description: "Understanding your investment goals and requirements",
    },
    {
      step: 2,
      title: "Market Research",
      description: "Comprehensive analysis of suitable plots and locations",
    },
    {
      step: 3,
      title: "Plot Identification",
      description: "Shortlisting properties that match your criteria",
    },
    {
      step: 4,
      title: "Due Diligence",
      description: "Legal verification and risk assessment",
    },
    {
      step: 5,
      title: "Negotiation",
      description: "Professional negotiation for best terms",
    },
    {
      step: 6,
      title: "Closure",
      description: "Transaction completion and handover",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20 text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold">
              Professional Plot Purchasing Services
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
              From initial research to final acquisition, we provide
              comprehensive services to ensure your plot investment is
              successful, secure, and profitable.
            </p>
            <div className="flex justify-center">
              <Button
                asChild
                size="lg"
                className="bg-gold hover:bg-gold-light text-primary"
              >
                <Link to="/contact">
                  Schedule Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Core Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our comprehensive suite of services covers every aspect of plot
              purchasing
            </p>
          </div>

          <div className="space-y-8">
            {mainServices.map((service, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-luxury transition-all duration-300"
              >
                <div className="md:flex">
                  <div className="md:w-1/3 bg-gradient-primary p-8 text-primary-foreground">
                    <div className="space-y-4">
                      <service.icon className="h-12 w-12 text-gold" />
                      <h3 className="text-2xl font-bold">{service.title}</h3>
                      <p className="text-primary-foreground/90">
                        {service.description}
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-2 text-gold" />
                          <span className="text-sm">{service.duration}</span>
                        </div>
                        <div className="flex items-center">
                          <Award className="h-4 w-4 mr-2 text-gold" />
                          <span className="text-sm font-semibold">
                            {service.price}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="md:w-2/3 p-8">
                    <h4 className="text-lg font-semibold text-primary mb-4">
                      What's Included:
                    </h4>
                    <div className="space-y-3">
                      {service.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-foreground">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Additional Services
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive support for your investment journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <Card
                key={index}
                className="hover:shadow-luxury transition-all duration-300 hover:-translate-y-2"
              >
                <CardHeader>
                  <div className="bg-gradient-gold p-3 rounded-full w-fit mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl text-primary">
                    {service.title}
                  </CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center text-sm text-foreground"
                      >
                        <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Process
            </h2>
            <p className="text-xl text-muted-foreground">
              A systematic approach to successful plot acquisition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-card p-6 rounded-xl border border-border hover:shadow-luxury transition-all duration-300">
                  <div className="flex items-center mb-4">
                    <div className="bg-gradient-gold text-primary font-bold text-xl w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      {step.step}
                    </div>
                    <h3 className="text-xl font-semibold text-primary">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-gold" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Plot Investment Journey?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Contact us today for a free consultation and let our experts help
            you find the perfect plot for your investment goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gold hover:bg-gold-light text-primary"
            >
              <Link to="/contact">Get Free Consultation</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <Link to="/projects">View Our Portfolio</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
