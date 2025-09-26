import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Mitchell",
      title: "Wedding Planner",
      company: "Elite Events Co.",
      rating: 5,
      text: "Lits Event Support transformed our client's wedding into a magical experience. Their attention to detail and professional equipment made all the difference. The sound quality was crystal clear throughout the 8-hour event.",
      eventType: "Wedding",
      guestCount: "200 guests",
      avatar: "SM"
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      title: "Corporate Events Manager",
      company: "TechCorp Solutions",
      rating: 5,
      text: "Outstanding service from start to finish. Their team arrived early, set up seamlessly, and provided on-site support throughout our product launch. The staging and lighting created the perfect professional atmosphere.",
      eventType: "Product Launch",
      guestCount: "350 guests",
      avatar: "MR"
    },
    {
      id: 3,
      name: "Jennifer Chen",
      title: "Event Coordinator",
      company: "City Festival Committee",
      rating: 5,
      text: "Working with Lits for our annual festival was incredible. They handled our complex audio needs across multiple stages and their backup equipment saved us when weather became an issue. True professionals!",
      eventType: "Music Festival",
      guestCount: "2,000 guests",
      avatar: "JC"
    },
    {
      id: 4,
      name: "David Thompson",
      title: "Birthday Party Host",
      company: "Private Client",
      rating: 5,
      text: "Made my daughter's sweet 16 absolutely perfect! The team was patient with our changes and the final setup exceeded our expectations. The lighting created an amazing ambiance that made the photos incredible.",
      eventType: "Sweet 16",
      guestCount: "80 guests",
      avatar: "DT"
    },
    {
      id: 5,
      name: "Amanda Foster",
      title: "Non-Profit Director",
      company: "Community Outreach",
      rating: 5,
      text: "Lits provided exceptional value for our charity gala. They worked within our budget constraints while still delivering premium quality equipment and service. The event raised 40% more than previous years!",
      eventType: "Charity Gala",
      guestCount: "300 guests",
      avatar: "AF"
    },
    {
      id: 6,
      name: "Robert Kim",
      title: "University Events",
      company: "State University",
      rating: 5,
      text: "Reliable partner for all our graduation ceremonies and campus events. Their team understands the unique challenges of outdoor university events and always delivers flawless audio coverage.",
      eventType: "Graduation",
      guestCount: "1,500 guests",
      avatar: "RK"
    }
  ];

  const stats = [
    { number: "1,000+", label: "Events Completed", description: "Successfully delivered" },
    { number: "98%", label: "Client Satisfaction", description: "5-star ratings" },
    { number: "24/7", label: "Event Support", description: "Always available" },
    { number: "500K+", label: "Guests Served", description: "Memorable experiences" }
  ];

  return (
    <section className="py-20 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Trusted by Event
            <span className="text-primary block">Professionals</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join hundreds of satisfied clients who choose Lits Event Support for their 
            most important celebrations and corporate gatherings.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-lg font-semibold text-foreground mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="group hover:shadow-card transition-all duration-300 hover:-translate-y-1 bg-card border-border hover:border-border-hover">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="flex justify-between items-start mb-4">
                  <Quote className="w-8 h-8 text-primary opacity-50" />
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Text */}
                <p className="text-card-foreground leading-relaxed mb-6 text-sm">
                  "{testimonial.text}"
                </p>

                {/* Client Info */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-card-foreground text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-muted-foreground text-xs">
                      {testimonial.title}
                    </div>
                    <div className="text-muted-foreground text-xs">
                      {testimonial.company}
                    </div>
                  </div>
                </div>

                {/* Event Details */}
                <div className="flex gap-2 mt-4">
                  <Badge variant="secondary" className="text-xs">
                    {testimonial.eventType}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {testimonial.guestCount}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-hero rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Create Your Success Story?
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join our growing list of satisfied clients and experience the Lits difference. 
              Professional equipment, expert service, unforgettable events.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary hover:bg-primary-dark text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 shadow-orange">
                Start Planning Your Event
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-secondary px-8 py-4 rounded-lg font-semibold text-lg transition-all">
                View Our Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;