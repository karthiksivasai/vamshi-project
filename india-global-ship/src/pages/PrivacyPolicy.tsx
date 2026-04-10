import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Mail, Phone, FileText } from "lucide-react";

export const PrivacyPolicy = () => {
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
                  <Shield className="h-12 w-12 text-yellow-300" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Privacy Policy
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Your privacy and data security are our top priorities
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
                    Vamshi International ("we", "our", or "us") is committed to protecting your privacy. 
                    This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                    when you visit our website or use our services.
                  </p>
                </CardContent>
              </Card>

              {/* Information We Collect */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
                  <CardTitle className="text-blue-900">Information We Collect</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <span className="font-semibold text-gray-900">Personal Information:</span> 
                        <span className="text-gray-700"> Name, email, phone number, address, and shipment details.</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <span className="font-semibold text-gray-900">Tracking Data:</span> 
                        <span className="text-gray-700"> IP address, browser type, device info, and browsing behavior.</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <span className="font-semibold text-gray-900">Payment Data:</span> 
                        <span className="text-gray-700"> We use secure third-party gateways (e.g., Razorpay, Stripe) for transactions. We do not store payment card information.</span>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* How We Use Information */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
                  <CardTitle className="text-green-900">How We Use Your Information</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">To process shipments and provide updates.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">To respond to inquiries and provide customer support.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">To improve our website and services.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Sharing Information */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b">
                  <CardTitle className="text-orange-900">Sharing Your Information</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 mb-4">We may share your information with:</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Trusted <strong>courier partners</strong> (e.g., FedEx, DHL, Aramex) for shipment processing.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Legal authorities if required by law.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Data Protection */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-violet-50 border-b">
                  <CardTitle className="text-purple-900">Data Protection</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 text-lg">
                    We implement industry-standard SSL encryption and access control to protect your data.
                  </p>
                </CardContent>
              </Card>

              {/* Your Rights */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50 border-b">
                  <CardTitle className="text-teal-900">Your Rights</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 text-lg">
                    You may request access, correction, or deletion of your personal data by contacting us at 
                                            <a href="mailto:vamsienterprises999@gmail.com" className="text-blue-600 hover:underline font-medium ml-1">
                          vamsienterprises999@gmail.com
                        </a>.
                  </p>
                </CardContent>
              </Card>

              {/* Third-Party Services */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-gray-50 to-slate-50 border-b">
                  <CardTitle className="text-gray-900">Third-Party Services</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 text-lg">
                    Our website may link to third-party platforms. We are not responsible for their privacy practices.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-xl border-0">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
                  <CardTitle className="flex items-center gap-3">
                    <Mail className="h-6 w-6" />
                    Contact Us
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-600 mb-4">If you have any questions regarding this policy, please contact:</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <FileText className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Vamshi International</p>
                      </div>
                    </div>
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