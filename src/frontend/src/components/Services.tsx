import { Scissors, Sparkles, Wind } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Services = () => {
  const services = [
    {
      title: 'Classic Cuts & Fades',
      description: 'Expert precision cuts, modern fades, and timeless styles. From business professional to edgy contemporary, our master barbers craft the perfect look for every man.',
      image: '/assets/generated/service-styling.dim_800x600.png',
      icon: Scissors
    },
    {
      title: 'Beard Grooming & Shaves',
      description: 'Traditional hot towel shaves, beard sculpting, and grooming services. Experience the luxury of a straight razor shave and expert beard maintenance.',
      image: '/assets/generated/service-coloring.dim_800x600.png',
      icon: Wind
    },
    {
      title: 'Hair & Scalp Treatments',
      description: 'Premium treatments designed for men. Scalp therapy, conditioning treatments, and specialized care to keep your hair healthy, strong, and looking its best.',
      image: '/assets/generated/service-treatment.dim_800x600.png',
      icon: Sparkles
    }
  ];

  return (
    <div className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6">
            Our Services
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Discover our comprehensive range of men's grooming services, from classic barbering to modern styling techniques, all tailored for the discerning gentleman.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group overflow-hidden border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/90 backdrop-blur-sm mb-2">
                      <Icon className="h-6 w-6 text-accent-foreground" />
                    </div>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl font-serif">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Services;
