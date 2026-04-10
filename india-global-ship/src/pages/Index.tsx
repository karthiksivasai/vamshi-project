import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  Globe, 
  Shield, 
  Clock, 
  Search, 
  Plane, 
  Star,
  CheckCircle,
  Utensils,
  FileText,
  ShirtIcon,
  Gift,
  Users,
  ArrowRight
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";


const Index = () => {
  const [trackingNumber, setTrackingNumber] = useState("");
  const { toast } = useToast();

  const handleQuickTrack = () => {
    if (!trackingNumber.trim()) {
      toast({
        title: "Enter tracking number",
        description: "Please enter a valid tracking number to track your package.",
        variant: "destructive",
      });
      return;
    }
    // Redirect to tracking page with the number
    window.location.href = `/tracking?number=${trackingNumber}`;
  };

  const features = [
    {
      icon: Globe,
      title: "Global Reach",
      description: "Ship to 25+ countries including USA, UK, Singapore, Australia"
    },
    {
      icon: Shield,
      title: "100% Secure",
      description: "Advanced packaging and real-time tracking for complete peace of mind"
    },
    {
      icon: Clock,
      title: "Fast Delivery",
      description: "Express delivery options with 3-7 days international shipping"
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "24/7 customer support team ready to assist with your shipments"
    }
  ];

  const services = [
    {
      icon: Utensils,
      title: "Pickle Packing",
      description: "Homemade pickles, spices & traditional Indian foods shipped safely",
      popular: true,
      discount: "20% off food shipments to USA"
    },
    {
      icon: ShirtIcon,
      title: "Clothing",
      description: "Traditional wear, sarees, winter clothes & textiles",
      popular: false,
      discount: null
    },
    {
      icon: FileText,
      title: "Food Items",
      description: "Snacks, dry fruits, sweets & homemade delicacies",
      popular: true,
      discount: "Special food rates"
    },
    {
      icon: Gift,
      title: "Medicines",
      description: "Prescription medicines & health supplements (legal items only)",
      popular: false,
      discount: null
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai → New York",
      rating: 5,
      comment: "Sent homemade pickles to my daughter in NYC. Excellent packaging and fast delivery!"
    },
    {
      name: "Rajesh Kumar",
      location: "Delhi → London", 
      rating: 5,
      comment: "Very professional service. My documents reached safely and on time."
    },
    {
      name: "Anita Patel",
      location: "Ahmedabad → Sydney",
      rating: 5,
      comment: "Best courier service for sending Indian clothes to Australia. Highly recommended!"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="pt-32 md:pt-48 pb-20 bg-gradient-to-r from-blue-600 to-indigo-700 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
          </div>
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-indigo-900/20"></div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="text-white space-y-8 animate-fade-in">
                {/* Main Heading */}
                <div className="space-y-4">
                  <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 animate-fade-in">
                    Ship Pickles, Clothes,
                    <br className="hidden sm:block" />
                    and Medicines
                    <br />
                    <span className="text-yellow-300 font-semibold">from <span className="text-orange-400">India to the USA</span></span>
                  </h1>
                  
                  {/* Trust Subtext */}
                  <p className="text-sm sm:text-lg md:text-xl text-white/80 mb-6 leading-relaxed">
                    Fast Delivery. Safe Packaging. Trusted by Indian families across the USA.
                  </p>
                </div>
                
                {/* Rating */}
                <div className="flex items-center gap-2 sm:gap-3 text-yellow-300 font-semibold animate-fade-in">
                  <span className="text-lg sm:text-2xl">⭐⭐⭐⭐⭐</span>
                  <span className="text-sm sm:text-lg">Rated 5 stars by Indian customers across 5 cities</span>
                </div>
                
                {/* Quick Track */}
                <div className="bg-white/15 backdrop-blur-md rounded-xl p-4 sm:p-6 border border-white/25 shadow-2xl animate-fade-in">
                  <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-4">Quick Track Your Package</h3>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Input
                      placeholder="Enter tracking number"
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleQuickTrack()}
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:ring-2 focus:ring-white/50 text-sm sm:text-base"
                    />
                    <Button onClick={handleQuickTrack} variant="secondary" size="lg" className="bg-white text-blue-700 hover:bg-blue-50 font-semibold hover:scale-105 transition-all duration-300">
                      <Search className="h-4 w-4 mr-2" />
                      Track
                    </Button>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-fade-in">
                  <Button variant="secondary" size="xl" className="bg-white text-blue-700 hover:bg-blue-50 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:bg-opacity-90" asChild>
                    <Link to="/services">
                      <Package className="h-5 w-5 mr-2" />
                      Get Started
                    </Link>
                  </Button>
                  <Button variant="outline" size="xl" className="bg-white/10 border-white/40 text-white hover:bg-white hover:text-blue-700 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:bg-opacity-90" asChild>
                    <Link to="/tracking">
                      Track Now
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="xl" className="bg-white/10 border-white/40 text-white hover:bg-white hover:text-blue-700 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:bg-opacity-90" asChild>
                    <Link to="/contact">
                      Book Pickup
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
              
              {/* Hero Stats */}
              <div className="grid grid-cols-2 gap-6 animate-fade-in">
                <Card className="bg-white/15 backdrop-blur-md border-white/25 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-8 text-center">
                    <Users className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
                    <div className="text-4xl font-bold text-yellow-400 mb-2">50,000+</div>
                    <div className="text-sm text-blue-100 font-medium">Happy Customers</div>
                  </CardContent>
                </Card>
                <Card className="bg-white/15 backdrop-blur-md border-white/25 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-8 text-center">
                    <Globe className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
                    <div className="text-4xl font-bold text-yellow-400 mb-2">25+</div>
                    <div className="text-sm text-blue-100 font-medium">Countries</div>
                  </CardContent>
                </Card>
                <Card className="bg-white/15 backdrop-blur-md border-white/25 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-8 text-center">
                    <Shield className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
                    <div className="text-4xl font-bold text-yellow-400 mb-2">99.8%</div>
                    <div className="text-sm text-blue-100 font-medium">Safe Delivery</div>
                  </CardContent>
                </Card>
                <Card className="bg-white/15 backdrop-blur-md border-white/25 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-8 text-center">
                    <Clock className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
                    <div className="text-4xl font-bold text-yellow-400 mb-2">8+</div>
                    <div className="text-sm text-blue-100 font-medium">Years Experience</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gradient-service">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Why Choose Vamshi International?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Experience the difference with India's most reliable international courier service
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="text-center hover:shadow-feature transition-all duration-300 hover:-translate-y-1 group">
                  <CardContent className="p-6">
                    <feature.icon className="h-12 w-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Services Showcase */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Popular Services
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Specialized shipping solutions for Indian customers worldwide
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {services.map((service, index) => (
                <Card key={index} className="relative hover:shadow-feature transition-all duration-300 hover:-translate-y-1 group">
                  {service.popular && (
                    <Badge className="absolute -top-2 left-4 bg-accent text-accent-foreground">
                      Popular
                    </Badge>
                  )}
                  {service.discount && (
                    <Badge className="absolute -top-2 right-4 bg-warning text-warning-foreground">
                      {service.discount}
                    </Badge>
                  )}
                  
                  <CardContent className="p-6 text-center">
                    <service.icon className="h-12 w-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="font-semibold text-foreground mb-2">{service.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                    <Button variant="service" size="sm" className="w-full" asChild>
                      <Link to="/services">
                        Learn More
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="text-center">
              <Button variant="hero" size="lg" asChild>
                <Link to="/services">
                  View All Services
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Destinations */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Ship Worldwide
              </h2>
              <p className="text-lg text-muted-foreground">
                We deliver to major destinations across the globe
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {[
                "United States", "United Kingdom", "Singapore", "Australia", 
                "Canada", "UAE", "Malaysia", "Germany", "New Zealand", 
                "South Africa", "Japan", "Hong Kong", "Thailand"
              ].map((country) => (
                <Badge key={country} variant="secondary" className="px-4 py-2 text-sm">
                  <Plane className="h-3 w-3 mr-2" />
                  {country}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Customer Stories
              </h2>
              <p className="text-lg text-muted-foreground">
                Hear from families we've helped connect across continents
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="hover:shadow-feature transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-warning fill-current" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic">
                      "{testimonial.comment}"
                    </p>
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-hero relative">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="container mx-auto px-4 relative">
            <div className="text-center text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Ready to Ship Worldwide?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Get a free quote for your international shipment today. 
                Our experts are ready to help you send your package safely and securely.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" size="xl" asChild>
                  <Link to="/contact">
                    Get Free Quote
                  </Link>
                </Button>
                <Button variant="outline" size="xl" className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary" asChild>
                  <Link to="/tracking">
                    <Search className="h-4 w-4 mr-2" />
                    Track Package
                  </Link>
                </Button>
              </div>
              

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
