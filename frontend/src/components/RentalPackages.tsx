import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Crown, Award } from "lucide-react";

const RentalPackages = () => {
  const packages = [
    {
      id: 1,
      name: "Essential Events",
      icon: Star,
      price: "$799",
      duration: "per day",
      description: "Perfect for intimate gatherings and small celebrations",
      features: [
        "Sound system for up to 50 guests",
        "Basic lighting package",
        "2 wireless microphones",
        "Standard setup & breakdown",
        "4-hour rental period",
        "Basic technical support"
      ],
      popular: false,
      guestCount: "Up to 50 guests",
      category: "starter"
    },
    {
      id: 2,
      name: "Premium Celebrations",
      icon: Crown,
      price: "$1,499",
      duration: "per day",
      description: "Comprehensive package for weddings and corporate events",
      features: [
        "Professional sound system for 150 guests",
        "Premium lighting with color options",
        "4 wireless microphones + handheld",
        "Professional DJ booth setup",
        "8-hour rental period",
        "Dedicated technician on-site",
        "Backup equipment included",
        "Custom lighting programming"
      ],
      popular: true,
      guestCount: "Up to 150 guests",
      category: "premium"
    },
    {
      id: 3,
      name: "Luxury Productions",
      icon: Award,
      price: "$2,899",
      duration: "per day",
      description: "Full-service production for large-scale events and festivals",
      features: [
        "Concert-grade sound system",
        "Advanced lighting with effects",
        "Professional staging platform",
        "8+ wireless microphones",
        "12-hour rental period",
        "Full production crew",
        "Live sound engineer",
        "Custom stage design",
        "Video projection ready",
        "Emergency backup systems"
      ],
      popular: false,
      guestCount: "300+ guests",
      category: "luxury"
    }
  ];

  const getCardClasses = (category: string, popular: boolean) => {
    const baseClasses = "relative group hover:shadow-elegant transition-all duration-300 hover:-translate-y-1";
    
    if (popular) {
      return `${baseClasses} border-primary shadow-orange scale-105`;
    }
    
    if (category === "luxury") {
      return `${baseClasses} border-muted-dark`;
    }
    
    return `${baseClasses} border-border`;
  };

  const getButtonVariant = (category: string, popular: boolean) => {
    if (popular) return "premium";
    if (category === "luxury") return "secondary";
    return "outline";
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Complete Event
            <span className="text-primary block">Rental Packages</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Save time and money with our carefully curated packages designed for different 
            event sizes and requirements. All packages include professional setup and support.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {packages.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <Card key={pkg.id} className={getCardClasses(pkg.category, pkg.popular)}>
                {/* Popular Badge */}
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-6 py-2 text-sm font-bold shadow-orange">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                      pkg.popular ? 'bg-primary text-primary-foreground' : 
                      pkg.category === 'luxury' ? 'bg-secondary text-secondary-foreground' : 
                      'bg-accent text-accent-foreground'
                    }`}>
                      <Icon className="w-8 h-8" />
                    </div>
                  </div>
                  
                  <CardTitle className="text-2xl font-bold text-card-foreground mb-2">
                    {pkg.name}
                  </CardTitle>
                  
                  <div className="text-center mb-4">
                    <span className="text-4xl font-bold text-primary">{pkg.price}</span>
                    <span className="text-muted-foreground ml-2">{pkg.duration}</span>
                  </div>
                  
                  <p className="text-muted-foreground mb-2">{pkg.description}</p>
                  <Badge variant="secondary" className="text-xs">
                    {pkg.guestCount}
                  </Badge>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    size="lg" 
                    variant={getButtonVariant(pkg.category, pkg.popular)}
                    className="w-full text-base py-6"
                  >
                    {pkg.popular ? "Get Started Today" : "Choose Package"}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center mt-4">
                    Free consultation included • Customization available
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-accent rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-accent-foreground mb-4">
              Need a Custom Package?
            </h3>
            <p className="text-accent-foreground/80 mb-6 leading-relaxed">
              Every event is unique. Our team can create a custom package tailored to your specific 
              requirements, venue, and budget. Get a personalized quote in under 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="default" className="px-8">
                Request Custom Quote
              </Button>
              <Button size="lg" variant="outline" className="px-8">
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RentalPackages;