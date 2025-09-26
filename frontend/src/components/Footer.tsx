import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin,
  Clock,
  Shield,
  Award,
  Users
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Equipment Catalog", href: "#equipment" },
    { name: "Rental Packages", href: "#packages" },
    { name: "Service Areas", href: "#service-areas" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
    { name: "Get Quote", href: "#quote" },
  ];

  const services = [
    { name: "Sound Systems", href: "#sound" },
    { name: "Lighting & Effects", href: "#lighting" },
    { name: "Tents & Canopies", href: "#tents" },
    { name: "Tables & Seating", href: "#furniture" },
    { name: "Staging & AV", href: "#staging" },
    { name: "Custom Solutions", href: "#custom" },
  ];

  const eventTypes = [
    { name: "Weddings", href: "#weddings" },
    { name: "Corporate Events", href: "#corporate" },
    { name: "Birthday Parties", href: "#birthdays" },
    { name: "Festivals", href: "#festivals" },
    { name: "Graduations", href: "#graduations" },
    { name: "Charity Events", href: "#charity" },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Newsletter Section */}
      <div className="border-b border-secondary-foreground/10">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">
                Stay Updated with Event Tips & Offers
              </h3>
              <p className="text-secondary-foreground/80">
                Get exclusive insights, equipment guides, and special promotions delivered to your inbox.
              </p>
            </div>
            <div className="flex gap-4">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/60"
              />
              <Button variant="default" size="lg">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-primary mb-2">
                Lits Event Support
              </h2>
              <p className="text-secondary-foreground/80 leading-relaxed">
                Premium event equipment rental company serving the greater metro area. 
                We specialize in transforming your vision into reality with professional-grade 
                equipment and unmatched service quality.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  <a href="tel:+15551234567" className="font-medium hover:text-primary transition-colors">
                    (555) 123-4567
                  </a>
                  <p className="text-sm text-secondary-foreground/60">24/7 Emergency Support</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <div>
                  <a href="mailto:hello@litsevent.com" className="font-medium hover:text-primary transition-colors">
                    hello@litsevent.com
                  </a>
                  <p className="text-sm text-secondary-foreground/60">Response within 2 hours</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <span className="font-medium">Greater Metro Area</span>
                  <p className="text-sm text-secondary-foreground/60">50-mile delivery radius</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <span className="font-medium">Mon-Sun 7AM-10PM</span>
                  <p className="text-sm text-secondary-foreground/60">Regular business hours</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground rounded-lg flex items-center justify-center transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground rounded-lg flex items-center justify-center transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground rounded-lg flex items-center justify-center transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground rounded-lg flex items-center justify-center transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-secondary-foreground/80 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="text-secondary-foreground/80 hover:text-primary transition-colors text-sm"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Event Types */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Event Types</h4>
            <ul className="space-y-3">
              {eventTypes.map((event, index) => (
                <li key={index}>
                  <a
                    href={event.href}
                    className="text-secondary-foreground/80 hover:text-primary transition-colors text-sm"
                  >
                    {event.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 pt-8 border-t border-secondary-foreground/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <Shield className="w-8 h-8 text-primary mb-2" />
              <span className="text-sm font-semibold">Fully Insured</span>
              <span className="text-xs text-secondary-foreground/60">$2M Liability</span>
            </div>
            <div className="flex flex-col items-center">
              <Award className="w-8 h-8 text-primary mb-2" />
              <span className="text-sm font-semibold">Certified Team</span>
              <span className="text-xs text-secondary-foreground/60">Industry Certified</span>
            </div>
            <div className="flex flex-col items-center">
              <Users className="w-8 h-8 text-primary mb-2" />
              <span className="text-sm font-semibold">1000+ Events</span>
              <span className="text-xs text-secondary-foreground/60">Successfully Delivered</span>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="w-8 h-8 text-primary mb-2" />
              <span className="text-sm font-semibold">24/7 Support</span>
              <span className="text-xs text-secondary-foreground/60">Always Available</span>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-secondary-foreground/10" />

      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-secondary-foreground/60">
            © {currentYear} Lits Event Support. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#privacy" className="text-secondary-foreground/60 hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="text-secondary-foreground/60 hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#sitemap" className="text-secondary-foreground/60 hover:text-primary transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;