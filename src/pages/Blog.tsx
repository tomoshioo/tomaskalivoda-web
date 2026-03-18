import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/sections/Footer';
import { ArrowUpRight, Calendar, Play, FileText, Image as ImageIcon } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  type: 'article' | 'video' | 'publication' | 'media';
  image?: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Digitalizace veřejné správy: Kam směřujeme?",
    excerpt: "Rozhovor pro Hospodářské noviny o budoucnosti digitalizace v České republice a možnostech, které přináší moderní technologie do státní správy.",
    date: "15. února 2024",
    category: "Média",
    type: "media",
  },
  {
    id: 2,
    title: "Progresivní konzervatismus v praxi",
    excerpt: "Moje přednáška z konference Future of Politics o tom, jak spojit tradiční hodnoty s moderními technologiemi a inovacemi.",
    date: "8. února 2024",
    category: "Video",
    type: "video",
  },
  {
    id: 3,
    title: "AI v úřadech: Příručka pro začátečníky",
    excerpt: "Publikace vydaná ve spolupráci s Institutem Efektivity, která představuje praktické příklady využití umělé inteligence ve veřejné správě.",
    date: "1. února 2024",
    category: "Publikace",
    type: "publication",
  },
  {
    id: 4,
    title: "Startup ekosystém v Praze: Stav a výzvy",
    excerpt: "Analýza současného stavu startupového prostředí v hlavním městě a doporučení pro jeho další rozvoj.",
    date: "20. ledna 2024",
    category: "Článek",
    type: "article",
  },
  {
    id: 5,
    title: "Rozhovor: Budoucnost městské politiky",
    excerpt: "Diskuse s primátorem o tom, jak moderní technologie mohou pomoci zlepšit život ve městě a zapojit občany do rozhodování.",
    date: "12. ledna 2024",
    category: "Média",
    type: "media",
  },
  {
    id: 6,
    title: "Dvě nuly: Epizoda o digitalizaci",
    excerpt: "Nejnovější epizoda mého podcastu, kde diskutuji s odborníky o výzvách a příležitostech digitalizace veřejné správy.",
    date: "5. ledna 2024",
    category: "Video",
    type: "video",
  },
  {
    id: 7,
    title: "Fotoreportáž: Konference GovTech 2024",
    excerpt: "Fotografie z největší konference o technologiích ve veřejné správě, které jsem pořádal ve spolupráci s Institutem Efektivity.",
    date: "15. prosince 2023",
    category: "Fotografie",
    type: "article",
  },
  {
    id: 8,
    title: "Běhání jako způsob myšlení",
    excerpt: "Osobní zamyšlení o tom, jak sport pomáhá udržet nejen fyzickou, ale i mentální kondici v náročném pracovním tempu.",
    date: "1. prosince 2023",
    category: "Článek",
    type: "article",
  },
  {
    id: 9,
    title: "White paper: Implementace NFC technologií",
    excerpt: "Technická publikace představující možnosti využití NFC technologií v komerčním i veřejném sektoru.",
    date: "20. listopadu 2023",
    category: "Publikace",
    type: "publication",
  },
];

const categories = ["Vše", "Média", "Video", "Publikace", "Článek", "Fotografie"];

function getTypeIcon(type: BlogPost['type']) {
  switch (type) {
    case 'video':
      return <Play className="w-4 h-4" />;
    case 'publication':
      return <FileText className="w-4 h-4" />;
    case 'media':
      return <ImageIcon className="w-4 h-4" />;
    default:
      return <FileText className="w-4 h-4" />;
  }
}

export function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("Vše");
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.3 });

  const filteredPosts = selectedCategory === "Vše" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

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
                Blog & Média
              </span>
            </div>
            
            <h1
              className={cn(
                'text-h1 font-semibold mt-4 transition-all duration-800 ease-out-quart',
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '100ms' }}
            >
              Myšlení nahlas
            </h1>
            
            <p
              className={cn(
                'text-lg text-white/70 mt-6 max-w-2xl transition-all duration-800 ease-out-quart',
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '200ms' }}
            >
              Moje výstupy v médiích, publikace, videa a fotografie. 
              Sdílím zde své myšlenky a zkušenosti z podnikání, politiky a technologií.
            </p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 border-b border-exvia-border sticky top-0 bg-white/95 backdrop-blur-sm z-40">
        <div className="container-large px-6 lg:px-12">
          <div className="flex flex-wrap gap-3">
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

      {/* Blog Grid */}
      <section className="py-16 lg:py-24">
        <div className="container-large px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <article
                key={post.id}
                className={cn(
                  'group cursor-pointer transition-all duration-500',
                  'hover:-translate-y-1'
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-exvia-subtle/30 rounded-xl overflow-hidden h-full flex flex-col">
                  {/* Image Placeholder */}
                  <div className="aspect-video bg-exvia-subtle relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-exvia-black/20">
                      {getTypeIcon(post.type)}
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs text-exvia-black/50 mb-3">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </div>
                    
                    <h3 className="text-lg font-semibold text-exvia-black mb-3 group-hover:text-exvia-black/70 transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-sm text-exvia-black/60 leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    
                    <div className="mt-4 pt-4 border-t border-exvia-border">
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-exvia-black group-hover:gap-2 transition-all">
                        Číst více
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 lg:py-24 bg-exvia-subtle/30">
        <div className="container-large px-6 lg:px-12">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-h3 font-semibold text-exvia-black mb-4">
              Chcete být v obraze?
            </h2>
            <p className="text-exvia-black/60 mb-8">
              Odebírejte můj newsletter a dostávejte informace o nových článcích, 
              projektech a akcích přímo do své emailové schránky.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Váš email"
                className="flex-1 px-4 py-3 bg-white border border-exvia-border rounded-lg text-sm focus:outline-none focus:border-exvia-black transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-exvia-black text-white text-sm font-medium rounded-lg hover:bg-exvia-black/90 transition-colors"
              >
                Odebírat
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
