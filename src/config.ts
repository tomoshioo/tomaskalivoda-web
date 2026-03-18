// Site configuration for Tomáš Kalivoda - Personal Brand Website
// Language: Czech (cs)

export interface SiteConfig {
  language: string;
  title: string;
  description: string;
}

export const siteConfig: SiteConfig = {
  language: "cs",
  title: "Tomáš Kalivoda | Konzultant. Podnikatel. Aktivista. Sportovec.",
  description: "Tomáš Kalivoda - Váš partner na transformaci v byznysu i v životě. Founder IPEVS, expert na AI ve veřejném sektoru, startup mentor a progresivně konzervativní aktivista.",
};

// Navigation configuration
export interface NavLink {
  label: string;
  href: string;
}

export interface NavigationConfig {
  logo: string;
  links: NavLink[];
  contactLabel: string;
  contactHref: string;
}

export const navigationConfig: NavigationConfig = {
  logo: "Tomáš Kalivoda",
  links: [
    { label: "O mně", href: "/o-mne" },
    { label: "Služby", href: "#services" },
    { label: "Projekty", href: "#portfolio" },
    { label: "Blog", href: "/blog" },
    { label: "Galerie", href: "/galerie" },
  ],
  contactLabel: "Kontakt",
  contactHref: "#contact",
};

// Hero section configuration
export interface HeroConfig {
  name: string;
  roles: string[];
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  name: "Tomáš Kalivoda",
  roles: [
    "Konzultant",
    "Podnikatel", 
    "Aktivista",
    "Sportovec"
  ],
  backgroundImage: "/images/hero-bg.jpg",
};

// About section configuration
export interface AboutStat {
  value: string;
  label: string;
}

export interface AboutImage {
  src: string;
  alt: string;
}

export interface AboutConfig {
  label: string;
  description: string;
  experienceValue: string;
  experienceLabel: string;
  stats: AboutStat[];
  images: AboutImage[];
}

export const aboutConfig: AboutConfig = {
  label: "Kdo jsem",
  description: "Jsem Tomáš, 39 let. Manžel a tatínek. Běhám, lyžuju, zabývám se moderními technologiemi. Věřím, že progres a tradice nejsou protichůdné. Věřím v sílu komunity, v důležitost modernizace a v to, že každý má něco, čím může přispět. Zažil jsem několik světů - politiku, startup ekosystém, veřejný sektor, tech. Ta kombinace mě učinila tím, kým jsem.",
  experienceValue: "15+",
  experienceLabel: "Let\nzkúseností",
  stats: [
    { value: "500+", label: "Klientů" },
    { value: "50+", label: "Projektů" },
    { value: "3", label: "Startupy" },
  ],
  images: [
    { src: "/images/about-1.jpg", alt: "Tomáš při práci" },
    { src: "/images/about-2.jpg", alt: "Tomáš při běhu" },
    { src: "/images/about-3.jpg", alt: "Tomáš na akci" },
    { src: "/images/about-4.jpg", alt: "Tomáš s rodinou" },
  ],
};

// Services section configuration
export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
  image: string;
}

export interface ServicesConfig {
  label: string;
  heading: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  label: "Co umím",
  heading: "Expertíza a služby",
  services: [
    {
      iconName: "Lightbulb",
      title: "Advisory & Consulting",
      description: "Go-to-Market strategie, Business Development, Digital Transformation a startup mentoring. Pomáhám firmám růst a transformovat se v digitální éře.",
      image: "/images/service-1.jpg",
    },
    {
      iconName: "BarChart3",
      title: "Strategické plánování",
      description: "Komplexní strategické plánování, vedení týmů, implementace projektů a execution. Od vize k realitě.",
      image: "/images/service-2.jpg",
    },
    {
      iconName: "Building2",
      title: "Public Sector & GovTech",
      description: "Digitální modernizace strategie, implementace AI, optimalizace procesů a poradenství pro veřejný sektor.",
      image: "/images/service-3.jpg",
    },
    {
      iconName: "Rocket",
      title: "Growth & Innovation",
      description: "Growth Hacking, marketingová strategie, budování značky a strategie vstupu na trh. Inovace pro růst.",
      image: "/images/service-4.jpg",
    },
  ],
};

// Portfolio section configuration
export interface ProjectItem {
  title: string;
  category: string;
  year: string;
  image: string;
  featured?: boolean;
  link?: string;
}

export interface PortfolioCTA {
  label: string;
  heading: string;
  linkText: string;
  linkHref: string;
}

export interface PortfolioConfig {
  label: string;
  heading: string;
  description: string;
  projects: ProjectItem[];
  cta: PortfolioCTA;
  viewAllLabel: string;
}

export const portfolioConfig: PortfolioConfig = {
  label: "Projekty",
  heading: "Moje práce",
  description: "Výběr projektů, na kterých jsem pracoval - od digitalizace veřejné správy přes startup mentoring až po politickou transformaci. Každý projekt má svůj příběh a výsledek.",
  projects: [
    {
      title: "Institut Efektivity",
      category: "GovTech",
      year: "2022",
      image: "/images/portfolio-1.jpg",
      featured: true,
      link: "https://www.institutefektivity.cz"
    },
    {
      title: "Startup Mentoring @ CzechInvest",
      category: "Mentoring",
      year: "2021",
      image: "/images/portfolio-2.jpg",
    },
    {
      title: "NFCmix.com (CALL spol.)",
      category: "IoT",
      year: "2019",
      image: "/images/portfolio-3.jpg",
      link: "https://www.nfcmix.com"
    },
    {
      title: "Praha 3.0",
      category: "Politika",
      year: "2018",
      image: "/images/portfolio-4.jpg",
    },
    {
      title: "Dvě nuly (0.0) - Podcast",
      category: "Obsah",
      year: "2023",
      image: "/images/portfolio-5.jpg",
      link: "https://www.dvenuly.cz"
    },
  ],
  cta: {
    label: "Máte projekt?",
    heading: "Pojďme spolupracovat",
    linkText: "Napište mi",
    linkHref: "#contact",
  },
  viewAllLabel: "Všechny projekty",
};

