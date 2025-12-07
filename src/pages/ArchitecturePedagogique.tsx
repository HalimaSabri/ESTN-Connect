import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ArchitecturePedagogique = () => {
  const { language, t } = useLanguage();

  const content = {
    fr: {
      title: "Architecture Pédagogique",
      subtitle: "Une approche structurée pour l'excellence académique",
      description: "L'architecture pédagogique de l'ESTN est conçue pour offrir un parcours d'apprentissage cohérent et progressif. Elle repose sur une structure modulaire qui permet aux étudiants d'acquérir des compétences fondamentales avant de se spécialiser. Cette approche garantit une formation complète et équilibrée, alliant théorie et pratique, tout en préparant les étudiants aux défis du monde professionnel.",
      principles: [
        "Progression pédagogique structurée",
        "Approche par compétences",
        "Alternance théorie-pratique",
        "Évaluation formative et sommative",
        "Accompagnement personnalisé"
      ],
      structure: [
        "Modules fondamentaux (Semestre 1-2)",
        "Modules de spécialisation (Semestre 3-4)",
        "Projets intégrateurs",
        "Stages en entreprise",
        "Projet de fin d'études"
      ],
      innovations: [
        "Pédagogie active et participative",
        "Utilisation des technologies numériques",
        "Apprentissage par projet",
        "Évaluation par compétences",
        "Développement des soft skills"
      ]
    },
    ar: {
      title: "الهيكل البيداغوجي",
      subtitle: "نهج منظم للتميز الأكاديمي",
      description: "الهيكل البيداغوجي لـESTN مصمم لتقديم مسار تعليمي متماسك وتدريجي. يعتمد على هيكل معياري يسمح للطلاب باكتساب المهارات الأساسية قبل التخصص. هذا النهج يضمن تكاملاً شاملاً ومتوازناً، يجمع بين النظرية والممارسة، مع إعداد الطلاب لتحديات العالم المهني.",
      principles: [
        "تقدم بيداغوجي منظم",
        "نهج قائم على المهارات",
        "التناوب بين النظرية والممارسة",
        "تقييم تكويني وإجمالي",
        "مرافقة شخصية"
      ],
      structure: [
        "الوحدات الأساسية (الفصل الدراسي 1-2)",
        "وحدات التخصص (الفصل الدراسي 3-4)",
        "المشاريع المتكاملة",
        "التدريب في الشركات",
        "مشروع نهاية الدراسات"
      ],
      innovations: [
        "بيداغوجيا نشطة ومشاركة",
        "استخدام التكنولوجيات الرقمية",
        "التعلم بالمشاريع",
        "التقييم حسب المهارات",
        "تطوير المهارات الشخصية"
      ]
    },
    en: {
      title: "Pedagogical Architecture",
      subtitle: "A structured approach for academic excellence",
      description: "The pedagogical architecture of ESTN is designed to offer a coherent and progressive learning path. It is based on a modular structure that allows students to acquire fundamental skills before specializing. This approach ensures a complete and balanced training, combining theory and practice, while preparing students for the challenges of the professional world.",
      principles: [
        "Structured pedagogical progression",
        "Competency-based approach",
        "Theory-practice alternation",
        "Formative and summative assessment",
        "Personalized support"
      ],
      structure: [
        "Fundamental modules (Semester 1-2)",
        "Specialization modules (Semester 3-4)",
        "Integrative projects",
        "Company internships",
        "End of studies project"
      ],
      innovations: [
        "Active and participatory pedagogy",
        "Use of digital technologies",
        "Project-based learning",
        "Competency assessment",
        "Soft skills development"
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
                {language === 'fr' ? 'Notre approche pédagogique' : 
                 language === 'ar' ? 'نهجنا البيداغوجي' : 
                 'Our pedagogical approach'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-gray-700 leading-relaxed text-lg">
                {currentContent.description}
              </p>
            </CardContent>
          </Card>

          {/* Three Column Layout */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Principles */}
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-200">
                <CardTitle className="text-xl font-bold text-green-800">
                  {language === 'fr' ? 'Principes' : 
                   language === 'ar' ? 'المبادئ' : 
                   'Principles'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {currentContent.principles.map((principle, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{principle}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Structure */}
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-200">
                <CardTitle className="text-xl font-bold text-blue-800">
                  {language === 'fr' ? 'Structure' : 
                   language === 'ar' ? 'الهيكل' : 
                   'Structure'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {currentContent.structure.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Innovations */}
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-purple-200">
                <CardTitle className="text-xl font-bold text-purple-800">
                  {language === 'fr' ? 'Innovations' : 
                   language === 'ar' ? 'الابتكارات' : 
                   'Innovations'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {currentContent.innovations.map((innovation, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{innovation}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Methodology Section */}
          <Card className="mt-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-yellow-50 border-b border-orange-200">
              <CardTitle className="text-xl font-bold text-orange-800">
                {language === 'fr' ? 'Notre méthodologie' : 
                 language === 'ar' ? 'منهجيتنا' : 
                 'Our methodology'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-lg mb-4 text-orange-800">
                    {language === 'fr' ? 'Phase d\'apprentissage' : 
                     language === 'ar' ? 'مرحلة التعلم' : 
                     'Learning phase'}
                  </h4>
                  <p className="text-gray-700 mb-4">
                    {language === 'fr' ? 
                      'Chaque module est structuré pour favoriser une progression logique des apprentissages, en commençant par les concepts fondamentaux pour aboutir à des applications complexes.' :
                      language === 'ar' ?
                      'كل وحدة منظمة لتعزيز تقدم منطقي للتعلم، بدءاً من المفاهيم الأساسية للوصول إلى تطبيقات معقدة.' :
                      'Each module is structured to promote a logical progression of learning, starting with fundamental concepts to reach complex applications.'}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-4 text-orange-800">
                    {language === 'fr' ? 'Évaluation continue' : 
                     language === 'ar' ? 'التقييم المستمر' : 
                     'Continuous assessment'}
                  </h4>
                  <p className="text-gray-700 mb-4">
                    {language === 'fr' ? 
                      'Des évaluations régulières permettent de mesurer les progrès et d\'ajuster les méthodes pédagogiques pour garantir le succès de chaque étudiant.' :
                      language === 'ar' ?
                      'التقييمات المنتظمة تسمح بقياس التقدم وتعديل الأساليب البيداغوجية لضمان نجاح كل طالب.' :
                      'Regular assessments make it possible to measure progress and adjust pedagogical methods to ensure the success of each student.'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="mt-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-brown-50 to-gray-50 border-b border-brown-200">
              <CardTitle className="text-xl font-bold text-brown-800">
                {language === 'fr' ? 'Contact pédagogique' : 
                 language === 'ar' ? 'التواصل البيداغوجي' : 
                 'Pedagogical contact'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-700 mb-4">
                  {language === 'fr' ? 'Pour toute question sur notre architecture pédagogique, notre équipe pédagogique est à votre disposition.' :
                   language === 'ar' ? 'لأي سؤال حول هيكلنا البيداغوجي، فريقنا البيداغوجي في خدمتكم.' :
                   'For any questions about our pedagogical architecture, our pedagogical team is at your disposal.'}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <div className="flex items-center gap-2 text-brown-600">
                    <span className="font-semibold">Email:</span>
                    <span>pedagogie@estn.ma</span>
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

export default ArchitecturePedagogique;
