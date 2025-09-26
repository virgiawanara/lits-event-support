import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Shield, Award, Users, Headphones } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    guestCount: "",
    location: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Thank you for your inquiry! We'll contact you within 2 hours with a detailed quote.");
    console.log("Form submitted:", formData);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      info: "(555) 123-4567",
      detail: "24/7 Emergency Support",
      action: "tel:+15551234567"
    },
    {
      icon: Mail,
      title: "Email Us",
      info: "hello@litsevent.com",
      detail: "Response within 2 hours",
      action: "mailto:hello@litsevent.com"
    },
    {
      icon: MapPin,
      title: "Service Area",
      info: "Greater Metro Area",
      detail: "50-mile delivery radius",
      action: null
    },
    {
      icon: Clock,
      title: "Business Hours",
      info: "Mon-Sun 7AM-10PM",
      detail: "Emergency support 24/7",
      action: null
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Fully Insured",
      description: "Comprehensive liability coverage for all events"
    },
    {
      icon: Award,
      title: "Certified Team",
      description: "Professional technicians with industry certifications"
    },
    {
      icon: Users,
      title: "Event Support",
      description: "On-site technical support throughout your event"
    },
    {
      icon: Headphones,
      title: "24/7 Availability",
      description: "Emergency support and last-minute bookings"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Ready to Plan Your
            <span className="text-primary block">Perfect Event?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get a personalized quote in under 24 hours. Our team of event specialists 
            is ready to help you create an unforgettable experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="text-2xl text-center">
                Get Your Custom Quote
              </CardTitle>
              <p className="text-muted-foreground text-center">
                Fill out the form below and we'll get back to you with a detailed quote
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Full Name *
                    </label>
                    <Input
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Email Address *
                    </label>
                    <Input
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Phone Number
                    </label>
                    <Input
                      type="tel"
                      placeholder="(555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Event Type *
                    </label>
                    <Select value={formData.eventType} onValueChange={(value) => handleChange("eventType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select event type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="wedding">Wedding</SelectItem>
                        <SelectItem value="corporate">Corporate Event</SelectItem>
                        <SelectItem value="birthday">Birthday Party</SelectItem>
                        <SelectItem value="festival">Festival</SelectItem>
                        <SelectItem value="graduation">Graduation</SelectItem>
                        <SelectItem value="charity">Charity Event</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Event Date
                    </label>
                    <Input
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => handleChange("eventDate", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Expected Guests
                    </label>
                    <Input
                      type="number"
                      placeholder="Number of guests"
                      value={formData.guestCount}
                      onChange={(e) => handleChange("guestCount", e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    Event Location
                  </label>
                  <Input
                    placeholder="City, venue name, or address"
                    value={formData.location}
                    onChange={(e) => handleChange("location", e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    Additional Details
                  </label>
                  <Textarea
                    placeholder="Tell us about your event requirements, special needs, or any questions you have..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full text-lg py-6">
                  Get My Custom Quote
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to receive communications from Lits Event Support. 
                  We respect your privacy and will never share your information.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info & Features */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((contact, index) => {
                const Icon = contact.icon;
                const content = (
                  <Card key={index} className="text-center hover:shadow-card transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-semibold text-card-foreground mb-1">
                        {contact.title}
                      </h3>
                      <p className="text-primary font-medium mb-1">
                        {contact.info}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {contact.detail}
                      </p>
                    </CardContent>
                  </Card>
                );

                return contact.action ? (
                  <a key={index} href={contact.action}>
                    {content}
                  </a>
                ) : content;
              })}
            </div>

            {/* Features */}
            <Card className="bg-gradient-card shadow-elegant">
              <CardHeader>
                <CardTitle className="text-xl text-center">
                  Why Choose Lits Event Support?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <div key={index} className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-card-foreground mb-1">
                            {feature.title}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6 text-center">
                <Phone className="w-8 h-8 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">
                  Need Immediate Assistance?
                </h3>
                <p className="mb-4 opacity-90">
                  Emergency support available 24/7 for urgent event needs
                </p>
                <a 
                  href="tel:+15551234567" 
                  className="inline-block bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Call Now: (555) 123-4567
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;