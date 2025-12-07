import { ProfesseurHeader } from "@/components/ProfesseurHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Calendar, Users, BookOpen, AlertCircle, Bell } from 'lucide-react';

const ProfesseurDashboard = () => {
  const { language, t } = useLanguage();

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <ProfesseurHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {t('professeurPortal')}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Informations basiques */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-blue-50 border-b border-blue-200">
                <CardTitle className="text-xl font-bold text-blue-800">
                  {language === 'fr' ? 'Nom complet' : 
                   language === 'ar' ? 'الاسم الكامل' : 
                   'Full Name'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold text-blue-600">Dr. Mohammed Alami</div>
                <p className="text-gray-600">{language === 'fr' ? 'Professeur d\'informatique' : 
                                         language === 'ar' ? 'أستاذ علوم الحاسوب' : 
                                         'Computer Science Professor'}</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-green-50 border-b border-green-200">
                <CardTitle className="text-xl font-bold text-green-800">
                  {language === 'fr' ? 'Email institutionnel' : 
                   language === 'ar' ? 'البريد الإلكتروني المؤسسي' : 
                   'Institutional Email'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold text-green-600">m.alami@estn.ma</div>
                <p className="text-gray-600">{language === 'fr' ? 'Contact principal' : 
                                         language === 'ar' ? 'الاتصال الرئيسي' : 
                                         'Primary contact'}</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-purple-50 border-b border-purple-200">
                <CardTitle className="text-xl font-bold text-purple-800">
                  {language === 'fr' ? 'Modules enseignés' : 
                   language === 'ar' ? 'الوحدات المدرسة' : 
                   'Modules Taught'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold text-purple-600">4</div>
                <p className="text-gray-600">{language === 'fr' ? 'Programmation, Bases de données, Réseaux, IA' : 
                                         language === 'ar' ? 'البرمجة، قواعد البيانات، الشبكات، الذكاء الاصطناعي' : 
                                         'Programming, Databases, Networks, AI'}</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-orange-50 border-b border-orange-200">
                <CardTitle className="text-xl font-bold text-orange-800">
                  {language === 'fr' ? 'Séances aujourd\'hui' : 
                   language === 'ar' ? 'الحصص اليوم' : 
                   'Sessions Today'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold text-orange-600">3</div>
                <p className="text-gray-600">{language === 'fr' ? '08:00, 10:30, 14:00' : 
                                         language === 'ar' ? '08:00، 10:30، 14:00' : 
                                         '08:00, 10:30, 14:00'}</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-teal-50 border-b border-teal-200">
                <CardTitle className="text-xl font-bold text-teal-800">
                  {language === 'fr' ? 'Dernières annonces' : 
                   language === 'ar' ? 'آخر الإعلانات' : 
                   'Latest Announcements'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold text-teal-600">2</div>
                <p className="text-gray-600">{language === 'fr' ? 'Examen final, TP à rendre' : 
                                         language === 'ar' ? 'امتحان نهائي، عمل تطبيقي لتسليم' : 
                                         'Final exam, Assignment due'}</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-red-50 border-b border-red-200">
                <CardTitle className="text-xl font-bold text-red-800">
                  {language === 'fr' ? 'Absences du jour' : 
                   language === 'ar' ? 'غيابات اليوم' : 
                   "Today's Absences"}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-semibold text-red-600">5</div>
                <p className="text-gray-600">{language === 'fr' ? 'En séance de 10:30' : 
                                         language === 'ar' ? 'في حصة 10:30' : 
                                         'In 10:30 session'}</p>
              </CardContent>
            </Card>
          </div>

          {/* Boutons rapides */}
          <Card className="shadow-lg border-brown-200 overflow-hidden">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-2xl font-bold text-brown-800">
                {language === 'fr' ? 'Boutons rapides' : 
                 language === 'ar' ? 'أزرار سريعة' : 
                 'Quick Actions'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Button 
                  onClick={() => window.location.href = '/professeur/schedule'}
                  className="h-20 bg-blue-600 hover:bg-blue-700 text-white flex flex-col items-center justify-center space-y-1 p-4"
                >
                  <Calendar className="h-6 w-6 flex-shrink-0" />
                  <span className="text-sm font-semibold text-center">{t('schedule')}</span>
                </Button>

                <Button 
                  onClick={() => window.location.href = '/professeur/students'}
                  className="h-20 bg-green-600 hover:bg-green-700 text-white flex flex-col items-center justify-center space-y-1 p-4"
                >
                  <Users className="h-6 w-6 flex-shrink-0" />
                  <span className="text-sm font-semibold text-center">{t('students')}</span>
                </Button>

                <Button 
                  onClick={() => window.location.href = '/professeur/grades'}
                  className="h-20 bg-purple-600 hover:bg-purple-700 text-white flex flex-col items-center justify-center space-y-1 p-4"
                >
                  <BookOpen className="h-6 w-6 flex-shrink-0" />
                  <span className="text-sm font-semibold text-center">{t('grades')}</span>
                </Button>

                <Button 
                  onClick={() => window.location.href = '/professeur/absences'}
                  className="h-20 bg-red-600 hover:bg-red-700 text-white flex flex-col items-center justify-center space-y-1 p-4"
                >
                  <AlertCircle className="h-6 w-6 flex-shrink-0" />
                  <span className="text-sm font-semibold text-center">{t('absences')}</span>
                </Button>

                <Button 
                  onClick={() => window.location.href = '/professeur/announcements'}
                  className="h-20 bg-orange-600 hover:bg-orange-700 text-white flex flex-col items-center justify-center space-y-1 p-4"
                >
                  <Bell className="h-6 w-6 flex-shrink-0" />
                  <span className="text-sm font-semibold text-center">{t('announcements')}</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default ProfesseurDashboard;
