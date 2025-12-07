import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { ChevronDown, User, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';

export const Header = () => {
  const { language, setLanguage, t } = useLanguage();
  const { isAuthenticated } = useAuth();

  const getCurrentLanguageLabel = () => {
    const currentLang = languages.find(lang => lang.value === language);
    return currentLang ? currentLang.label.split(' ')[0] : 'FR';
  };

  const languages = [
    { value: 'ar', label: 'العربية' },
    { value: 'fr', label: 'Français' },
    { value: 'en', label: 'English' }
  ];

  const navLinks = [
    { 
      labelKey: 'formations', 
      href: '/formations',
      items: [
        { labelKey: 'formationInitiale', href: '/formations/initiale' },
        { labelKey: 'formationContinue', href: '/formations/continue' },
        { labelKey: 'architecturePedagogique', href: '/formations/architecture' }
      ]
    },
    { 
      labelKey: 'research', 
      href: '/research',
      items: [
        { labelKey: 'poleEtudesDoctorales', href: '/research/pole' },
        { labelKey: 'centresUniversitaires', href: '/research/centres' },
        { labelKey: 'programmeP2E', href: '/research/p2e' }
      ]
    },
    { 
      labelKey: 'cooperation', 
      href: '/cooperation',
      items: [
        { labelKey: 'cooperationNationale', href: '/cooperation/nationale' },
        { labelKey: 'cooperationInternationale', href: '/cooperation/internationale' }
      ]
    },
    { 
      labelKey: 'governance', 
      href: '/governance',
      items: [
        { labelKey: 'conseilGestion', href: '/gouvernance/conseil-gestion' },
        { labelKey: 'textesLois', href: '/gouvernance/textes-lois' },
        { labelKey: 'conseilUniversite', href: '/gouvernance/conseil-universite' }
      ]
    }
  ];

  return (
    <header className="fixed top-0 w-full z-50">
      {/* Top Header */}
      <div className={`bg-brown-800 text-white ${language === 'ar' ? 'direction-rtl' : ''}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20 text-base">
            {/* Left side - MyESTN dropdown (moved from right) */}
            <div className={`flex items-center ${language === 'ar' ? 'space-x-reverse space-x-8' : 'space-x-8'}`}>
              {/* MyESTN Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className={`flex items-center ${language === 'ar' ? 'space-x-reverse' : 'space-x-2'} bg-brown-300 hover:bg-brown-400 px-6 py-3 rounded-lg transition-colors`}>
                  <span className="text-brown-800 font-medium">{t('myESTN')}</span>
                  <ChevronDown className="h-5 w-5 text-brown-600" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-brown-300 border-brown-400">
                  <DropdownMenuItem 
                    onClick={() => window.location.href = '/auth/login'}
                    className="text-brown-800 hover:bg-brown-400 focus:bg-brown-400"
                  >
                    {t('login')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Right side - Language switcher only */}
            <div className={`flex items-center ${language === 'ar' ? 'space-x-reverse space-x-12' : 'space-x-8'}`}>
              {/* Language switcher Box */}
              <DropdownMenu>
                <DropdownMenuTrigger className={`flex items-center ${language === 'ar' ? 'space-x-reverse' : 'space-x-2'} bg-brown-300 hover:bg-brown-400 px-6 py-3 rounded-lg transition-colors`}>
                  <Globe className="h-5 w-5 text-brown-600" />
                  <span className="text-brown-800 font-medium">{getCurrentLanguageLabel()}</span>
                  <ChevronDown className="h-5 w-5 text-brown-600" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-brown-300 border-brown-400">
                  {languages.map((lang) => (
                    <DropdownMenuItem 
                      key={lang.value}
                      onClick={() => setLanguage(lang.value as any)}
                      className="text-brown-800 hover:bg-brown-400 focus:bg-brown-400"
                    >
                      {lang.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className={`bg-white border-b border-brown-200 ${language === 'ar' ? 'direction-rtl' : ''}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-24">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src="/uploads/logo.jpg" 
                alt="ESTN Logo" 
                className="h-20 w-auto object-contain"
              />
            </Link>

            {/* Navigation Links */}
            <nav className={`hidden lg:flex items-center justify-center flex-1 ${language === 'ar' ? 'space-x-reverse space-x-20' : 'space-x-16'}`}>
              {/* Accueil Link */}
              <Link 
                to="/" 
                className={`text-brown-800 hover:text-brown-600 text-xl font-semibold transition-colors whitespace-nowrap`}
                style={{ letterSpacing: language === 'ar' ? '0.02em' : 'normal' }}
              >
                {t('home')}
              </Link>
              
              {navLinks.map((link) => (
                <DropdownMenu key={link.href}>
                  <DropdownMenuTrigger className={`flex items-center ${language === 'ar' ? 'space-x-reverse' : 'space-x-2'} text-brown-800 hover:text-brown-600 text-xl font-semibold transition-colors whitespace-nowrap`}
                      style={{ letterSpacing: language === 'ar' ? '0.02em' : 'normal' }}
                  >
                    <span>{t(link.labelKey)}</span>
                    <ChevronDown className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-white border-brown-300">
                    {link.items.map((item) => (
                      <DropdownMenuItem 
                        key={item.href}
                        className="text-brown-800 hover:bg-brown-100 focus:bg-brown-100"
                      >
                        <Link to={item.href} className="w-full">
                          {t(item.labelKey)}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ))}
            </nav>

                      </div>
        </div>
      </div>
    </header>
  );
};
