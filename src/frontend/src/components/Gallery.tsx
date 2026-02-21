import { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: '/assets/generated/gallery-balayage.dim_600x800.png',
      alt: 'Beautiful balayage hair transformation',
      title: 'Balayage Perfection'
    },
    {
      src: '/assets/generated/gallery-haircut.dim_600x800.png',
      alt: 'Modern haircut styling',
      title: 'Modern Cut'
    },
    {
      src: '/assets/generated/gallery-updo.dim_600x800.png',
      alt: 'Elegant updo hairstyle',
      title: 'Elegant Updo'
    },
    {
      src: '/assets/generated/gallery-color.dim_600x800.png',
      alt: 'Vibrant hair color transformation',
      title: 'Color Transformation'
    },
    {
      src: '/assets/generated/salon-interior.dim_800x600.png',
      alt: 'Modern salon interior',
      title: 'Our Salon',
      wide: true
    }
  ];

  return (
    <div className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6">
            Our Work
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Explore our portfolio of stunning transformations and see the artistry that defines Light Look Smart Salon.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {galleryImages.map((image, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <div
                  className={`group relative overflow-hidden rounded-lg cursor-pointer ${
                    image.wide ? 'sm:col-span-2' : ''
                  }`}
                  onClick={() => setSelectedImage(image.src)}
                >
                  <div className="relative aspect-[3/4] sm:aspect-square overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white font-semibold text-lg">{image.title}</p>
                    </div>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl p-0 bg-transparent border-0">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-auto rounded-lg"
                />
              </DialogContent>
            </Dialog>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Follow us on social media to see more of our latest work and styling inspiration
          </p>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
