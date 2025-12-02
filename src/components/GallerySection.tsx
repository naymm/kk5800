import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import heroImage from "@/assets/hero-urbanization.jpg";

// IMAGENS DO PROJECTO
import img1 from "@/assets/img-projecto/1.webp";
import img2 from "@/assets/img-projecto/2.webp";
import img3 from "@/assets/img-projecto/3.webp";
import img4 from "@/assets/img-projecto/4.webp";
import img5 from "@/assets/img-projecto/5.webp";
import img6 from "@/assets/img-projecto/6.webp";
import img7 from "@/assets/img-projecto/7.webp";
import img8 from "@/assets/img-projecto/8.webp";
import img9 from "@/assets/img-projecto/9.webp";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const galleryImages = [
  {
    src: img1,
    
  },
  {
    src: img2,
    
  },
  {
    src: img3,
    
  },
  {
    src: img4,
    
  },
  {
    src: img5,
    
  },
  {
    src: img6,
    
  },
  {
    src: img7,
    
  },
  {
    src: img8,
    
  },
  {
    src: img9,
    
  }
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);

  const goToPrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  const goToNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === galleryImages.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <section id="galeria" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent uppercase tracking-widest text-sm font-medium">
            Conheça o Projeto
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-4 mb-6">
            Galeria de Imagens
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore as imagens do empreendimento e visualize o seu futuro lar
          </p>
        </motion.div>

        <div className="px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 3000,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent>
              {galleryImages.map((image, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group relative aspect-[4/3] overflow-hidden rounded-xl cursor-pointer"
                    onClick={() => openLightbox(index)}
                  >
                    <img
                      src={image.src}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h3 className="text-foreground font-display text-xl font-semibold">
                        </h3>
                      </div>
                    </div>
                    <div className="absolute inset-0 border-2 border-accent/0 group-hover:border-accent/50 rounded-xl transition-colors duration-300" />
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 text-foreground/70 hover:text-foreground transition-colors z-10"
              >
                <X size={32} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToPrevious();
                }}
                className="absolute left-4 md:left-8 text-foreground/70 hover:text-accent transition-colors z-10 p-2 rounded-full bg-secondary/50 hover:bg-secondary"
              >
                <ChevronLeft size={32} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToNext();
                }}
                className="absolute right-4 md:right-8 text-foreground/70 hover:text-accent transition-colors z-10 p-2 rounded-full bg-secondary/50 hover:bg-secondary"
              >
                <ChevronRight size={32} />
              </button>

              <motion.div
                key={selectedImage}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="max-w-5xl max-h-[80vh] w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={galleryImages[selectedImage].src}
                  className="w-full h-full object-contain rounded-lg"
                />
                <div className="text-center mt-4">
                  <h3 className="text-foreground font-display text-2xl font-semibold">
                  </h3>
                  <p className="text-muted-foreground mt-2">
                    {selectedImage + 1} / {galleryImages.length}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default GallerySection;
