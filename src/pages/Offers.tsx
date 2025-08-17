import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  Percent,
  Gift,
  Star,
  ArrowRight,
  CheckCircle,
  Calendar,
  Users,
  DollarSign,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import earlyBirdImage from "@/assets/offer-1.jpg";
import premiumClubImage from "@/assets/project-1.jpg";
import referralRewardsImage from "@/assets/project-1.jpg";

const Offers = () => {
  const currentOffers = [
    {
      id: 1,
      title: "Early Bird Investment Package",
      subtitle: "Limited Time Opportunity",
      discount: "15% OFF",
      originalPrice: "$5,000",
      salePrice: "$4,250",
      description:
        "Complete plot purchasing consultation with premium services at a discounted rate.",
      validUntil: "March 31, 2024",
      type: "Limited Time",
      icon: Clock,
      image: earlyBirdImage,
      features: [
        "Free comprehensive site inspection",
        "Detailed market analysis report",
        "Legal documentation support",
        "Price negotiation assistance",
        "Transaction management",
        "6-month post-purchase support",
      ],
      terms: [
        "Valid for plots valued between $100K - $500K",
        "Cannot be combined with other offers",
        "Payment required within 48 hours of acceptance",
      ],
      color: "from-green-500 to-emerald-600",
      popular: true,
    },
    {
      id: 2,
      title: "Premium Investment Club",
      subtitle: "Zero Commission Deal",
      discount: "No Commission",
      originalPrice: "Varies",
      salePrice: "$0 Commission",
      description:
        "Zero commission on plot purchases over $500K with our premium service package.",
      validUntil: "April 15, 2024",
      type: "Premium Deal",
      icon: Percent,
      image: premiumClubImage,
      features: [
        "Priority plot selection access",
        "Exclusive market insights",
        "Dedicated relationship manager",
        "VIP property previews",
        "Expedited processing",
        "Lifetime advisory support",
      ],
      terms: [
        "Minimum investment of $500K required",
        "Premium service package mandatory",
        "Subject to availability",
      ],
      color: "from-blue-500 to-indigo-600",
      popular: false,
    },
    {
      id: 3,
      title: "Referral Rewards Program",
      subtitle: "Earn While You Invest",
      discount: "$5,000",
      originalPrice: "Per Referral",
      salePrice: "Cash Bonus",
      description:
        "Earn substantial rewards for every successful referral that completes a plot purchase.",
      validUntil: "Ongoing Program",
      type: "Loyalty Program",
      icon: Gift,
      image: referralRewardsImage,
      features: [
        "Cash rewards for successful referrals",
        "Tiered bonus structure",
        "Exclusive client previews",
        "VIP event invitations",
        "Priority customer service",
        "Annual appreciation gifts",
      ],
      terms: [
        "Referral must complete purchase within 6 months",
        "Minimum referral purchase of $200K",
        "Payment within 30 days of closure",
      ],
      color: "from-purple-500 to-pink-600",
      popular: false,
    },
  ];

  const seasonalOffers = [
    {
      title: "Spring Investment Special",
      description: "10% discount on all consultation fees during spring season",
      period: "March - May 2024",
      status: "Coming Soon",
    },
    {
      title: "Summer Portfolio Builder",
      description:
        "Bundle deals for multiple plot purchases with additional savings",
      period: "June - August 2024",
      status: "Coming Soon",
    },
    {
      title: "Year-End Investment Rush",
      description: "Tax benefits and accelerated processing for Q4 investments",
      period: "October - December 2024",
      status: "Planning",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Real Estate Investor",
      testimonial:
        "The Early Bird package saved me thousands and their service was exceptional. My ROI exceeded expectations by 40%!",
      savings: "$3,500",
    },
    {
      name: "Michael Chen",
      role: "Business Owner",
      testimonial:
        "Premium Investment Club gave me access to exclusive plots. The zero commission deal was worth over $15,000 in savings.",
      savings: "$15,000",
    },
    {
      name: "Lisa Rodriguez",
      role: "Investment Advisor",
      testimonial:
        "I've referred 8 clients and earned substantial rewards. The program is transparent and payments are always on time.",
      savings: "$40,000",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20 text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center mb-4">
              <Star className="h-8 w-8 text-gold mr-2" />
              <h1 className="text-4xl md:text-6xl font-bold">
                Exclusive Offers & Promotions
              </h1>
            </div>
            <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
              Take advantage of our limited-time offers and special packages
              designed to maximize your investment potential and provide
              exceptional value.
            </p>
            <Badge className="bg-gold/20 text-gold border-gold/30 text-lg px-4 py-2">
              Save up to $15,000 on premium services
            </Badge>
          </div>
        </div>
      </section>

      {/* Current Offers */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Current Offers
            </h2>
            <p className="text-xl text-muted-foreground">
              Limited-time deals available now
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {currentOffers.map((offer) => (
              <Card
                key={offer.id}
                className={`group overflow-hidden hover:shadow-luxury transition-all duration-300 hover:-translate-y-2 border-border/50 relative ${
                  offer.popular ? "ring-2 ring-gold" : ""
                }`}
              >
                {offer.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                    <Badge className="bg-gold text-primary font-semibold px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${offer.color}`}
                ></div>

                {/* Image Section */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={offer.image}
                    alt={`${offer.title} - ${offer.subtitle}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <Badge
                      variant="secondary"
                      className="bg-gold/10 text-gold border-gold/20 backdrop-blur-sm"
                    >
                      {offer.type}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <offer.icon className="h-8 w-8 text-white drop-shadow-lg" />
                  </div>
                </div>

                <CardHeader className="pb-4">
                  <CardTitle className="text-xl text-primary">
                    {offer.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {offer.subtitle}
                  </p>

                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-gold">
                      {offer.discount}
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg line-through text-muted-foreground">
                        {offer.originalPrice}
                      </span>
                      <span className="text-xl font-bold text-primary">
                        {offer.salePrice}
                      </span>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm">
                    {offer.description}
                  </p>
                </CardHeader>

                <CardContent>
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-primary">
                        What's Included:
                      </h4>
                      {offer.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-start text-sm text-foreground"
                        >
                          <CheckCircle className="h-4 w-4 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-primary">
                        Terms & Conditions:
                      </h4>
                      {offer.terms.map((term, termIndex) => (
                        <div
                          key={termIndex}
                          className="flex items-start text-xs text-muted-foreground"
                        >
                          <div className="w-2 h-2 bg-muted-foreground rounded-full mr-2 mt-1.5 flex-shrink-0"></div>
                          {term}
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-border pt-4">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm text-muted-foreground flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          Valid until:
                        </span>
                        <span className="text-sm font-semibold text-primary">
                          {offer.validUntil}
                        </span>
                      </div>

                      <Button
                        asChild
                        className="w-full bg-gradient-gold hover:bg-gold text-primary group-hover:scale-105 transition-transform"
                      >
                        <Link to="/contact">
                          Claim This Offer
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              All offers are subject to terms and conditions. Contact us for
              complete details.
            </p>
            <Button
              asChild
              variant="outline"
              className="border-gold text-gold hover:bg-gold hover:text-primary"
            >
              <Link to="/contact">Schedule a Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Seasonal Offers */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Seasonal Promotions
            </h2>
            <p className="text-xl text-muted-foreground">
              Upcoming offers throughout the year
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {seasonalOffers.map((offer, index) => (
              <Card
                key={index}
                className="hover:shadow-luxury transition-all duration-300"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="border-gold text-gold">
                      {offer.status}
                    </Badge>
                    <Calendar className="h-5 w-5 text-gold" />
                  </div>
                  <CardTitle className="text-lg text-primary">
                    {offer.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    {offer.description}
                  </p>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-2 text-gold" />
                    {offer.period}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Client Success Stories
            </h2>
            <p className="text-xl text-muted-foreground">
              See how our offers have benefited our clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="hover:shadow-luxury transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Star className="h-5 w-5 text-gold fill-current" />
                      <Star className="h-5 w-5 text-gold fill-current" />
                      <Star className="h-5 w-5 text-gold fill-current" />
                      <Star className="h-5 w-5 text-gold fill-current" />
                      <Star className="h-5 w-5 text-gold fill-current" />
                    </div>
                    <p className="text-foreground italic">
                      "{testimonial.testimonial}"
                    </p>
                    <div className="border-t border-border pt-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-primary">
                            {testimonial.name}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {testimonial.role}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">
                            {testimonial.savings}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Total Savings
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Don't Miss Out on These Exclusive Offers
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Our offers are time-sensitive and have limited availability. Contact
            us today to secure your spot and start saving on your plot
            investment journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gold hover:bg-gold-light text-primary"
            >
              <Link to="/contact">Claim Your Offer Now</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <Link to="/services">Learn More About Our Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Offers;