// Testimonials section configuration
export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  image: string;
  rating: number;
}

export interface TestimonialsConfig {
  label: string;
  heading: string;
  testimonials: TestimonialItem[];
}

export const testimonialsConfig: TestimonialsConfig = {
  label: "Reference",
  heading: "Co říkají klienti",
  testimonials: [
    {
      quote: "Tomáš je ten typ člověka, který nejen mluví, ale dělá. Změnil náš pohled na to, jak můžeme digitalizovat procesy ve veřejné správě. Jeho přístup k AI implementaci byl revoluční.",
      author: "Petra Novotná",
      role: "Ředitelka",
      company: "Ministerstvo vnitra",
      image: "/images/testimonial-1.jpg",
      rating: 5,
    },
    {
      quote: "Díky Tomášovu mentoringu jsme zvládli náš první funding round. Jeho zkušenosti ze startupového prostředí a zároveň z veřejného sektoru nám daly unikátní perspektivu.",
      author: "Martin Dvořák",
      role: "CEO",
      company: "TechFlow Startup",
      image: "/images/testimonial-2.jpg",
      rating: 5,
    },
    {
      quote: "Tomáš přinesl do našeho týmu nejen odbornost, ale i energii a entuziasmus. Jeho schopnost spojit technologii s lidským přístupem je vzácná.",
      author: "Jan Svoboda",
      role: "Starosta",
      company: "Praha 3",
      image: "/images/testimonial-3.jpg",
      rating: 5,
    },
  ],
};

// CTA section configuration
export interface CTAConfig {
  tags: string[];
  heading: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  email: string;
  backgroundImage: string;
}

export const ctaConfig: CTAConfig = {
  tags: ["Konzultant", "Podnikatel", "Aktivista", "Sportovec"],
  heading: "Pojďme spolu tvořit budoucnost",
  description: "Ať už řešíte byznys, chcete se poradit, nebo se chcete jen pokecat - jsem tu pro vás. Progresivně konzervativní. Moderně přemýšlející. Vážně pracující.",
  buttonText: "Napište mi",
  buttonHref: "mailto:tomas@kalivoda.cz",
  email: "tomas@kalivoda.cz",
  backgroundImage: "/images/cta-bg.jpg",
};

// Footer section configuration
export interface FooterLinkColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}

export interface FooterConfig {
  logo: string;
  description: string;
  columns: FooterLinkColumn[];
  socialLinks: SocialLink[];
  newsletterHeading: string;
  newsletterDescription: string;
  newsletterButtonText: string;
  newsletterPlaceholder: string;
  copyright: string;
  credit: string;
}

export const footerConfig: FooterConfig = {
  logo: "Tomáš Kalivoda",
  description: "Konzultant. Podnikatel. Aktivista. Sportovec. Váš partner na transformaci v byznysu i v životě.",
  columns: [
    {
      title: "Navigace",
      links: [
        { label: "O mně", href: "/o-mne" },
        { label: "Služby", href: "/#services" },
        { label: "Projekty", href: "/#portfolio" },
        { label: "Blog", href: "/blog" },
        { label: "Galerie", href: "/galerie" },
        { label: "Kontakt", href: "/#contact" },
      ],
    },
    {
      title: "Projekty",
      links: [
        { label: "Institut Efektivity", href: "https://www.institutefektivity.cz" },
        { label: "NFCmix.com", href: "https://www.nfcmix.com" },
        { label: "Podcast Dvě nuly", href: "https://www.dvenuly.cz" },
        { label: "Praha 3.0", href: "#" },
      ],
    },
    {
      title: "Kontakt",
      links: [
        { label: "tomas@kalivoda.cz", href: "mailto:tomas@kalivoda.cz" },
        { label: "+420 777 123 456", href: "tel:+420777123456" },
        { label: "LinkedIn", href: "https://linkedin.com" },
        { label: "Twitter", href: "https://twitter.com" },
      ],
    },
  ],
  socialLinks: [
    { iconName: "Linkedin", href: "https://linkedin.com", label: "LinkedIn" },
    { iconName: "Twitter", href: "https://twitter.com", label: "Twitter" },
    { iconName: "Instagram", href: "https://instagram.com", label: "Instagram" },
    { iconName: "Youtube", href: "https://youtube.com", label: "YouTube" },
  ],
  newsletterHeading: "Odebírejte newsletter",
  newsletterDescription: "Dostávejte aktuální informace o mých projektech, článcích a akcích. Cca 2x měsíčně.",
  newsletterButtonText: "Odebírat",
  newsletterPlaceholder: "Váš email",
  copyright: "© 2024 Tomáš Kalivoda. Všechna práva vyhrazena.",
  credit: "Vytvořeno s moderními technologiemi",
};
