import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  Search,
  FileCheck,
  HandHeart,
  TrendingUp,
  Shield,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      icon: Search,
      title: "Plot Identification",
      description:
        "Expert market research to identify high-potential plots in prime locations with growth prospects.",
      features: ["Market Analysis", "Location Scouting", "Due Diligence"],
    },
    {
      icon: FileCheck,
      title: "Legal Verification",
      description:
        "Comprehensive legal checks ensuring clear titles and proper documentation for secure investments.",
      features: [
        "Title Verification",
        "Legal Documentation",
        "Compliance Check",
      ],
    },
    {
      icon: HandHeart,
      title: "Negotiation & Purchase",
      description:
        "Professional negotiation services to secure the best deals and smooth transaction management.",
      features: [
        "Price Negotiation",
        "Deal Structuring",
        "Transaction Management",
      ],
    },
    {
      icon: TrendingUp,
      title: "Investment Advisory",
      description:
        "Strategic guidance on plot selection based on your investment goals and market trends.",
      features: ["ROI Analysis", "Market Trends", "Portfolio Planning"],
    },
    {
      icon: Shield,
      title: "Risk Management",
      description:
        "Comprehensive risk assessment and mitigation strategies for secure plot investments.",
      features: ["Risk Assessment", "Insurance Guidance", "Legal Protection"],
    },
    {
      icon: Users,
      title: "Post-Purchase Support",
      description:
        "Ongoing support for development planning, permits, and maximizing your plot's potential.",
      features: [
        "Development Planning",
        "Permit Assistance",
        "Value Enhancement",
      ],
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Comprehensive Plot Purchasing Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From initial research to final acquisition, we provide end-to-end
            services to ensure your plot investment is successful and secure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-luxury transition-all duration-300 hover:-translate-y-2 border-border/50"
            >
              <CardHeader>
                <div className="bg-gradient-gold p-3 rounded-full w-fit mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl text-primary">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm text-foreground"
                    >
                      <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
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
            <Link to="/services">Learn More About Our Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
