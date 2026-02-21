import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SiFacebook, SiInstagram, SiX } from 'react-icons/si';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      content: '123 Beauty Boulevard, Style District, NY 10001',
      link: 'https://maps.google.com'
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: '(123) 456-7890',
      link: 'tel:+1234567890'
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: 'hello@lightlooksmart.com',
      link: 'mailto:hello@lightlooksmart.com'
    },
    {
      icon: Clock,
      title: 'Hours',
      content: 'Mon-Fri: 9AM-8PM, Sat: 9AM-6PM, Sun: 10AM-5PM',
      link: null
    }
  ];

  const socialLinks = [
    { icon: SiFacebook, label: 'Facebook', url: 'https://facebook.com' },
    { icon: SiInstagram, label: 'Instagram', url: 'https://instagram.com' },
    { icon: SiX, label: 'X (Twitter)', url: 'https://twitter.com' }
  ];

  return (
    <div className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6">
              Get In Touch
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Visit us for a premium grooming experience. Walk-ins welcome, or give us a call to check availability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card key={index} className="border-border/50 hover:border-accent/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-accent" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2">{info.title}</h3>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="text-muted-foreground hover:text-accent transition-colors"
                            target={info.link.startsWith('http') ? '_blank' : undefined}
                            rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                          >
                            {info.content}
                          </a>
                        ) : (
                          <p className="text-muted-foreground">{info.content}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-serif font-bold mb-6">Follow Us</h3>
            <div className="flex justify-center gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <Button
                    key={index}
                    variant="outline"
                    size="icon"
                    className="w-12 h-12 rounded-full border-border/50 hover:border-accent hover:bg-accent/10"
                    asChild
                  >
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
