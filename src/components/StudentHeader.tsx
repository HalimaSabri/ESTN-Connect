import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { ChevronDown, User, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const StudentHeader = () => {
  const { language, setLanguage, t } = useLanguage();

  const getCurrentLanguageLabel = () => {
    const currentLang = languages.find(lang => lang.value === language);
    return currentLang ? currentLang.label.split(' ')[0] : 'FR';
  };

  const languages = [
    { value: 'ar', label: 'العربية' },
    { value: 'fr', label: 'Français' },
    { value: 'en', label: 'English' }
  ];

  const studentNavLinks = [
    { labelKey: 'schedule', href: '/student/schedule' },
    { labelKey: 'courses', href: '/student/courses' },
    { labelKey: 'grades', href: '/student/grades' },
    { labelKey: 'teachers', href: '/student/teachers' },
    { labelKey: 'announcements', href: '/student/announcements' },
    { labelKey: 'absences', href: '/student/absences' },
    { labelKey: 'profile', href: '/student/profile' }
  ];

  return (
    <header className="fixed top-0 w-full z-50">
      {/* Top Header */}
      <div className={`bg-brown-800 text-white ${language === 'ar' ? 'direction-rtl' : ''}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20 text-base">
            {/* Left side - Student info */}
            <div className={`flex items-center ${language === 'ar' ? 'space-x-reverse space-x-8' : 'space-x-8'}`}>
              <div className={`flex items-center ${language === 'ar' ? 'space-x-reverse' : 'space-x-2'} bg-brown-300 hover:bg-brown-400 px-6 py-3 rounded-lg transition-colors`}>
                <User className="h-5 w-5 text-brown-600" />
                <span className="text-brown-800 font-medium">{t('studentPortal')}</span>
              </div>
            </div>

            {/* Right side - Language switcher and logout */}
            <div className={`flex items-center ${language === 'ar' ? 'space-x-reverse space-x-12' : 'space-x-8'}`}>
              {/* Logout Button */}
              <Button 
                onClick={() => window.location.href = '/'}
                className="bg-brown-300 hover:bg-brown-400 text-brown-800 px-6 py-3 rounded-lg transition-colors"
              >
                {t('logout')}
              </Button>

              {/* Language switcher */}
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
            <Link to="/user/student" className="flex items-center space-x-3">
              <img 
                src="/uploads/logo.jpg" 
                alt="ESTN Logo" 
                className="h-20 w-auto object-contain"
              />
            </Link>

            {/* Student Navigation Links */}
            <nav className={`hidden lg:flex items-center justify-center flex-1 ${language === 'ar' ? 'space-x-reverse space-x-12' : 'space-x-8'}`}>
              {studentNavLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-brown-800 hover:text-brown-600 text-lg font-semibold transition-colors whitespace-nowrap ${language === 'ar' ? 'text-right' : ''}`}
                  style={{ letterSpacing: language === 'ar' ? '0.02em' : 'normal' }}
                >
                  {t(link.labelKey)}
                </Link>
              ))}
            </nav>

                      </div>
        </div>
      </div>
    </header>
  );
};
