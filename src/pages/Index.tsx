import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { programs } from '@/lib/i18n';
import { Award, Target, Users, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

const Index = () => {
  const { t, language } = useLanguage();

  const scrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/uploads/background.png)' }}
        >
          {/* Dark overlay for better text visibility */}
          <div className="absolute inset-0 bg-brown-900/70"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            {t('welcomeTitle')}
          </h1>
          <p className="text-2xl md:text-3xl mb-12 font-light">
            {t('welcomeSubtitle')}
          </p>
          <div className="flex justify-center">
            <a 
              href="#about"
              onClick={scrollToAbout}
              className="group relative inline-flex items-center justify-center px-12 py-4 text-lg font-semibold text-white bg-gradient-to-r from-brown-600 to-brown-700 rounded-full border-2 border-white/30 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:border-white/50 cursor-pointer"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              {/* Button content */}
              <span className="relative z-10 flex items-center space-x-3">
                <span>{t('learnMore')}</span>
                <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
            {t('aboutTitle')}
          </h2>
          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-16">
            {t('aboutDescription')}
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{t('missionTitle')}</h3>
                  <p className="text-muted-foreground">{t('missionDescription')}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                    <Award className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{t('diplomaTitle')}</h3>
                  <p className="text-muted-foreground">{t('diplomaDescription')}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{t('partnersTitle')}</h3>
                  <p className="text-muted-foreground">{t('partnersDescription')}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                    <BookOpen className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">12 Filières</h3>
                  <p className="text-muted-foreground">DUT en 2 ans</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
            {t('ourPrograms')}
          </h2>
          <p className="text-center text-muted-foreground mb-12">{t('programsDescription')}</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <Card key={program.code} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary">
                <CardContent className="pt-6">
                  <div className={`flex items-start ${language === 'ar' ? 'space-x-reverse space-x-6' : 'space-x-4'}`}>
                    <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">{program.code}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-semibold text-lg mb-2 text-foreground ${language === 'ar' ? 'leading-loose' : ''}`}
                          style={{ letterSpacing: language === 'ar' ? '0.02em' : 'normal' }}>
                        {program.name[language]}
                      </h3>
                      <p className="text-sm text-muted-foreground">DUT - 2 ans</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">{t('contact')}</h2>
          <div className="space-y-2">
            <p>BP 1458, Nador 62000</p>
            <p>Téléphone: 05 36 35 75 70</p>
            <p>Université Mohammed Premier - Campus de l'Oriental</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-brown-300 text-brown-800 border-t border-brown-400">
        <div className="container mx-auto text-center">
          <p className="font-semibold">© 2024 ESTN - École Supérieure de Technologie de Nador</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
