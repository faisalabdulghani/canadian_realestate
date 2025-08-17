import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  Calendar,
  DollarSign,
} from "lucide-react";
import { useState, FormEvent } from "react";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message Sent Successfully!",
      description:
        "We'll get back to you within 24 hours. Thank you for your interest in our services.",
    });

    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+1 (555) 123-4567", "+1 (555) 123-4568"],
      description: "Call us for immediate assistance",
    },
    {
      icon: Mail,
      title: "Email",
      details: [
        "info@candinanrealestate.com",
        "support@candinanrealestate.com",
      ],
      description: "Send us your queries anytime",
    },
    {
      icon: MapPin,
      title: "Office",
      details: ["123 Real Estate Avenue", "Suite 100, City, State 12345"],
      description: "Visit our office for consultations",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: [
        "Monday - Friday: 9:00 AM - 6:00 PM",
        "Saturday: 10:00 AM - 4:00 PM",
      ],
      description: "We're here when you need us",
    },
  ];

  const services = [
    "Plot Identification & Research",
    "Legal Verification & Due Diligence",
    "Negotiation & Purchase Management",
    "Investment Advisory",
    "Risk Management",
    "Post-Purchase Support",
  ];

  const budgetRanges = [
    "Under $100K",
    "$100K - $250K",
    "$250K - $500K",
    "$500K - $1M",
    "Over $1M",
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20 text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold">Get In Touch</h1>
            <p className="text-xl max-w-3xl mx-auto text-primary-foreground/90">
              Ready to start your plot investment journey? Contact our expert
              team for personalized consultation and discover the perfect plot
              opportunities for your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="shadow-luxury border-border/50">
                <CardHeader>
                  <CardTitle className="text-2xl text-primary flex items-center">
                    <MessageSquare className="h-6 w-6 mr-3 text-gold" />
                    Send Us a Message
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Fill out the form below and we'll get back to you within 24
                    hours with a personalized consultation.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          required
                          placeholder="Enter your first name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          required
                          placeholder="Enter your last name"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="Enter your email address"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="service">Service of Interest *</Label>
                      <Select name="service" required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service) => (
                            <SelectItem
                              key={service}
                              value={service.toLowerCase().replace(/\s+/g, "-")}
                            >
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="budget">Investment Budget</Label>
                      <Select name="budget">
                        <SelectTrigger>
                          <SelectValue placeholder="Select your budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          {budgetRanges.map((range) => (
                            <SelectItem
                              key={range}
                              value={range.toLowerCase().replace(/\s+/g, "-")}
                            >
                              {range}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timeline">Preferred Timeline</Label>
                      <Select name="timeline">
                        <SelectTrigger>
                          <SelectValue placeholder="When are you looking to purchase?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediately">
                            Immediately (Within 1 month)
                          </SelectItem>
                          <SelectItem value="short-term">
                            Short Term (1-3 months)
                          </SelectItem>
                          <SelectItem value="medium-term">
                            Medium Term (3-6 months)
                          </SelectItem>
                          <SelectItem value="long-term">
                            Long Term (6+ months)
                          </SelectItem>
                          <SelectItem value="exploring">
                            Just Exploring Options
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        placeholder="Tell us about your plot investment goals, preferred locations, and any specific requirements..."
                        rows={5}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-gold hover:bg-gold text-primary"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-primary mb-6">
                  Contact Information
                </h2>
                <p className="text-muted-foreground mb-8">
                  Reach out to us through any of the following channels. Our
                  team is ready to assist you with your plot investment needs.
                </p>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <Card
                      key={index}
                      className="hover:shadow-luxury transition-all duration-300"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="bg-gradient-gold p-3 rounded-full">
                            <info.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-primary mb-2">
                              {info.title}
                            </h3>
                            <div className="space-y-1">
                              {info.details.map((detail, detailIndex) => (
                                <p
                                  key={detailIndex}
                                  className="text-foreground"
                                >
                                  {detail}
                                </p>
                              ))}
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">
                              {info.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <Card className="bg-gradient-to-br from-primary/5 to-gold/5 border-gold/20">
                <CardHeader>
                  <CardTitle className="text-xl text-primary">
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start bg-transparent border border-gold text-gold hover:bg-gold hover:text-primary">
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule a Free Consultation
                  </Button>
                  <Button className="w-full justify-start bg-transparent border border-gold text-gold hover:bg-gold hover:text-primary">
                    <DollarSign className="mr-2 h-4 w-4" />
                    Request Investment Analysis
                  </Button>
                  <Button className="w-full justify-start bg-transparent border border-gold text-gold hover:bg-gold hover:text-primary">
                    <Phone className="mr-2 h-4 w-4" />
                    Call for Immediate Support
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground">
              Quick answers to common questions about our services
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "How long does the plot purchasing process take?",
                answer:
                  "The typical process takes 4-8 weeks from initial consultation to closing, depending on the complexity of the transaction and legal requirements.",
              },
              {
                question: "What are your service fees?",
                answer:
                  "Our fees vary based on the service package and plot value. We offer transparent pricing with no hidden costs. Contact us for a detailed quote.",
              },
              {
                question: "Do you provide financing assistance?",
                answer:
                  "While we don't provide direct financing, we work with trusted financial partners and can connect you with suitable lending options.",
              },
              {
                question: "What areas do you serve?",
                answer:
                  "We serve major metropolitan areas and have extensive networks in prime growth corridors. Contact us to discuss specific locations.",
              },
            ].map((faq, index) => (
              <Card
                key={index}
                className="hover:shadow-luxury transition-all duration-300"
              >
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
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
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Don't wait for the perfect moment - start your plot investment
            journey today with expert guidance from our team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gold hover:bg-gold-light text-primary"
            >
              <a href="tel:+15551234567">Call Now: (555) 123-4567</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <a href="mailto:info@candinanrealestate.com">Email Us</a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
