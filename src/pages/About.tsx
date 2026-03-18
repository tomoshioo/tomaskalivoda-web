import { cn } from '@/lib/utils';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/sections/Footer';
import { Calendar, Briefcase, GraduationCap, Users, Heart, Award } from 'lucide-react';

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  category: 'personal' | 'education' | 'career' | 'politics' | 'business';
  image: string;
}

const timelineData: TimelineItem[] = [
  {
    year: "1985",
    title: "Narození",
    description: "Narodil jsem se v Praze jako druhé dítě v rodině. Vyrůstal jsem v Žižkovské čtvrti, která mi dala silný smysl pro komunitu a sousedství.",
    category: "personal",
    image: "/images/timeline-1985.jpg"
  },
  {
    year: "2000",
    title: "První podnikatelský nápad",
    description: "Už jako teenager jsem měl první podnikatelské nápady - od prodeje náramků po organizaci akcí. Zjistil jsem, že mě baví spojovat lidi a tvořit hodnotu.",
    category: "personal",
    image: "/images/timeline-2000.jpg"
  },
  {
    year: "2004",
    title: "Maturita a začátek studia",
    description: "Dokončil jsem gymnázium s vyznamenáním a začal studovat na VŠE v Praze, obor Podnikání a administrativa. Současně jsem začal pracovat v rodinné firmě.",
    category: "education",
    image: "/images/timeline-2004.jpg"
  },
  {
    year: "2008",
    title: "Úspěšné dokončení studia",
    description: "Získal jsem titul Ing. a během studia jsem absolvoval několik zahraničních stáží, které mi otevřely oči světovému byznysu.",
    category: "education",
    image: "/images/timeline-2008.jpg"
  },
  {
    year: "2009",
    title: "Vstup do politiky",
    description: "Rozhodl jsem se aktivně zapojit do politiky a stal jsem se členem ODS. Věřil jsem, že mladí lidé musí přinášet nové myšlenky do veřejného prostoru.",
    category: "politics",
    image: "/images/timeline-2009.jpg"
  },
  {
    year: "2010",
    title: "Zastupitel Prahy 3",
    description: "Byl jsem zvolen zastupitelem městské části Praha 3. Začal jsem se věnovat transparentnosti a digitalizaci místní správy.",
    category: "politics",
    image: "/images/timeline-2010.jpg"
  },
  {
    year: "2012",
    title: "První velký projekt - Praha 3.0",
    description: "Zahájil jsem ambiciózní projekt transformace Prahy 3 s cílem modernizovat úřad, zvýšit efektivitu a zapojit občany do rozhodování.",
    category: "politics",
    image: "/images/timeline-2012.jpg"
  },
  {
    year: "2014",
    title: "Seznámení s budoucí manželkou",
    description: "Na konferenci o digitalizaci jsem potkal svou budoucí ženu. Spojila nás láska k technologiím a touha měnit svět k lepšímu.",
    category: "personal",
    image: "/images/timeline-2014.jpg"
  },
  {
    year: "2016",
    title: "Svatba",
    description: "Oženil jsem se v Praze v kruhu rodiny a přátel. Manželka mi dodává energii a podporu ve všech mých projektech.",
    category: "personal",
    image: "/images/timeline-2016.jpg"
  },
  {
    year: "2017",
    title: "NFCmix.com - vstup do IoT",
    description: "Spustil jsem projekt NFCmix.com v rámci CALL společnosti. Zaměřili jsme se na inovativní využití NFC technologií v komerčním sektoru.",
    category: "business",
    image: "/images/timeline-2017.jpg"
  },
  {
    year: "2018",
    title: "Narození prvního dítěte",
    description: "Stal jsem se otcem. Rodina mi dává novou perspektivu a motivaci budovat lepší budoucnost pro další generace.",
    category: "personal",
    image: "/images/timeline-2018.jpg"
  },
  {
    year: "2019",
    title: "Startup mentoring @ CzechInvest",
    description: "Začal jsem aktivně pomáhat začínajícím podnikatelům jako mentor. Sdílení zkušeností mě naplňuje a pomáhá mi růst.",
    category: "career",
    image: "/images/timeline-2019.jpg"
  },
  {
    year: "2020",
    title: "Pandemie a digitalizace",
    description: "Covid-19 urychlil digitalizaci veřejné správy. Pomáhal jsem úřadům přejít na online procesy a zachovat efektivitu.",
    category: "career",
    image: "/images/timeline-2020.jpg"
  },
  {
    year: "2022",
    title: "Založení Institutu Efektivity",
    description: "Založil jsem Institut Efektivity zaměřený na zvyšování efektivity ve veřejném sektoru prostřednictvím moderních technologií a procesní optimalizace.",
    category: "business",
    image: "/images/timeline-2022.jpg"
  },
  {
    year: "2023",
    title: "Podcast Dvě nuly (0.0)",
    description: "Spustil jsem podcast, kde diskutuji s inspirativními hosty o politice, byznysu a technologiích. Název symbolizuje začátek nové éry.",
    category: "business",
    image: "/images/timeline-2023.jpg"
  },
  {
    year: "2024",
    title: "Nové výzvy",
    description: "Dnes se věnuji několika projektům najednou - Institutu Efektivity, mentoringu, politice a rodině. Věřím, že progres a tradice mohou jít ruku v ruce.",
    category: "career",
    image: "/images/timeline-2024.jpg"
  },
];

