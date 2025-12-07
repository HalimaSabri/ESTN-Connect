import { DirecteurHeader } from "@/components/DirecteurHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

const DirecteurStatistics = () => {
  const { language, t } = useLanguage();

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <DirecteurHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {t('statistics')}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Vue d'ensemble */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-blue-50 border-b border-blue-200">
                <CardTitle className="text-xl font-bold text-blue-800">
                  {language === 'fr' ? 'Nombre total d\'étudiants' : 
                   language === 'ar' ? 'إجمالي عدد الطلاب' : 
                   'Total Students'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">1,234</div>
                <p className="text-gray-600">{language === 'fr' ? 'Inscrits cette année' : 
                                         language === 'ar' ? 'مسجلون هذا العام' : 
                                         'Enrolled this year'}</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-green-50 border-b border-green-200">
                <CardTitle className="text-xl font-bold text-green-800">
                  {language === 'fr' ? 'Nombre total de professeurs' : 
                   language === 'ar' ? 'إجمالي عدد الأساتذة' : 
                   'Total Professors'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">89</div>
                <p className="text-gray-600">{language === 'fr' ? 'Enseignants actifs' : 
                                         language === 'ar' ? 'معلمون نشطون' : 
                                         'Active teachers'}</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-purple-50 border-b border-purple-200">
                <CardTitle className="text-xl font-bold text-purple-800">
                  {language === 'fr' ? 'Nombre total de filières' : 
                   language === 'ar' ? 'إجمالي عدد التخصصات' : 
                   'Total Departments'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">8</div>
                <p className="text-gray-600">{language === 'fr' ? 'Filières disponibles' : 
                                         language === 'ar' ? 'تخصصات متاحة' : 
                                         'Available departments'}</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-orange-50 border-b border-orange-200">
                <CardTitle className="text-xl font-bold text-orange-800">
                  {language === 'fr' ? 'Nombre de modules enseignés' : 
                   language === 'ar' ? 'عدد الوحدات المدرسة' : 
                   'Modules Taught'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">156</div>
                <p className="text-gray-600">{language === 'fr' ? 'Modules actifs' : 
                                         language === 'ar' ? 'وحدات نشطة' : 
                                         'Active modules'}</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-teal-50 border-b border-teal-200">
                <CardTitle className="text-xl font-bold text-teal-800">
                  {language === 'fr' ? 'Taux de réussite global' : 
                   language === 'ar' ? 'معدل النجاح العام' : 
                   'Global Success Rate'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-teal-600 mb-2">85%</div>
                <p className="text-gray-600">{language === 'fr' ? 'Moyenne annuelle' : 
                                         language === 'ar' ? 'المتوسط السنوي' : 
                                         'Annual average'}</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-red-50 border-b border-red-200">
                <CardTitle className="text-xl font-bold text-red-800">
                  {language === 'fr' ? 'Taux d\'absentéisme global' : 
                   language === 'ar' ? 'معدل الغياب العام' : 
                   'Global Absenteeism Rate'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-red-600 mb-2">12%</div>
                <p className="text-gray-600">{language === 'fr' ? 'Moyenne mensuelle' : 
                                         language === 'ar' ? 'المتوسط الشهري' : 
                                         'Monthly average'}</p>
              </CardContent>
            </Card>
          </div>

          {/* Graphiques et calendrier */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-brown-50 border-b border-brown-200">
                <CardTitle className="text-xl font-bold text-brown-800">
                  {language === 'fr' ? 'Graphique des taux de réussite par filière' : 
                   language === 'ar' ? 'مخطط معدلات النجاح حسب التخصص' : 
                   'Success Rate by Department'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">
                    {language === 'fr' ? 'Graphique des taux de réussite sera disponible ici' :
                     language === 'ar' ? 'مخطط معدلات النجاح سيكون متاح هنا' :
                     'Success rate chart will be available here'}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-brown-50 border-b border-brown-200">
                <CardTitle className="text-xl font-bold text-brown-800">
                  {language === 'fr' ? 'Graphique des absences par filière' : 
                   language === 'ar' ? 'مخطط الغيابات حسب التخصص' : 
                   'Absences by Department'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">
                    {language === 'fr' ? 'Graphique des absences sera disponible ici' :
                     language === 'ar' ? 'مخطط الغيابات سيكون متاح هنا' :
                     'Absences chart will be available here'}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Calendrier des événements */}
          <Card className="shadow-lg border-brown-200">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-xl font-bold text-brown-800">
                {language === 'fr' ? 'Calendrier des événements importants' : 
                 language === 'ar' ? 'تقويم الأحداث الهامة' : 
                 'Important Events Calendar'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <p className="text-gray-500">
                  {language === 'fr' ? 'Calendrier des événements sera disponible ici' :
                   language === 'ar' ? 'تقويم الأحداث سيكون متاح هنا' :
                   'Events calendar will be available here'}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default DirecteurStatistics;
