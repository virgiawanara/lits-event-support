import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Volume2, Lightbulb, Home, Utensils, Camera, Star } from "lucide-react";
import soundEquipment from "@/assets/sound-equipment.jpg";
import tentSetup from "@/assets/tent-setup.jpg";
import lightingEquipment from "@/assets/lighting-equipment.jpg";

const EquipmentShowcase = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Equipment", icon: Star },
    { id: "sound", name: "Sound Systems", icon: Volume2 },
    { id: "lighting", name: "Lighting", icon: Lightbulb },
    { id: "tents", name: "Tents & Canopies", icon: Home },
    { id: "furniture", name: "Tables & Seating", icon: Utensils },
    { id: "staging", name: "Staging & AV", icon: Camera },
  ];

  const equipment = [
    {
      id: 1,
      category: "sound",
      name: "Professional Sound System",
      description: "High-quality speakers, mixers, and microphones for crystal-clear audio",
      image: soundEquipment,
      price: "Starting at $150/day",
      features: ["Wireless Microphones", "Professional Mixers", "High-Power Speakers"],
      popular: true,
    },
    {
      id: 2,
      category: "tents",
      name: "Premium Event Tents",
      description: "Weather-resistant tents in various sizes for any outdoor event",
      image: tentSetup,
      price: "Starting at $200/day",
      features: ["Multiple Sizes", "Weather Resistant", "Professional Setup"],
      popular: true,
    },
    {
      id: 3,
      category: "lighting",
      name: "Stage & Ambient Lighting",
      description: "Create the perfect atmosphere with professional lighting solutions",
      image: lightingEquipment,
      price: "Starting at $100/day",
      features: ["LED Technology", "Color Changing", "Wireless Control"],
      popular: false,
    },
    {
      id: 4,
      category: "furniture",
      name: "Tables & Seating Sets",
      description: "Elegant furniture options for weddings, corporate events, and parties",
      image: tentSetup,
      price: "Starting at $8/piece",
      features: ["Various Styles", "Clean & Sanitized", "Setup Included"],
      popular: true,
    },
    {
      id: 5,
      category: "staging",
      name: "Professional Staging",
      description: "Modular staging systems for presentations, performances, and displays",
      image: lightingEquipment,
      price: "Starting at $300/day",
      features: ["Modular Design", "Professional Assembly", "Safety Certified"],
      popular: false,
    },
    {
      id: 6,
      category: "sound",
      name: "Wireless Audio Solutions",
      description: "Cutting-edge wireless audio systems for seamless event coverage",
      image: soundEquipment,
      price: "Starting at $120/day",
      features: ["Extended Range", "Crystal Clear Audio", "Easy Setup"],
      popular: false,
    },
  ];

  const filteredEquipment = activeCategory === "all" 
    ? equipment 
    : equipment.filter(item => item.category === activeCategory);

  return (
    <section className="py-20 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Professional Equipment
            <span className="text-primary block">For Every Event</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From intimate gatherings to large-scale productions, we have the premium equipment 
            and expertise to make your event unforgettable.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className="flex items-center gap-2 px-6 py-3"
              >
                <Icon className="w-4 h-4" />
                {category.name}
              </Button>
            );
          })}
        </div>

        {/* Equipment Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEquipment.map((item) => (
            <Card 
              key={item.id} 
              className="group cursor-pointer hover:shadow-card transition-all duration-300 hover:-translate-y-2 border-border hover:border-border-hover"
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.popular && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                    <Star className="w-3 h-3 mr-1" />
                    Popular
                  </Badge>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors">
                  {item.name}
                </CardTitle>
                <p className="text-muted-foreground">
                  {item.description}
                </p>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {item.features.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">
                      {item.price}
                    </span>
                    <Button size="sm" variant="outline" className="hover:bg-primary hover:text-primary-foreground">
                      Get Quote
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Need Something Specific?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Can't find exactly what you're looking for? Our equipment specialists can source 
            custom solutions for any event requirement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="px-8">
              Request Custom Quote
            </Button>
            <Button size="lg" variant="outline" className="px-8">
              View Full Catalog
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EquipmentShowcase;