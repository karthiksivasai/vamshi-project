import { useState, useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import * as Sentry from "@sentry/react";
import { 
  Home, 
  Phone, 
  RefreshCw, 
  AlertTriangle, 
  Wifi, 
  WifiOff, 
  MapPin,
  Package,
  ArrowLeft,
  ExternalLink,
  Shield,
  Clock
} from "lucide-react";

interface ErrorState {
  type: '404' | 'network' | 'offline' | 'general' | 'js-error';
  title: string;
  message: string;
  icon: React.ComponentType<any>;
  actions: Array<{
    label: string;
    action: () => void;
    variant: 'default' | 'secondary' | 'outline';
    icon: React.ComponentType<any>;
  }>;
  errorCode?: string;
}

const ErrorPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [errorState, setErrorState] = useState<ErrorState | null>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [errorId, setErrorId] = useState<string | null>(null);

  useEffect(() => {
    // Log the error for debugging and Sentry
    const errorInfo = {
      pathname: location.pathname,
      search: location.search,
      hash: location.hash,
      userAgent: navigator.userAgent,
      online: navigator.onLine,
      timestamp: new Date().toISOString()
    };

    console.error("Error: User encountered an issue:", errorInfo);

    // Send to Sentry
    Sentry.captureMessage("User encountered error page", {
      level: "error",
      tags: {
        errorType: "user_navigation_error",
        pathname: location.pathname
      },
      extra: errorInfo
    });

    // Generate error ID for user reference
    setErrorId(`ERR-${Date.now().toString(36).toUpperCase()}`);

    // Determine error type based on context
    let errorType: ErrorState['type'] = '404';
    
    // Check if it's a 404 (non-existent route)
    if (location.pathname !== '/error' && !isValidRoute(location.pathname)) {
      errorType = '404';
    }
    
    // Check network status
    if (!navigator.onLine) {
      errorType = 'offline';
    }

    setErrorState(getErrorConfig(errorType, location.pathname));
  }, [location.pathname, isOnline]);

  // Network status monitoring
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      if (errorState?.type === 'offline') {
        // Auto-refresh when coming back online
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      }
    };
    
    const handleOffline = () => {
      setIsOnline(false);
      if (errorState?.type !== 'offline') {
        setErrorState(getErrorConfig('offline', location.pathname));
      }
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [errorState, location.pathname]);

  // Check if route is valid (basic validation)
  const isValidRoute = (path: string) => {
    const validRoutes = [
      '/', '/about', '/services', '/tracking', '/contact', '/faq',
      '/privacy-policy', '/terms-of-service', '/shipping-policy'
    ];
    return validRoutes.includes(path);
  };

  // Get error configuration based on type
  const getErrorConfig = (type: ErrorState['type'], path: string): ErrorState => {
    switch (type) {
      case '404':
        return {
          type: '404',
          title: "Oops! We couldn't find that page.",
          message: `The page "${path}" doesn't exist or may have been moved. Please check the URL and try again.`,
          icon: MapPin,
          errorCode: '404',
          actions: [
            {
              label: "Go Home",
              action: () => navigate('/'),
              variant: 'default' as const,
              icon: Home
            },
            {
              label: "Contact Support",
              action: () => navigate('/contact'),
              variant: 'outline' as const,
              icon: Phone
            }
          ]
        };

      case 'offline':
        return {
          type: 'offline',
          title: "No internet connection detected",
          message: "Please check your network connection and try again. We'll automatically refresh when you're back online.",
          icon: WifiOff,
          errorCode: 'OFFLINE',
          actions: [
            {
              label: "Try Again",
              action: () => window.location.reload(),
              variant: 'default' as const,
              icon: RefreshCw
            },
            {
              label: "Go Home",
              action: () => navigate('/'),
              variant: 'outline' as const,
              icon: Home
            }
          ]
        };

      case 'network':
        return {
          type: 'network',
          title: "Network Error",
          message: "We're having trouble connecting to our servers. Please check your connection and try again.",
          icon: Wifi,
          errorCode: 'NETWORK',
          actions: [
            {
              label: "Try Again",
              action: () => window.location.reload(),
              variant: 'default' as const,
              icon: RefreshCw
            },
            {
              label: "Contact Support",
              action: () => navigate('/contact'),
              variant: 'outline' as const,
              icon: Phone
            }
          ]
        };

      case 'js-error':
        return {
          type: 'js-error',
          title: "Something went wrong on our side",
          message: "We're working to fix this issue. Please try refreshing the page or contact our support team.",
          icon: AlertTriangle,
          errorCode: 'JS_ERROR',
          actions: [
            {
              label: "Refresh Page",
              action: () => window.location.reload(),
              variant: 'default' as const,
              icon: RefreshCw
            },
            {
              label: "Contact Support",
              action: () => navigate('/contact'),
              variant: 'outline' as const,
              icon: Phone
            }
          ]
        };

      default:
        return {
          type: 'general',
          title: "Something went wrong...",
          message: "An unexpected error occurred. Our team has been notified and we're working to fix it.",
          icon: AlertTriangle,
          errorCode: 'UNKNOWN',
          actions: [
            {
              label: "Go Home",
              action: () => navigate('/'),
              variant: 'default' as const,
              icon: Home
            },
            {
              label: "Contact Support",
              action: () => navigate('/contact'),
              variant: 'outline' as const,
              icon: Phone
            }
          ]
        };
    }
  };

  if (!errorState) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
        <Footer />
      </div>
    );
  }

  const ErrorIcon = errorState.icon;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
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
                <div className="bg-white/20 backdrop-blur-md rounded-full p-4 border border-white/25 animate-pulse">
                  <ErrorIcon className="h-12 w-12 text-yellow-300" />
                </div>
              </div>
              
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 text-sm px-4 py-2">
                {errorState.errorCode || 'Error'}
              </Badge>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                {errorState.title}
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                {errorState.message}
              </p>
            </div>
          </div>
        </section>

        {/* Error Details Section */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-8">
              
              {/* Error Information Card */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50 border-b">
                  <CardTitle className="text-red-900 flex items-center gap-3">
                    <AlertTriangle className="h-6 w-6" />
                    Error Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <span className="font-semibold text-gray-900">Error Type:</span> 
                        <span className="text-gray-700 ml-2 capitalize">{errorState.type}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <span className="font-semibold text-gray-900">Page:</span> 
                        <span className="text-gray-700 ml-2 font-mono text-sm">{location.pathname}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <span className="font-semibold text-gray-900">Network Status:</span> 
                        <span className={`ml-2 ${isOnline ? 'text-green-600' : 'text-red-600'}`}>
                          {isOnline ? 'Online' : 'Offline'}
                        </span>
                      </div>
                    </div>
                    {errorId && (
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                        <div>
                          <span className="font-semibold text-gray-900">Error ID:</span> 
                          <span className="text-gray-700 ml-2 font-mono text-sm">{errorId}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
                  <CardTitle className="text-blue-900 flex items-center gap-3">
                    <Package className="h-6 w-6" />
                    What would you like to do?
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    {errorState.actions.map((action, index) => {
                      const ActionIcon = action.icon;
                      return (
                        <Button
                          key={index}
                          variant={action.variant}
                          size="lg"
                          onClick={action.action}
                          className="flex items-center gap-2"
                        >
                          <ActionIcon className="h-4 w-4" />
                          {action.label}
                        </Button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Links */}
              <Card className="bg-white shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
                  <CardTitle className="text-green-900 flex items-center gap-3">
                    <Home className="h-6 w-6" />
                    Quick Navigation
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-3 gap-4">
                    <Link to="/" className="group">
                      <div className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:shadow-md transition-all duration-300 group-hover:-translate-y-1">
                        <Home className="h-8 w-8 text-primary mb-2" />
                        <h3 className="font-semibold text-gray-900 mb-1">Home</h3>
                        <p className="text-sm text-gray-600">Return to homepage</p>
                      </div>
                    </Link>
                    
                    <Link to="/services" className="group">
                      <div className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:shadow-md transition-all duration-300 group-hover:-translate-y-1">
                        <Package className="h-8 w-8 text-primary mb-2" />
                        <h3 className="font-semibold text-gray-900 mb-1">Services</h3>
                        <p className="text-sm text-gray-600">View our services</p>
                      </div>
                    </Link>
                    
                    <Link to="/contact" className="group">
                      <div className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:shadow-md transition-all duration-300 group-hover:-translate-y-1">
                        <Phone className="h-8 w-8 text-primary mb-2" />
                        <h3 className="font-semibold text-gray-900 mb-1">Contact</h3>
                        <p className="text-sm text-gray-600">Get in touch with us</p>
                      </div>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Help Section */}
              <Card className="bg-white shadow-xl border-0">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
                  <CardTitle className="flex items-center gap-3">
                    <Shield className="h-6 w-6" />
                    Need Help?
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-600 mb-4">
                    If you continue to experience issues, our support team is here to help.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="bg-green-100 p-2 rounded-full">
                        <Phone className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-gray-600">Phone: <a href="tel:+919290675347" className="font-medium hover:text-blue-600 transition-colors">+91 92906 75347</a></p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <ExternalLink className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-gray-600">Email: <a href="mailto:vamsienterprises999@gmail.com" className="text-blue-600 hover:underline font-medium">vamsienterprises999@gmail.com</a></p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="bg-orange-100 p-2 rounded-full">
                        <Clock className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="text-gray-600">Support Hours: <span className="font-medium">24/7</span></p>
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

export default ErrorPage; 