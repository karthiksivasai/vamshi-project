import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Truck, Mail, Phone, Package, Clock, Shield, AlertTriangle } from "lucide-react";

export const ShippingPolicy = () => {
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
                  <Truck className="h-12 w-12 text-yellow-300" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Shipping Policy
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Understanding our shipping processes and delivery standards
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
                    Vamshi International provides shipping services in partnership with third-party courier providers 
                    such as FedEx, DHL, Aramex, and others.
                  </p>
                </CardContent>
              </Card>

              {/* Shipment Processing Time */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
                  <CardTitle className="text-blue-900 flex items-center gap-3">
                    <Clock className="h-6 w-6" />
                    1. Shipment Processing Time
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Orders are processed within 1–2 business days after full payment and documentation.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Pickup may vary based on location availability.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Delivery Time Estimates */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
                  <CardTitle className="text-green-900 flex items-center gap-3">
                    <Truck className="h-6 w-6" />
                    2. Delivery Time Estimates
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <span className="font-semibold text-gray-900">India to USA:</span> 
                        <span className="text-gray-700"> 5–10 business days (standard); 3–5 days (express)</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">All transit times are provided by courier partners and are estimates only.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Serviceable Items */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b">
                  <CardTitle className="text-orange-900 flex items-center gap-3">
                    <Package className="h-6 w-6" />
                    3. Serviceable Items
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 mb-4">We specialize in non-commercial shipments such as:</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Pickles and food items (non-perishable, vacuum sealed)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Clothing, accessories</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Medicines (with valid prescription and declaration forms)</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Prohibited/Restricted Items */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50 border-b">
                  <CardTitle className="text-red-900 flex items-center gap-3">
                    <AlertTriangle className="h-6 w-6" />
                    4. Prohibited/Restricted Items
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 mb-4">Courier partners may refuse items like:</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Liquids, chemicals, flammable items</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">High-value electronics</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Unsealed food products or homemade goods not packed as per standards</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Customs and Duties */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-violet-50 border-b">
                  <CardTitle className="text-purple-900 flex items-center gap-3">
                    <Shield className="h-6 w-6" />
                    5. Customs and Duties
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Customers are responsible for any customs fees or import taxes at destination.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">We assist in documentation but are not liable for customs delays or charges.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Packaging Standards */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50 border-b">
                  <CardTitle className="text-teal-900 flex items-center gap-3">
                    <Package className="h-6 w-6" />
                    6. Packaging Standards
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">All items must be securely packed using tamper-proof packaging.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Improperly packed shipments may be refused or returned.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Shipment Tracking */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 border-b">
                  <CardTitle className="text-indigo-900 flex items-center gap-3">
                    <Truck className="h-6 w-6" />
                    7. Shipment Tracking
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 text-lg">
                    You can track your package using the tracking number via our 
                    <a href="/tracking" className="text-blue-600 hover:underline font-medium ml-1">Track Package</a> page.
                  </p>
                </CardContent>
              </Card>

              {/* Lost/Damaged Shipments */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-gray-50 to-slate-50 border-b">
                  <CardTitle className="text-gray-900 flex items-center gap-3">
                    <Shield className="h-6 w-6" />
                    8. Lost/Damaged Shipments
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-gray-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">We recommend opting for insurance coverage.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-gray-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Any claims for lost/damaged items must be filed within 7 days of delivery failure.</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Contact Us */}
              <Card className="bg-white shadow-xl border-0">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
                  <CardTitle className="flex items-center gap-3">
                    <Mail className="h-6 w-6" />
                    Questions?
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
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