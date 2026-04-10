import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, MessageCircle, Phone, Package, Shield, Clock, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";


const FAQ = () => {
  const faqs = [
    {
      category: "Food & Pickles",
      icon: Package,
      questions: [
        {
          question: "Can I send food or pickles to USA?",
          answer: "Yes! We specialize in shipping homemade pickles, spices, dry fruits, and traditional Indian foods to the USA. We use food-grade packaging and ensure proper customs documentation to avoid any issues at customs."
        },
        {
          question: "How do you package food items to maintain freshness?",
          answer: "We use specialized food-grade containers, vacuum sealing when appropriate, and temperature-controlled shipping for perishable items. Our packaging ensures your homemade items reach their destination fresh and safe."
        },
        {
          question: "Are there any food items I cannot send?",
          answer: "Yes, certain items are restricted including fresh fruits, vegetables, dairy products, meat, and items containing eggs. We can provide a complete list of allowed/restricted items before shipping."
        }
      ]
    },
    {
      category: "Shipping & Delivery", 
      icon: Clock,
      questions: [
        {
          question: "How long does it take for delivery?",
          answer: "Delivery times vary by service: Express (3-5 days), Standard (7-10 days), Economy (10-14 days). USA deliveries typically take 5-7 days via our express service."
        },
        {
          question: "What's the maximum weight I can send?",
          answer: "Our standard service allows up to 30kg per package. For heavier items, we offer excess baggage services with no weight restrictions. Pricing varies based on weight and destination."
        },
        {
          question: "Do you provide door-to-door delivery?",
          answer: "Yes! We offer complete door-to-door service including free pickup from major Indian cities (Delhi, Mumbai, Bangalore, Hyderabad, Chennai) and delivery to the recipient's address abroad."
        }
      ]
    },
    {
      category: "Restricted Items",
      icon: AlertTriangle,
      questions: [
        {
          question: "What items are restricted for international shipping?",
          answer: "Restricted items include: liquids over 100ml, batteries, electronics with lithium batteries, fresh foods, plants, medicines without prescription, currency, jewelry above certain value, and weapons."
        },
        {
          question: "Can I send medicines to USA?",
          answer: "Yes, but only over-the-counter medicines and health supplements with proper documentation. Prescription medicines require special permits. We help with documentation and compliance."
        },
        {
          question: "Are there restrictions on clothing and textiles?",
          answer: "Generally no restrictions on clothing and textiles. However, items made from endangered animal products or certain fabrics may be restricted. We verify before shipping."
        }
      ]
    },
    {
      category: "Pricing & Payment",
      icon: Shield,
      questions: [
        {
          question: "How is shipping cost calculated?",
          answer: "Shipping cost depends on weight, dimensions, destination, and service type. We use volumetric weight calculation. You can get instant quotes on our website or by calling our branches."
        },
        {
          question: "Do you offer discounts for regular customers?",
          answer: "Yes! We offer up to 20% discounts for regular customers, bulk shipments, and during festival seasons. Students and senior citizens get special rates."
        },
        {
          question: "What payment methods do you accept?",
          answer: "We accept cash, UPI, credit/debit cards, NEFT/RTGS, and online payments. Payment can be made at pickup or online when booking."
        }
      ]
    },
  ];

  const quickLinks = [
    { title: "Track Your Package", link: "/tracking", icon: Package },
    { title: "Get Quote", link: "/contact", icon: MessageCircle },
    { title: "Our Services", link: "/services", icon: Shield }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="section-spacing bg-gradient-service">
          <div className="container mx-auto container-spacing">
            <div className="text-center animate-fade-in">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Get answers to common questions about shipping from India to worldwide destinations. 
                Can't find what you're looking for? Contact our support team.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                {quickLinks.map((link) => (
                  <Button key={link.title} variant="outline" asChild>
                    <Link to={link.link}>
                      <link.icon className="h-4 w-4 mr-2" />
                      {link.title}
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Categories */}
        <section className="section-spacing">
          <div className="container mx-auto container-spacing">
            <div className="space-y-8">
              {faqs.map((category, categoryIndex) => (
                <Card key={category.category} className="shadow-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl">
                      <category.icon className="h-6 w-6 text-primary" />
                      {category.category}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {category.questions.map((faq, faqIndex) => (
                        <AccordionItem key={faqIndex} value={`${categoryIndex}-${faqIndex}`}>
                          <AccordionTrigger className="text-left hover:text-primary">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground text-enhanced">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Support */}
        <section className="section-spacing bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="container mx-auto container-spacing">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Still Have Questions?
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Our customer support team is here to help you with any queries about international shipping.
                Choose your preferred way to get in touch with us.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* WhatsApp Support Card */}
              <Card className="group text-center bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <CardContent className="relative p-8">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <MessageCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-bold text-xl text-foreground mb-3">WhatsApp Support</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Get instant responses for urgent queries. Available 24/7 for quick assistance.
                  </p>
                  <Button 
                    variant="outline" 
                    className="w-full bg-white hover:bg-green-50 border-green-200 hover:border-green-300 text-green-700 hover:text-green-800 transition-all duration-300 group-hover:shadow-md"
                    onClick={() => {
                      const message = "Hello Vamshi International, I'm interested in sending a package from India to the USA. Could you please share the details and pricing?";
                      const cleanNumber = "919290675347".replace(/\D/g, '');
                      const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
                      console.log('FAQ WhatsApp URL:', url);
                      window.open(url, '_blank', 'noopener,noreferrer');
                    }}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Chat Now
                  </Button>
                </CardContent>
              </Card>
              
              {/* Phone Support Card */}
              <Card className="group text-center bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <CardContent className="relative p-8">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-xl text-foreground mb-3">Phone Support</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Speak directly with our shipping experts. Get personalized assistance for your queries.
                  </p>
                  <Button 
                    variant="outline" 
                    asChild 
                    className="w-full bg-white hover:bg-blue-50 border-blue-200 hover:border-blue-300 text-blue-700 hover:text-blue-800 transition-all duration-300 group-hover:shadow-md"
                  >
                    <Link to="/contact">
                      <Phone className="h-4 w-4 mr-2" />
                      Call Us
                    </Link>
                  </Button>
                </CardContent>
              </Card>
              
              {/* Email Support Card */}
              <Card className="group text-center bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <CardContent className="relative p-8">
                  <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <HelpCircle className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="font-bold text-xl text-foreground mb-3">Email Support</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Send detailed queries and get comprehensive responses. Perfect for complex shipping questions.
                  </p>
                  <Button 
                    variant="outline" 
                    asChild 
                    className="w-full bg-white hover:bg-purple-50 border-purple-200 hover:border-purple-300 text-purple-700 hover:text-purple-800 transition-all duration-300 group-hover:shadow-md"
                  >
                    <Link to="/contact">
                      <HelpCircle className="h-4 w-4 mr-2" />
                      Send Email
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Emergency Support */}
        <section className="py-16 bg-gradient-to-r from-red-50 to-orange-50">
          <div className="container mx-auto container-spacing">
            <div className="text-center max-w-3xl mx-auto">
              <Badge variant="destructive" className="mb-6 px-4 py-2 text-sm font-semibold">Emergency Support</Badge>
              <h3 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">24/7 Emergency Line</h3>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                For urgent shipment issues or time-sensitive queries, our emergency support team is available round the clock to assist you.
              </p>
              <Card className="inline-block bg-white shadow-xl border-0 p-6">
                <Button 
                  variant="destructive" 
                  size="lg"
                  className="text-lg px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => window.open('tel:+919290675347', '_self')}
                >
                  <Phone className="h-5 w-5 mr-3" />
                  Emergency: +91 92906 75347
                </Button>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;