const categoryConfig = {
  personal: { icon: Heart, color: 'bg-rose-100 text-rose-600', label: 'Osobní' },
  education: { icon: GraduationCap, color: 'bg-blue-100 text-blue-600', label: 'Vzdělání' },
  career: { icon: Briefcase, color: 'bg-green-100 text-green-600', label: 'Kariéra' },
  politics: { icon: Users, color: 'bg-purple-100 text-purple-600', label: 'Politika' },
  business: { icon: Award, color: 'bg-amber-100 text-amber-600', label: 'Byznys' },
};

export function About() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Header */}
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
                O mně
              </span>
            </div>
            
            <h1
              className={cn(
                'text-h1 font-semibold mt-4 transition-all duration-800 ease-out-quart',
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '100ms' }}
            >
              Moje cesta
            </h1>
            
            <p
              className={cn(
                'text-lg text-white/70 mt-6 max-w-2xl transition-all duration-800 ease-out-quart',
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '200ms' }}
            >
              Od narození na Žižkově přes politiku a byznys až po současnost. 
              Každý milník mě formoval a přivedl mě tam, kde jsem dnes.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 border-b border-exvia-border">
        <div className="container-large px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-exvia-black">39</div>
              <div className="text-sm text-exvia-black/60 mt-1">Let</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-exvia-black">15+</div>
              <div className="text-sm text-exvia-black/60 mt-1">Let ve veřejném životě</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-exvia-black">3</div>
              <div className="text-sm text-exvia-black/60 mt-1">Firmy</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-exvia-black">2</div>
              <div className="text-sm text-exvia-black/60 mt-1">Děti</div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 lg:py-24">
        <div className="container-large px-6 lg:px-12">
          {/* Legend */}
          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            {Object.entries(categoryConfig).map(([key, config]) => (
              <div key={key} className="flex items-center gap-2">
                <div className={cn('w-3 h-3 rounded-full', config.color.split(' ')[0])} />
                <span className="text-sm text-exvia-black/70">{config.label}</span>
              </div>
            ))}
          </div>

          {/* Timeline Items */}
          <div className="relative max-w-6xl mx-auto">
            {/* Center Line - hidden on mobile */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-exvia-border -translate-x-px" />
            
            {timelineData.map((item, index) => {
              const config = categoryConfig[item.category];
              const Icon = config.icon;
              const isLeft = index % 2 === 0;
              
              return (
                <div
                  key={index}
                  className={cn(
                    'relative flex flex-col md:flex-row items-stretch gap-6 md:gap-0 mb-12 md:mb-16'
                  )}
                >
                  {/* Content Card - alternates left/right on desktop */}
                  <div className={cn(
                    'flex-1 md:w-1/2',
                    isLeft ? 'md:pr-12 md:text-right' : 'md:order-2 md:pl-12'
                  )}>
                    <div className={cn(
                      'bg-exvia-subtle/30 rounded-xl p-6 h-full',
                      'hover:bg-exvia-subtle/50 transition-colors'
                    )}>
                      <div className={cn(
                        'flex items-center gap-2 mb-3',
                        isLeft ? 'md:justify-end' : 'md:justify-start'
                      )}>
                        <span className={cn(
                          'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium',
                          config.color
                        )}>
                          <Icon className="w-3 h-3" />
                          {config.label}
                        </span>
                      </div>
                      
                      <div className={cn(
                        'flex items-center gap-3 mb-2',
                        isLeft ? 'md:flex-row-reverse' : ''
                      )}>
                        <Calendar className="w-4 h-4 text-exvia-black/40" />
                        <span className="text-lg font-bold text-exvia-black">{item.year}</span>
                      </div>
                      
                      <h3 className="text-xl font-semibold text-exvia-black mb-2">
                        {item.title}
                      </h3>
                      
                      <p className="text-sm text-exvia-black/60 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Center Dot */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 z-10">
                    <div className={cn(
                      'w-full h-full rounded-full border-4 border-white shadow-md flex items-center justify-center',
                      config.color.split(' ')[0]
                    )}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  
                  {/* Image - opposite side from content */}
                  <div className={cn(
                    'flex-1 md:w-1/2',
                    isLeft ? 'md:order-2 md:pl-12' : 'md:pr-12'
                  )}>
                    <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-exvia-subtle/30">
        <div className="container-large px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-h3 font-semibold text-exvia-black mb-4">
              Moje hodnoty
            </h2>
            <p className="text-exvia-black/60">
              Progresivně konzervativní. Moderně přemýšlející. Vážně pracující.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-exvia-black rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-exvia-black mb-2">Efektivita</h3>
              <p className="text-sm text-exvia-black/60">
                Věřím v effort, v efektivitu, v to že si člověk za svůj osud odpovídá.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-exvia-black rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-exvia-black mb-2">Komunita</h3>
              <p className="text-sm text-exvia-black/60">
                Věřím v sílu komunity a v to, že každý má něco, čím může přispět.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-exvia-black rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-exvia-black mb-2">Rodina</h3>
              <p className="text-sm text-exvia-black/60">
                Rodina je základ. Manželka a děti mi dávají energii a smysl.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
