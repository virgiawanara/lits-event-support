import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, MapPin, Users, Clock } from "lucide-react";
import heroImage from "@/assets/hero-equipment.jpg";

const HeroSection = () => {
  const [eventType, setEventType] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [duration, setDuration] = useState("");
  const [location, setLocation] = useState("");

  const calculateQuote = () => {
    if (!eventType || !guestCount || !duration) {
      alert("Please fill in all fields for an accurate quote");
      return;
    }
    
    const basePrice = 500;
    const guestMultiplier = parseInt(guestCount) * 15;
    const durationMultiplier = parseInt(duration) * 200;
    const estimate = basePrice + guestMultiplier + durationMultiplier;
    
    alert(`Estimated Quote: $${estimate.toLocaleString()}\nOur team will contact you within 2 hours for a detailed quote!`);
  };

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Professional event equipment setup" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-80" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="text-white">
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
            Premium Event
            <span className="text-primary block">Equipment Rental</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Transform your vision into reality with professional-grade equipment, 
            expert setup, and unmatched service quality. Trusted by 1000+ event planners.
          </p>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-6 mb-8 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Fully Insured & Licensed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>24/7 Event Support</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Same-Day Delivery Available</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" variant="default" className="text-lg px-8 py-6">
              Browse Equipment
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-secondary">
              Call (555) 123-4567
            </Button>
          </div>
        </div>

        {/* Right Content - Quote Calculator */}
        <div className="bg-card/95 backdrop-blur-sm rounded-2xl p-8 shadow-elegant">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-card-foreground mb-2">
              Get Instant Quote
            </h3>
            <p className="text-muted-foreground">
              Fill out details below for immediate pricing estimate
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">
                Event Type
              </label>
              <Select value={eventType} onValueChange={setEventType}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="wedding">Wedding</SelectItem>
                  <SelectItem value="corporate">Corporate Event</SelectItem>
                  <SelectItem value="birthday">Birthday Party</SelectItem>
                  <SelectItem value="festival">Festival</SelectItem>
                  <SelectItem value="graduation">Graduation</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  <Users className="w-4 h-4 inline mr-1" />
                  Guest Count
                </label>
                <Input
                  type="number"
                  placeholder="100"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  <Clock className="w-4 h-4 inline mr-1" />
                  Duration (hours)
                </label>
                <Input
                  type="number"
                  placeholder="6"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Event Location (City)
              </label>
              <Input
                placeholder="Enter city name"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full"
              />
            </div>

            <Button 
              onClick={calculateQuote}
              size="lg" 
              className="w-full text-lg py-6 shadow-orange"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Get Instant Quote
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              No commitment required • Response within 2 hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;