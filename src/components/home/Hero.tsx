import { Button } from "../ui/button";
import { ArrowRight, MapPin, TrendingUp, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/project-1.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury real estate development with modern plots and landscaping"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground leading-tight">
                Premier Plot
                <span className="block text-gold">Purchasing</span>
                Specialists
              </h1>
              <p className="text-xl text-primary-foreground/90 max-w-lg">
                Transform your investment dreams into reality with our expert
                plot acquisition services. We identify, evaluate, and secure
                premium plots for your future.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-gradient-gold hover:bg-gold text-primary shadow-gold"
              >
                <Link to="/contact">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                <Link to="/projects">View Projects</Link>
              </Button>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3 text-primary-foreground">
                <div className="bg-gold/20 p-2 rounded-full">
                  <MapPin className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <div className="font-semibold">Prime Locations</div>
                  <div className="text-sm text-primary-foreground/80">
                    Strategic positioning
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-primary-foreground">
                <div className="bg-gold/20 p-2 rounded-full">
                  <TrendingUp className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <div className="font-semibold">High ROI</div>
                  <div className="text-sm text-primary-foreground/80">
                    Proven returns
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-primary-foreground">
                <div className="bg-gold/20 p-2 rounded-full">
                  <Shield className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <div className="font-semibold">Secure Process</div>
                  <div className="text-sm text-primary-foreground/80">
                    Legal protection
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Card */}
          <div className="lg:justify-self-end animate-slide-up">
            <div className="bg-background/95 backdrop-blur-sm p-8 rounded-2xl shadow-luxury border border-border">
              <h3 className="text-2xl font-bold text-primary mb-6">
                Our Track Record
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold">500+</div>
                  <div className="text-muted-foreground">Plots Purchased</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold">98%</div>
                  <div className="text-muted-foreground">
                    Client Satisfaction
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold">$50M+</div>
                  <div className="text-muted-foreground">Total Investments</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold">15+</div>
                  <div className="text-muted-foreground">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
