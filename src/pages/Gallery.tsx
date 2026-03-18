import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/sections/Footer';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

const galleryImages: GalleryImage[] = [
  { src: "/images/hero-bg.jpg", alt: "Tomáš Kalivoda - portrét", category: "Portrét" },
  { src: "/images/about-1.jpg", alt: "Tomáš při práci", category: "Práce" },
  { src: "/images/about-2.jpg", alt: "Tomáš při běhu", category: "Sport" },
  { src: "/images/about-3.jpg", alt: "Tomáš na akci", category: "Akce" },
  { src: "/images/about-4.jpg", alt: "Tomáš s rodinou", category: "Rodina" },
  { src: "/images/service-1.jpg", alt: "AI technologie", category: "Technologie" },
  { src: "/images/service-2.jpg", alt: "Business strategie", category: "Byznys" },
  { src: "/images/service-3.jpg", alt: "Veřejný sektor", category: "Politika" },
  { src: "/images/service-4.jpg", alt: "Inovace", category: "Byznys" },
  { src: "/images/portfolio-1.jpg", alt: "Institut Efektivity", category: "Projekty" },
  { src: "/images/portfolio-2.jpg", alt: "Startup mentoring", category: "Projekty" },
  { src: "/images/portfolio-3.jpg", alt: "NFCmix", category: "Projekty" },
  { src: "/images/portfolio-4.jpg", alt: "Praha 3.0", category: "Projekty" },
  { src: "/images/portfolio-5.jpg", alt: "Podcast Dvě nuly", category: "Projekty" },
  { src: "/images/timeline-1985.jpg", alt: "Narození", category: "Osobní" },
  { src: "/images/timeline-2000.jpg", alt: "První podnikání", category: "Osobní" },
  { src: "/images/timeline-2004.jpg", alt: "Maturita", category: "Vzdělání" },
  { src: "/images/timeline-2008.jpg", alt: "Vysoká škola", category: "Vzdělání" },
  { src: "/images/timeline-2009.jpg", alt: "Vstup do politiky", category: "Politika" },
  { src: "/images/timeline-2010.jpg", alt: "Zastupitel", category: "Politika" },
  { src: "/images/timeline-2012.jpg", alt: "Praha 3.0 projekt", category: "Politika" },
  { src: "/images/timeline-2014.jpg", alt: "Seznámení", category: "Osobní" },
  { src: "/images/timeline-2016.jpg", alt: "Svatba", category: "Osobní" },
  { src: "/images/timeline-2017.jpg", alt: "NFCmix projekt", category: "Byznys" },
  { src: "/images/timeline-2018.jpg", alt: "Narození dítěte", category: "Osobní" },
  { src: "/images/timeline-2019.jpg", alt: "Mentoring", category: "Kariéra" },
  { src: "/images/timeline-2020.jpg", alt: "Digitalizace", category: "Kariéra" },
  { src: "/images/timeline-2022.jpg", alt: "Institut Efektivity", category: "Byznys" },
  { src: "/images/timeline-2023.jpg", alt: "Podcast", category: "Byznys" },
  { src: "/images/timeline-2024.jpg", alt: "Současnost", category: "Kariéra" },
];

const categories = ["Vše", "Portrét", "Práce", "Sport", "Akce", "Rodina", "Technologie", "Byznys", "Politika", "Projekty", "Osobní", "Vzdělání", "Kariéra"];

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("Vše");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.3 });

  const filteredImages = selectedCategory === "Vše" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  };

  const goToPrevious = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Header */}
      <section className="pt-32 pb-16 bg-exvia-black text-white">
        <div className="container-large px-6 lg:px-12">
          <div ref={headerRef}>
            <div
              className={cn(
                'transition-all duration-800 ease-out-quart',
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              )}
            >
              <span className="text-xs font-geist-mono uppercase tracking-widest text-white/50">
                Fotogalerie
              </span>
            </div>
            
            <h1
              className={cn(
                'text-h1 font-semibold mt-4 transition-all duration-800 ease-out-quart',
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '100ms' }}
            >
              Moje fotky
            </h1>
            
            <p
              className={cn(
                'text-lg text-white/70 mt-6 max-w-2xl transition-all duration-800 ease-out-quart',
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '200ms' }}
            >
              Momentky z mého života, práce a projektů. Klikněte na fotku pro zobrazení v plné velikosti.
            </p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 border-b border-exvia-border sticky top-0 bg-white/95 backdrop-blur-sm z-40">
        <div className="container-large px-6 lg:px-12">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-full transition-all duration-300',
                  selectedCategory === category
                    ? 'bg-exvia-black text-white'
                    : 'bg-exvia-subtle text-exvia-black hover:bg-exvia-black/10'
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 lg:py-24">
        <div className="container-large px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                onClick={() => openLightbox(index)}
                className={cn(
                  'group relative aspect-square cursor-pointer overflow-hidden rounded-lg',
                  'bg-exvia-subtle'
                )}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-exvia-black/0 group-hover:bg-exvia-black/40 transition-colors duration-300 flex items-center justify-center">
                  <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-sm font-medium">{image.alt}</p>
                  <p className="text-white/70 text-xs">{image.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Navigation */}
          <button
            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Image */}
          <div 
            className="max-w-[90vw] max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredImages[currentImageIndex].src}
              alt={filteredImages[currentImageIndex].alt}
              className="max-w-full max-h-[85vh] object-contain"
            />
            <div className="text-center mt-4">
              <p className="text-white text-lg font-medium">{filteredImages[currentImageIndex].alt}</p>
              <p className="text-white/60 text-sm">{filteredImages[currentImageIndex].category}</p>
              <p className="text-white/40 text-xs mt-2">{currentImageIndex + 1} / {filteredImages.length}</p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
