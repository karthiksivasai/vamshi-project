import { Link } from "react-router-dom";
import { Package, Mail, Phone, MapPin, Clock, Facebook, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-t-4 border-primary/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src="/vamshi-logo.png" 
                alt="Vamshi International Couriers" 
                className="h-14 w-auto"
              />
              <span className="font-bold text-xl text-white">Vamshi International</span>
            </div>
            <p className="text-sm text-slate-300">
              Your trusted partner for international courier services. 
              Connecting India to the world with reliable, secure, and affordable shipping solutions.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="sm" className="h-9 w-9 p-0 text-slate-300 hover:text-white hover:bg-slate-700">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-9 w-9 p-0 text-slate-300 hover:text-white hover:bg-slate-700">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-9 w-9 p-0 text-slate-300 hover:text-white hover:bg-slate-700">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-300 hover:text-white transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/tracking" className="text-slate-300 hover:text-white transition-colors">
                  Track Package
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-slate-300 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Popular Services</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-slate-300">Food & Pickle Shipping</li>
              <li className="text-slate-300">Clothing & Apparel</li>
              <li className="text-slate-300">Medicine Courier</li>
              <li className="text-slate-300">Document Delivery</li>
              <li className="text-slate-300">Excess Baggage</li>
              <li className="text-slate-300">Gift & Hampers</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Contact Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-slate-300">
                  H.No.1-8-770, SRT-32 Ground Floor,<br />
                  Opp. Old Airport Road,<br />
                  Beside Prakash Nagar, Begumpet,<br />
                  Hyderabad, Telangana 500016
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-400 flex-shrink-0" />
                <a href="tel:+919290675347" className="text-slate-300 hover:text-blue-400 transition-colors">
                  +91 92906 75347
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-400 flex-shrink-0" />
                <a href="mailto:vamsienterprises999@gmail.com" className="text-slate-300 hover:text-blue-400 transition-colors">
                  vamsienterprises999@gmail.com
                </a>
              </div>
              <div className="flex items-start space-x-2">
                <Clock className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="text-slate-300">
                  <div>Mon-Fri: 9AM-7PM</div>
                  <div>Sat: 9AM-6PM</div>
                  <div>Sun: 10AM-4PM</div>
                </div>
              </div>
            </div>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/privacy-policy" className="text-slate-300 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-slate-300 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="text-slate-300 hover:text-white transition-colors">
                  Shipping Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Branch Locations */}
        <div className="mt-12">
          <h3 className="font-semibold text-white mb-6 text-center">Our Branch Locations</h3>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 text-sm">
            <div className="text-center p-4 bg-gray-100/30 rounded-lg border border-gray-300/30 shadow-sm">
              <h4 className="font-medium text-white mb-2">Kondapur</h4>
              <p className="text-slate-300">Hyderabad, Telangana</p>
              <p className="text-blue-400 font-medium">+91 98765 43211</p>
            </div>
            <div className="text-center p-4 bg-gray-100/30 rounded-lg border border-gray-300/30 shadow-sm">
              <h4 className="font-medium text-white mb-2">Nagole</h4>
              <p className="text-slate-300">Hyderabad, Telangana</p>
              <p className="text-blue-400 font-medium">+91 98765 43212</p>
            </div>
            <div className="text-center p-4 bg-gray-100/30 rounded-lg border border-gray-300/30 shadow-sm">
              <h4 className="font-medium text-white mb-2">Guntur</h4>
              <p className="text-slate-300">Andhra Pradesh</p>
              <p className="text-blue-400 font-medium">+91 98765 43213</p>
            </div>
            <div className="text-center p-4 bg-gray-100/30 rounded-lg border border-gray-300/30 shadow-sm">
              <h4 className="font-medium text-white mb-2">Vijayawada</h4>
              <p className="text-slate-300">Andhra Pradesh</p>
              <p className="text-blue-400 font-medium">+91 98765 43214</p>
            </div>
            <div className="text-center p-4 bg-gray-100/30 rounded-lg border border-gray-300/30 shadow-sm">
              <h4 className="font-medium text-white mb-2">Bangalore</h4>
              <p className="text-slate-300">Karnataka</p>
              <p className="text-blue-400 font-medium">+91 98765 43215</p>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-slate-700" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-slate-400">
            © {currentYear} Vamshi International Couriers Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <Link to="/privacy-policy" className="text-slate-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="text-slate-400 hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/shipping-policy" className="text-slate-400 hover:text-white transition-colors">
              Shipping Policy
            </Link>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 text-center">
          <div className="flex flex-wrap justify-center items-center gap-6 text-xs text-slate-400">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>SSL Secured</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Food Safe Certified</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>ISO 9001:2015</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>99.8% Safe Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};