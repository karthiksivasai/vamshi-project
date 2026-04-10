import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Mail, Phone, Scale } from "lucide-react";

export const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="pt-32 md:pt-40 pb-16 bg-gradient-to-r from-blue-600 to-indigo-700 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
          </div>
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-indigo-900/20"></div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center text-white space-y-6">
              <div className="flex justify-center mb-6">
                <div className="bg-white/20 backdrop-blur-md rounded-full p-4 border border-white/25">
                  <Scale className="h-12 w-12 text-yellow-300" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Terms of Service
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Understanding our service terms and conditions
              </p>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 text-sm px-4 py-2">
                Effective Date: July 20, 2025
              </Badge>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Introduction */}
              <Card className="bg-white shadow-lg border-0">
                <CardContent className="p-6">
                  <p className="text-gray-700 text-lg leading-relaxed">
                    These Terms govern your use of the Vamshi International website and services. 
                    By using our services, you agree to these terms.
                  </p>
                </CardContent>
              </Card>

              {/* Service Description */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
                  <CardTitle className="text-blue-900">1. Service Description</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 text-lg">
                    We provide international courier and logistics services in partnership with certified shipping providers. 
                    You agree to use the service for lawful purposes only.
                  </p>
                </CardContent>
              </Card>

              {/* Shipment Limitations */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50 border-b">
                  <CardTitle className="text-red-900">2. Shipment Limitations</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">We do not ship restricted or prohibited items (e.g., explosives, narcotics, perishable goods unless agreed).</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Shipments are subject to inspection and customs clearance by government authorities.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Pricing & Payments */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
                  <CardTitle className="text-green-900">3. Pricing & Payments</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">All prices are in INR/USD and are subject to change without prior notice.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Payments must be completed before the shipment is dispatched.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Delivery Timelines */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b">
                  <CardTitle className="text-orange-900">4. Delivery Timelines</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 text-lg">
                    Delivery estimates are provided by our courier partners and may vary due to customs, weather, 
                    or operational delays. We are not liable for delays beyond our control.
                  </p>
                </CardContent>
              </Card>

              {/* Liability & Insurance */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-violet-50 border-b">
                  <CardTitle className="text-purple-900">5. Liability & Insurance</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">We are not responsible for loss or damage caused by natural calamities, customs seizure, or incorrect packaging.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Optional shipment insurance is available for high-value goods.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Account Termination */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-gray-50 to-slate-50 border-b">
                  <CardTitle className="text-gray-900">6. Account Termination</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 text-lg">
                    We may suspend or terminate your account if you violate these terms or engage in fraudulent activity.
                  </p>
                </CardContent>
              </Card>

              {/* Governing Law */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50 border-b">
                  <CardTitle className="text-teal-900">7. Governing Law</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 text-lg">
                    These Terms are governed by the laws of India. Any dispute shall be subject to the jurisdiction 
                    of courts in Hyderabad, Telangana.
                  </p>
                </CardContent>
              </Card>

              {/* Contact Us */}
              <Card className="bg-white shadow-xl border-0">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
                  <CardTitle className="flex items-center gap-3">
                    <Mail className="h-6 w-6" />
                    Contact Us
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-600 mb-4">For questions regarding these Terms, contact:</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="bg-green-100 p-2 rounded-full">
                        <Mail className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-gray-600">Email: <a href="mailto:vamsienterprises999@gmail.com" className="text-blue-600 hover:underline font-medium">vamsienterprises999@gmail.com</a></p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="bg-orange-100 p-2 rounded-full">
                        <Phone className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="text-gray-600">Phone: <a href="tel:+919290675347" className="font-medium hover:text-blue-600 transition-colors">+91 92906 75347</a></p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}; 