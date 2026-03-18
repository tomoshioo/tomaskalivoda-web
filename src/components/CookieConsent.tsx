import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { X, Cookie, Settings } from 'lucide-react';

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

const STORAGE_KEY = 'cookie-consent';

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    // Check if user has already made a choice
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      // Show banner after a short delay
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const allAccepted: CookiePreferences = {
      necessary: true,
      analytics: true,
      marketing: true,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allAccepted));
    setPreferences(allAccepted);
    setIsVisible(false);
  };

  const handleAcceptNecessary = () => {
    const necessaryOnly: CookiePreferences = {
      necessary: true,
      analytics: false,
      marketing: false,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(necessaryOnly));
    setPreferences(necessaryOnly);
    setIsVisible(false);
    setShowSettings(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    setIsVisible(false);
    setShowSettings(false);
  };

  const togglePreference = (key: keyof CookiePreferences) => {
    if (key === 'necessary') return; // Cannot toggle necessary cookies
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Main Cookie Banner */}
      <div
        className={cn(
          'fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6',
          'bg-white border-t border-exvia-border shadow-2xl',
          'transition-all duration-500 ease-out-quart'
        )}
      >
        <div className="container-large mx-auto">
          {!showSettings ? (
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
              {/* Icon and Text */}
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 bg-exvia-subtle rounded-full flex items-center justify-center flex-shrink-0">
                  <Cookie className="w-6 h-6 text-exvia-black" />
                </div>
                <div>
                  <h3 className="font-semibold text-exvia-black mb-2">
                    Souhlas s cookies
                  </h3>
                  <p className="text-sm text-exvia-black/60 max-w-2xl">
                    Tento web používá cookies pro zlepšení vašeho zážitku. 
                    Nezbytné cookies jsou vždy aktivní. Další cookies používáme pro analytické a marketingové účely. 
                    <a href="#" className="text-exvia-black underline hover:no-underline ml-1">
                      Více informací
                    </a>
                  </p>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <button
                  onClick={() => setShowSettings(true)}
                  className="px-5 py-3 border border-exvia-border rounded-lg text-sm font-medium text-exvia-black hover:bg-exvia-subtle transition-colors flex items-center justify-center gap-2"
                >
                  <Settings className="w-4 h-4" />
                  Nastavení
                </button>
                <button
                  onClick={handleAcceptNecessary}
                  className="px-5 py-3 border border-exvia-border rounded-lg text-sm font-medium text-exvia-black hover:bg-exvia-subtle transition-colors"
                >
                  Pouze nezbytné
                </button>
                <button
                  onClick={handleAcceptAll}
                  className="px-5 py-3 bg-exvia-black text-white rounded-lg text-sm font-medium hover:bg-exvia-black/90 transition-colors"
                >
                  Přijmout vše
                </button>
              </div>

              {/* Close button */}
              <button
                onClick={handleAcceptNecessary}
                className="absolute top-4 right-4 lg:static w-8 h-8 flex items-center justify-center text-exvia-black/40 hover:text-exvia-black transition-colors"
                aria-label="Zavřít"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ) : (
            /* Settings Panel */
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-exvia-black text-lg">
                  Nastavení cookies
                </h3>
                <button
                  onClick={() => setShowSettings(false)}
                  className="w-8 h-8 flex items-center justify-center text-exvia-black/40 hover:text-exvia-black transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                {/* Necessary Cookies */}
                <div className="flex items-start justify-between p-4 bg-exvia-subtle/50 rounded-lg">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-exvia-black">Nezbytné cookies</span>
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                        Vždy aktivní
                      </span>
                    </div>
                    <p className="text-sm text-exvia-black/60">
                      Tyto cookies jsou nutné pro správné fungování webu a nelze je vypnout.
                    </p>
                  </div>
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={preferences.necessary}
                      disabled
                      className="w-5 h-5 rounded border-exvia-border text-exvia-black focus:ring-exvia-black cursor-not-allowed opacity-50"
                    />
                  </div>
                </div>

                {/* Analytics Cookies */}
                <div 
                  className="flex items-start justify-between p-4 bg-exvia-subtle/30 rounded-lg cursor-pointer hover:bg-exvia-subtle/50 transition-colors"
                  onClick={() => togglePreference('analytics')}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-exvia-black">Analytické cookies</span>
                    </div>
                    <p className="text-sm text-exvia-black/60">
                      Pomáhají nám pochopit, jak návštěvníci používají web, abychom ho mohli zlepšovat.
                    </p>
                  </div>
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={preferences.analytics}
                      onChange={() => togglePreference('analytics')}
                      className="w-5 h-5 rounded border-exvia-border text-exvia-black focus:ring-exvia-black cursor-pointer"
                    />
                  </div>
                </div>

                {/* Marketing Cookies */}
                <div 
                  className="flex items-start justify-between p-4 bg-exvia-subtle/30 rounded-lg cursor-pointer hover:bg-exvia-subtle/50 transition-colors"
                  onClick={() => togglePreference('marketing')}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-exvia-black">Marketingové cookies</span>
                    </div>
                    <p className="text-sm text-exvia-black/60">
                      Používají se pro zobrazení relevantních reklam a měření jejich účinnosti.
                    </p>
                  </div>
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={preferences.marketing}
                      onChange={() => togglePreference('marketing')}
                      className="w-5 h-5 rounded border-exvia-border text-exvia-black focus:ring-exvia-black cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  onClick={() => setShowSettings(false)}
                  className="px-5 py-3 border border-exvia-border rounded-lg text-sm font-medium text-exvia-black hover:bg-exvia-subtle transition-colors"
                >
                  Zpět
                </button>
                <button
                  onClick={handleSavePreferences}
                  className="px-5 py-3 bg-exvia-black text-white rounded-lg text-sm font-medium hover:bg-exvia-black/90 transition-colors"
                >
                  Uložit preference
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
