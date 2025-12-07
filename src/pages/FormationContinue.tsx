import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FormationContinue = () => {
  const { language, t } = useLanguage();

  const content = {
    fr: {
      title: "Formation Continue",
      subtitle: "Développez vos compétences tout au long de votre carrière",
      description: "La formation continue est un ensemble d'activités d'apprentissage qui permettent aux professionnels d'acquérir de nouvelles compétences, de mettre à jour leurs connaissances existantes et de s'adapter aux évolutions technologiques et économiques. Elle s'adresse aux adultes en activité professionnelle ou en recherche d'emploi qui souhaitent améliorer leur employabilité et faire évoluer leur carrière.",
      objectives: [
        "Actualiser ses connaissances professionnelles",
        "Acquérir de nouvelles compétences techniques",
        "S'adapter aux nouvelles technologies",
        "Améliorer son employabilité",
        "Préparer une évolution de carrière"
      ],
      benefits: [
        "Flexibilité des horaires",
        "Formations adaptées aux besoins du marché",
        "Validation des acquis de l'expérience (VAE)",
        "Certifications reconnues",
        "Accompagnement personnalisé"
      ]
    },
    ar: {
      title: "التكوين المستمر",
      subtitle: "طور مهاراتك طوال مسيرتك المهنية",
      description: "التكوين المستمر هو مجموعة من الأنشطة التعليمية التي تسمح للمهنيين باكتساب مهارات جديدة، وتحديث معارفهم الحالية، والتكيف مع التطورات التكنولوجية والاقتصادية. يوجه للبالغين النشطين مهنياً أو الباحثين عن عمل الذين يرغبون في تحسين قابلية توظيفهم وتطوير مسيرتهم المهنية.",
      objectives: [
        "تحديث المعارف المهنية",
        "اكتساب مهارات تقنية جديدة",
        "التكيف مع التكنولوجيات الجديدة",
        "تحسين قابلية التوظيف",
        "التحضير لتطور مهني"
      ],
      benefits: [
        "مرونة المواعيد",
        "تكوينات متكيفة مع احتياجات السوق",
        "الاعتراف بالمكتسبات المهنية (VAE)",
        "شهادات معترف بها",
        "مرافقة شخصية"
      ]
    },
    en: {
      title: "Continuing Education",
      subtitle: "Develop your skills throughout your career",
      description: "Continuing education is a set of learning activities that allow professionals to acquire new skills, update their existing knowledge, and adapt to technological and economic changes. It is aimed at adults who are professionally active or job-seeking who wish to improve their employability and advance their careers.",
      objectives: [
        "Update professional knowledge",
        "Acquire new technical skills",
        "Adapt to new technologies",
        "Improve employability",
        "Prepare for career advancement"
      ],
      benefits: [
        "Flexible schedules",
        "Training adapted to market needs",
        "Recognition of prior learning (VAE)",
        "Recognized certifications",
        "Personalized support"
      ]
    }
  };

  const currentContent = content[language as keyof typeof content];

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <Header />
      
      {/* Section that starts after header */}
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          {/* Page Title */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {currentContent.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-6">
              {currentContent.subtitle}
            </p>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Main Description */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-2xl font-bold text-brown-800">
                {language === 'fr' ? 'Qu\'est-ce que la formation continue ?' : 
                 language === 'ar' ? 'ما هو التكوين المستمر؟' : 
                 'What is continuing education?'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-gray-700 leading-relaxed text-lg">
                {currentContent.description}
              </p>
            </CardContent>
          </Card>

          {/* Objectives and Benefits */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Objectives */}
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-200">
                <CardTitle className="text-xl font-bold text-green-800">
                  {language === 'fr' ? 'Objectifs' : 
                   language === 'ar' ? 'الأهداف' : 
                   'Objectives'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {currentContent.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{objective}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-200">
                <CardTitle className="text-xl font-bold text-blue-800">
                  {language === 'fr' ? 'Avantages' : 
                   language === 'ar' ? 'المزايا' : 
                   'Benefits'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {currentContent.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <Card className="mt-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-brown-50 to-orange-50 border-b border-brown-200">
              <CardTitle className="text-xl font-bold text-brown-800">
                {language === 'fr' ? 'Contactez-nous' : 
                 language === 'ar' ? 'اتصل بنا' : 
                 'Contact Us'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-700 mb-4">
                  {language === 'fr' ? 'Pour plus d\'informations sur nos formations continues, contactez notre équipe.' :
                   language === 'ar' ? 'لمزيد من المعلومات حول تكويناتنا المستمرة، تواصل مع فريقنا.' :
                   'For more information about our continuing education programs, contact our team.'}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <div className="flex items-center gap-2 text-brown-600">
                    <span className="font-semibold">Email:</span>
                    <span>formation@estn.ma</span>
                  </div>
                  <div className="flex items-center gap-2 text-brown-600">
                    <span className="font-semibold">Tél:</span>
                    <span>+212 5XX-XXX-XXX</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default FormationContinue;
