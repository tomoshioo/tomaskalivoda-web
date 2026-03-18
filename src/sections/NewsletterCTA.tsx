import { cn } from '@/lib/utils';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Mail, Phone, MessageCircle, ArrowRight } from 'lucide-react';

export function NewsletterCTA() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-16 lg:py-24 bg-exvia-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container-large px-6 lg:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA */}
          <div className="text-center mb-12">
            <span
              className={cn(
                'inline-block text-xs font-geist-mono uppercase tracking-widest text-white/50 mb-4 transition-all duration-800 ease-out-quart',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              )}
            >
              Zůstaňme v kontaktu
            </span>
            
            <h2
              className={cn(
                'text-h2 font-semibold mb-6 transition-all duration-800 ease-out-quart',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '100ms' }}
            >
              Chcete vědět, co dělám?
            </h2>
            
            <p
              className={cn(
                'text-lg text-white/70 max-w-2xl mx-auto mb-8 transition-all duration-800 ease-out-quart',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: '200ms' }}
            >
              Přihlaste se k odběru mého newsletteru a dostávejte aktuální informace o mých projektech, 
              článcích a akcích. Případně mi rovnou napište – rád se s vámi spojím.
            </p>
          </div>

          {/* Newsletter Form */}
          <div
            className={cn(
              'bg-white/5 backdrop-blur-sm rounded-2xl p-8 mb-8 transition-all duration-800 ease-out-quart',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
            style={{ transitionDelay: '300ms' }}
          >
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Váš email"
                className="flex-1 px-5 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-white/40 transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-white text-exvia-black font-medium rounded-xl hover:bg-white/90 transition-colors flex items-center justify-center gap-2 group"
              >
                Odebírat
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
            <p className="text-white/40 text-sm mt-4 text-center">
              Odesláním souhlasíte se zpracováním osobních údajů. Newsletter zasílám cca 2x měsíčně.
            </p>
          </div>

          {/* Contact Options */}
          <div
            className={cn(
              'grid sm:grid-cols-3 gap-4 transition-all duration-800 ease-out-quart',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
            style={{ transitionDelay: '400ms' }}
          >
            <a
              href="mailto:tomas@kalivoda.cz"
              className="flex items-center gap-4 p-5 bg-white/5 rounded-xl hover:bg-white/10 transition-colors group"
            >
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white/50 text-sm">Napište mi</p>
                <p className="font-medium">tomas@kalivoda.cz</p>
              </div>
            </a>

            <a
              href="tel:+420777123456"
              className="flex items-center gap-4 p-5 bg-white/5 rounded-xl hover:bg-white/10 transition-colors group"
            >
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white/50 text-sm">Zavolejte mi</p>
                <p className="font-medium">+420 777 123 456</p>
              </div>
            </a>

            <a
              href="https://wa.me/420777123456"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-white/5 rounded-xl hover:bg-white/10 transition-colors group"
            >
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white/50 text-sm">WhatsApp</p>
                <p className="font-medium">Napište mi</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
