import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Facebook, Linkedin } from "lucide-react";

const ProgrammeP2E = () => {
  const { language, t } = useLanguage();

  const content = {
    fr: {
      title: "Programme P2E",
      subtitle: "De l'idée à la création d'entreprise",
      description: "P2E est un programme qui vise l'encouragement de l'entrepreneuriat à l'Université Mohammed Premier. À travers un ensemble d'outils, il s'agira de favoriser l'incubation de projets et d'encourager la créativité et l'innovation. Le programme vous accompagne de l'idée à la création de l'entreprise.",
      partenaires: [
        "L'UMP",
        "Le Conseil de la Région",
        "La CGEM",
        "La Wilaya d'Oujda"
      ],
      domaines: [
        "Numérique et intelligence artificielle",
        "Énergies renouvelables et efficacité énergétique",
        "Systèmes automatisés",
        "Eau et environnement",
        "Industrie alimentaire"
      ],
      publicCible: "Étudiants de l'université Mohamed Premier en fin de cursus toutes filières confondues",
      planAction: [
        "Appel à projet",
        "Évaluation et sélection des projets",
        "Signature de l'engagement",
        "Incubation",
        "Évaluation économique",
        "Accompagnement et suivi"
      ],
      liens: {
        inscription: "https://docs.google.com/forms/d/15hnQbpn80uY920tONcQXy_SGswQ7QYcSBkdRGX8RC98/prefill",
        facebook: "https://www.facebook.com/ump.p2e/?ref=pages_you_manage",
        linkedin: "https://www.linkedin.com/in/p2e-p2e-090092213/"
      }
    },
    ar: {
      title: "برنامج P2E",
      subtitle: "من الفكرة إلى إنشاء الشركة",
      description: "P2E هو برنامج يهدف إلى تشجيع ريادة الأعمال في جامعة محمد الأول. من خلال مجموعة من الأدوات، سيتم تعزيز حضانة المشاريع وتشجيع الإبداع والابتكار. يرافقك البرنامج من الفكرة إلى إنشاء الشركة.",
      partenaires: [
        "جامعة محمد الأول",
        "مجلس الجهة",
        "الاتحاد العام لمقاولات المغرب",
        "ولاية وجدة"
      ],
      domaines: [
        "الرقمي والذكاء الاصطناعي",
        "الطاقات المتجددة وكفاءة الطاقة",
        "الأنظمة المؤتمتة",
        "المياه والبيئة",
        "الصناعة الغذائية"
      ],
      publicCible: "طلاب جامعة محمد الأول في نهاية المسار جميع التخصصات",
      planAction: [
        "دعوة للمشاريع",
        "تقييم واختيار المشاريع",
        "توقيع الالتزام",
        "الحضانة",
        "التقييم الاقتصادي",
        "المرافقة والمتابعة"
      ],
      liens: {
        inscription: "https://docs.google.com/forms/d/15hnQbpn80uY920tONcQXy_SGswQ7QYcSBkdRGX8RC98/prefill",
        facebook: "https://www.facebook.com/ump.p2e/?ref=pages_you_manage",
        linkedin: "https://www.linkedin.com/in/p2e-p2e-090092213/"
      }
    },
    en: {
      title: "P2E Program",
      subtitle: "From idea to business creation",
      description: "P2E is a program that aims to encourage entrepreneurship at Mohamed First University. Through a set of tools, it will be a matter of promoting project incubation and encouraging creativity and innovation. The program supports you from idea to business creation.",
      partenaires: [
        "UMP",
        "The Regional Council",
        "CGEM",
        "Oujda Province"
      ],
      domaines: [
        "Digital and artificial intelligence",
        "Renewable energies and energy efficiency",
        "Automated systems",
        "Water and environment",
        "Food industry"
      ],
      publicCible: "Mohamed First University students at the end of their studies, all fields combined",
      planAction: [
        "Call for projects",
        "Evaluation and selection of projects",
        "Commitment signature",
        "Incubation",
        "Economic evaluation",
        "Support and follow-up"
      ],
      liens: {
        inscription: "https://docs.google.com/forms/d/15hnQbpn80uY920tONcQXy_SGswQ7QYcSBkdRGX8RC98/prefill",
        facebook: "https://www.facebook.com/ump.p2e/?ref=pages_you_manage",
        linkedin: "https://www.linkedin.com/in/p2e-p2e-090092213/"
      }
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
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-200">
              <CardTitle className="text-2xl font-bold text-blue-800">
                {language === 'fr' ? "Qu'est-ce que le P2E ?" : 
                 language === 'ar' ? 'ما هو P2E؟' : 
                 'What is P2E?'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-gray-700 leading-relaxed text-lg mb-6">
                {currentContent.description}
              </p>
              <div className="bg-blue-100 border-l-4 border-blue-600 p-4 rounded">
                <p className="text-blue-800 font-semibold">
                  {language === 'fr' ? 'Ce programme est le résultat d\'une convention entre :' : 
                   language === 'ar' ? 'هذا البرنامج هو نتيجة اتفاق بين :' : 
                   'This program is the result of a partnership between:'}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Partners */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-200">
              <CardTitle className="text-xl font-bold text-green-800">
                {language === 'fr' ? 'Partenaires' : 
                 language === 'ar' ? 'الشركاء' : 
                 'Partners'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {currentContent.partenaires.map((partenaire, index) => (
                  <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                    <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <div className="w-6 h-6 bg-white rounded-full"></div>
                    </div>
                    <p className="text-green-800 font-semibold">{partenaire}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Target Domains */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-purple-200">
              <CardTitle className="text-xl font-bold text-purple-800">
                {language === 'fr' ? 'Domaines souhaités' : 
                 language === 'ar' ? 'المجالات المطلوبة' : 
                 'Target domains'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentContent.domaines.map((domaine, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <span className="text-purple-800 font-medium">{domaine}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Target Audience */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-yellow-50 border-b border-orange-200">
              <CardTitle className="text-xl font-bold text-orange-800">
                {language === 'fr' ? 'Public Cible' : 
                 language === 'ar' ? 'الجمهور المستهدف' : 
                 'Target Audience'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                <p className="text-orange-800 text-lg font-medium text-center">
                  {currentContent.publicCible}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Action Plan */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-red-50 to-rose-50 border-b border-red-200">
              <CardTitle className="text-xl font-bold text-red-800">
                {language === 'fr' ? 'Plan d\'action' : 
                 language === 'ar' ? 'خطة العمل' : 
                 'Action Plan'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {currentContent.planAction.map((etape, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <p className="text-red-800 font-medium">{etape}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Registration Section */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-brown-50 to-gray-50 border-b border-brown-200">
              <CardTitle className="text-xl font-bold text-brown-800">
                {language === 'fr' ? 'Inscription' : 
                 language === 'ar' ? 'التسجيل' : 
                 'Registration'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-700 mb-6 text-lg">
                  {language === 'fr' ? 'Pour vous inscrire, cliquez sur le lien suivant :' : 
                   language === 'ar' ? 'للتسجيل، انقر على الرابط التالي :' : 
                   'To register, click on the following link:'}
                </p>
                <Button 
                  onClick={() => window.open(currentContent.liens.inscription, '_blank')}
                  className="bg-brown-600 hover:bg-brown-700 text-white px-8 py-3 text-lg font-semibold"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  {language === 'fr' ? 'S\'inscrire maintenant' : 
                   language === 'ar' ? 'سجل الآن' : 
                   'Register now'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Social Media */}
          <Card className="shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 border-b border-indigo-200">
              <CardTitle className="text-xl font-bold text-indigo-800">
                {language === 'fr' ? 'Réseaux sociaux' : 
                 language === 'ar' ? 'شبكات التواصل الاجتماعي' : 
                 'Social Media'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center gap-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <Facebook className="w-8 h-8 text-blue-600" />
                  <div className="flex-1">
                    <p className="font-semibold text-blue-800 mb-1">Facebook</p>
                    <p className="text-sm text-blue-600 mb-2">P2E UMP</p>
                    <Button 
                      onClick={() => window.open(currentContent.liens.facebook, '_blank')}
                      variant="outline" 
                      size="sm"
                      className="text-blue-600 border-blue-300 hover:bg-blue-100"
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      {language === 'fr' ? 'Visiter' : 
                       language === 'ar' ? 'زيارة' : 
                       'Visit'}
                    </Button>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <Linkedin className="w-8 h-8 text-blue-700" />
                  <div className="flex-1">
                    <p className="font-semibold text-blue-800 mb-1">LinkedIn</p>
                    <p className="text-sm text-blue-600 mb-2">P2E Program</p>
                    <Button 
                      onClick={() => window.open(currentContent.liens.linkedin, '_blank')}
                      variant="outline" 
                      size="sm"
                      className="text-blue-600 border-blue-300 hover:bg-blue-100"
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      {language === 'fr' ? 'Visiter' : 
                       language === 'ar' ? 'زيارة' : 
                       'Visit'}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="mt-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-brown-50 to-orange-50 border-b border-brown-200">
              <CardTitle className="text-xl font-bold text-brown-800">
                {language === 'fr' ? 'Contact P2E' : 
                 language === 'ar' ? 'التواصل P2E' : 
                 'P2E Contact'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-700 mb-4">
                  {language === 'fr' ? 'Pour plus d\'informations sur le programme P2E, contactez notre équipe.' :
                   language === 'ar' ? 'لمزيد من المعلومات حول برنامج P2E، تواصل مع فريقنا.' :
                   'For more information about the P2E program, contact our team.'}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <div className="flex items-center gap-2 text-brown-600">
                    <span className="font-semibold">Email:</span>
                    <span>p2e@ump.ma</span>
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

export default ProgrammeP2E;
