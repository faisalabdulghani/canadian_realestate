import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Clock, Percent, Gift, Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Offers = () => {
  const offers = [
    {
      title: "Early Bird Special",
      discount: "15% OFF",
      description:
        "Purchase consultation fees for the first 50 clients this quarter",
      validUntil: "March 31, 2024",
      type: "Limited Time",
      icon: Clock,
      features: [
        "Free site inspection",
        "Detailed market analysis",
        "Legal documentation support",
      ],
      color: "bg-gradient-to-r from-green-500 to-emerald-600",
    },
    {
      title: "Investment Package",
      discount: "No Commission",
      description:
        "Zero commission on plots valued over $500K with our premium service",
      validUntil: "April 15, 2024",
      type: "Premium Deal",
      icon: Percent,
      features: [
        "Priority plot selection",
        "Exclusive market insights",
        "Dedicated relationship manager",
      ],
      color: "bg-gradient-to-r from-blue-500 to-indigo-600",
    },
    {
      title: "Referral Rewards",
      discount: "$5,000 Bonus",
      description:
        "Earn rewards for every successful referral that completes a purchase",
      validUntil: "Ongoing",
      type: "Loyalty Program",
      icon: Gift,
      features: ["Cash rewards", "Exclusive previews", "VIP client status"],
      color: "bg-gradient-to-r from-purple-500 to-pink-600",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-gold/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <div className="flex items-center justify-center mb-4">
            <Star className="h-8 w-8 text-gold mr-2" />
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Exclusive Offers
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Take advantage of our limited-time offers and special packages
            designed to maximize your investment potential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {offers.map((offer, index) => (
            <Card
              key={index}
              className="group overflow-hidden hover:shadow-luxury transition-all duration-300 hover:-translate-y-2 border-border/50 relative"
            >
              <div
                className={`absolute top-0 left-0 right-0 h-1 ${offer.color}`}
              ></div>

              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge
                    variant="secondary"
                    className="bg-gold/10 text-gold border-gold/20"
                  >
                    {offer.type}
                  </Badge>
                  <offer.icon className="h-6 w-6 text-gold" />
                </div>
                <CardTitle className="text-xl text-primary">
                  {offer.title}
                </CardTitle>
                <div className="text-3xl font-bold text-gold mb-2">
                  {offer.discount}
                </div>
                <p className="text-muted-foreground text-sm">
                  {offer.description}
                </p>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    {offer.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center text-sm text-foreground"
                      >
                        <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-muted-foreground">
                        Valid until:
                      </span>
                      <span className="text-sm font-semibold text-primary">
                        {offer.validUntil}
                      </span>
                    </div>

                    <Button className="w-full bg-gradient-gold hover:bg-gold text-primary group-hover:scale-105 transition-transform">
                      Claim Offer
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center space-y-4">
          <p className="text-muted-foreground">
            Don't miss out on these exclusive opportunities. Terms and
            conditions apply.
          </p>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-gold text-gold hover:bg-gold hover:text-primary"
          >
            <Link to="/offers">View All Offers & Promotions</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Offers;
