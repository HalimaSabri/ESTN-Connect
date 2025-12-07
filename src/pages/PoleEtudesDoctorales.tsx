import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const PoleEtudesDoctorales = () => {
  const { language, t } = useLanguage();

  const content = {
    fr: {
      title: "Pôle des Études Doctorales",
      subtitle: "L'excellence de la recherche au cœur de nos formations",
      description: "L'UMP dispose d'un pôle des études doctorales constitué de trois pôles thématiques offrant des formations doctorales de haut niveau dans de nombreuses disciplines. Ces pôles sont hébergés au sein de facultés spécialisées, garantissant un environnement de recherche optimal pour les doctorants.",
      poles: [
        {
          name: "Sciences, Technologies, Ingénierie et Santé",
          establishment: "Faculté des Sciences",
          description: "Ce pôle couvre les disciplines scientifiques fondamentales, les technologies de pointe, l'ingénierie et les sciences de la santé, offrant un cadre de recherche innovant pour les doctorants.",
          disciplines: [
            "Physique",
            "Chimie",
            "Mathématiques",
            "Informatique",
            "Génie Civil",
            "Sciences de la Vie",
            "Médecine"
          ]
        },
        {
          name: "Sciences Humaines, Sociales et de l'Éducation",
          establishment: "Faculté des Lettres et des Sciences Humaines",
          description: "Ce pôle regroupe les disciplines qui étudient le comportement humain, les sociétés et les systèmes éducatifs, favorisant une approche interdisciplinaire de la recherche.",
          disciplines: [
            "Histoire",
            "Géographie",
            "Sociologie",
            "Psychologie",
            "Sciences de l'Éducation",
            "Linguistique",
            "Anthropologie"
          ]
        },
        {
          name: "Droit, Sciences Économiques et Gestion",
          establishment: "Faculté des Sciences Juridiques, Économiques et Sociales",
          description: "Ce pôle aborde les aspects juridiques, économiques et managériaux qui structurent nos sociétés contemporaines, préparant les chercheurs aux défis du monde professionnel.",
          disciplines: [
            "Droit Public",
            "Droit Privé",
            "Sciences Économiques",
            "Gestion",
            "Finance",
            "Marketing",
            "Commerce International"
          ]
        }
      ],
      objectives: [
        "Former des chercheurs de haut niveau",
        "Développer la recherche fondamentale et appliquée",
        "Promouvoir l'interdisciplinarité",
        "Renforcer les collaborations internationales",
        "Contribuer au développement socio-économique"
      ],
      advantages: [
        "Encadrement par des chercheurs expérimentés",
        "Accès à des laboratoires et équipements modernes",
        "Partenariats avec le secteur industriel",
        "Financements et bourses disponibles",
        "Réseau d'alumni dynamique"
      ]
    },
    ar: {
      title: "قطاع الدراسات الدكتوراه",
      subtitle: "تميز البحث في قلب تكويناتنا",
      description: "تمتلك UMP قطاع دراسات دكتوراه يتكون من ثلاثة قطاعات موضوعية تقدم تكوينات دكتوراه من مستوى عالٍ في العديد من التخصصات. توجد هذه القطارات داخل كليات متخصصة، مما يضمن بيئة بحث مثالية للدكاترة.",
      poles: [
        {
          name: "العلوم، التكنولوجيا، الهندسة والصحة",
          establishment: "كلية العلوم",
          description: "يغطي هذا القطاع التخصصات العلمية الأساسية، والتكنولوجيات المتقدمة، والهندسة وعلوم الصحة، ويقدم إطار بحثي مبتكر للدكاترة.",
          disciplines: [
            "الفيزياء",
            "الكيمياء",
            "الرياضيات",
            "المعلوماتية",
            "الهندسة المدنية",
            "علوم الحياة",
            "الطب"
          ]
        },
        {
          name: "العلوم الإنسانية، الاجتماعية والتربية",
          establishment: "كلية الآداب والعلوم الإنسانية",
          description: "يجمع هذا القطاع التخصصات التي تدرس السلوك البشري، والمجتمعات والأنظمة التعليمية، مما يعزز النهج متعدد التخصصات في البحث.",
          disciplines: [
            "التاريخ",
            "الجغرافيا",
            "علم الاجتماع",
            "علم النفس",
            "علوم التربية",
            "اللسانيات",
            "الأنثروبولوجيا"
          ]
        },
        {
          name: "القانون، العلوم الاقتصادية والإدارة",
          establishment: "كلية العلوم القانونية، الاقتصادية والاجتماعية",
          description: "يتناول هذا القطار الجوانب القانونية والاقتصادية والإدارية التي هيكل مجتمعاتنا المعاصرة، مما يعد الباحثين لتحديات العالم المهني.",
          disciplines: [
            "القانون العام",
            "القانون الخاص",
            "العلوم الاقتصادية",
            "الإدارة",
            "التمويل",
            "التسويق",
            "التجارة الدولية"
          ]
        }
      ],
      objectives: [
        "تكوين باحثين من مستوى عالٍ",
        "تطوير البحث الأساسي والتطبيقي",
        "تعزيز التعددية التخصصية",
        "تعزيز التعاون الدولي",
        "المساهمة في التنمية الاجتماعية والاقتصادية"
      ],
      advantages: [
        "إشراف باحثين ذوي خبرة",
        "الوصول إلى مختبرات ومعدات حديثة",
        "شراكات مع القطاع الصناعي",
        "تمويلات ومنح متاحة",
        "شبكة خريجين ديناميكية"
      ]
    },
    en: {
      title: "Doctoral Studies Pole",
      subtitle: "Research excellence at the heart of our training programs",
      description: "UMP has a doctoral studies pole consisting of three thematic poles offering high-level doctoral training in many disciplines. These poles are housed within specialized faculties, ensuring an optimal research environment for doctoral students.",
      poles: [
        {
          name: "Sciences, Technologies, Engineering and Health",
          establishment: "Faculty of Sciences",
          description: "This pole covers fundamental scientific disciplines, cutting-edge technologies, engineering and health sciences, offering an innovative research framework for doctoral students.",
          disciplines: [
            "Physics",
            "Chemistry",
            "Mathematics",
            "Computer Science",
            "Civil Engineering",
            "Life Sciences",
            "Medicine"
          ]
        },
        {
          name: "Humanities, Social Sciences and Education",
          establishment: "Faculty of Letters and Humanities",
          description: "This pole brings together disciplines that study human behavior, societies and educational systems, promoting an interdisciplinary approach to research.",
          disciplines: [
            "History",
            "Geography",
            "Sociology",
            "Psychology",
            "Education Sciences",
            "Linguistics",
            "Anthropology"
          ]
        },
        {
          name: "Law, Economic Sciences and Management",
          establishment: "Faculty of Legal, Economic and Social Sciences",
          description: "This pole addresses the legal, economic and managerial aspects that structure our contemporary societies, preparing researchers for the challenges of the professional world.",
          disciplines: [
            "Public Law",
            "Private Law",
            "Economic Sciences",
            "Management",
            "Finance",
            "Marketing",
            "International Trade"
          ]
        }
      ],
      objectives: [
        "Train high-level researchers",
        "Develop fundamental and applied research",
        "Promote interdisciplinarity",
        "Strengthen international collaborations",
        "Contribute to socio-economic development"
      ],
      advantages: [
        "Supervision by experienced researchers",
        "Access to modern laboratories and equipment",
        "Partnerships with the industrial sector",
        "Funding and scholarships available",
        "Dynamic alumni network"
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
                {language === 'fr' ? 'Présentation du pôle' : 
                 language === 'ar' ? 'تقديم القطاع' : 
                 'Pole presentation'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-gray-700 leading-relaxed text-lg">
                {currentContent.description}
              </p>
            </CardContent>
          </Card>

          {/* Thematic Poles */}
          <div className="space-y-8 mb-12">
            {currentContent.poles.map((pole, index) => (
              <Card key={index} className="shadow-lg border-brown-200">
                <CardHeader className={`bg-gradient-to-r ${
                  index === 0 ? 'from-blue-50 to-indigo-50 border-blue-200' :
                  index === 1 ? 'from-green-50 to-emerald-50 border-green-200' :
                  'from-purple-50 to-pink-50 border-purple-200'
                } border-b`}>
                  <CardTitle className={`text-2xl font-bold ${
                    index === 0 ? 'text-blue-800' :
                    index === 1 ? 'text-green-800' :
                    'text-purple-800'
                  }`}>
                    {pole.name}
                  </CardTitle>
                  <div className={`text-lg font-semibold ${
                    index === 0 ? 'text-blue-600' :
                    index === 1 ? 'text-green-600' :
                    'text-purple-600'
                  }`}>
                    {pole.establishment}
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {pole.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-lg mb-3 text-gray-800">
                      {language === 'fr' ? 'Disciplines couvertes' : 
                       language === 'ar' ? 'التخصصات المغطاة' : 
                       'Covered disciplines'}
                    </h4>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {pole.disciplines.map((discipline, discIndex) => (
                        <div key={discIndex} className={`flex items-center gap-2 p-2 rounded-lg bg-${
                          index === 0 ? 'blue-50' :
                          index === 1 ? 'green-50' :
                          'purple-50'
                        } border border-${
                          index === 0 ? 'blue-200' :
                          index === 1 ? 'green-200' :
                          'purple-200'
                        }`}>
                          <div className={`w-4 h-4 bg-${
                            index === 0 ? 'blue-600' :
                            index === 1 ? 'green-600' :
                            'purple-600'
                          } rounded-full flex-shrink-0`}></div>
                          <span className="text-gray-700 text-sm">{discipline}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Objectives and Advantages */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Objectives */}
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-yellow-50 border-b border-orange-200">
                <CardTitle className="text-xl font-bold text-orange-800">
                  {language === 'fr' ? 'Objectifs' : 
                   language === 'ar' ? 'الأهداف' : 
                   'Objectives'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {currentContent.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-orange-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{objective}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Advantages */}
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50 border-b border-red-200">
                <CardTitle className="text-xl font-bold text-red-800">
                  {language === 'fr' ? 'Avantages' : 
                   language === 'ar' ? 'المزايا' : 
                   'Advantages'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {currentContent.advantages.map((advantage, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{advantage}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Summary Table */}
          <Card className="shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-brown-50 to-gray-50 border-b border-brown-200">
              <CardTitle className="text-xl font-bold text-brown-800">
                {language === 'fr' ? 'Résumé des pôles thématiques' : 
                 language === 'ar' ? 'ملخص القطارات الموضوعية' : 
                 'Summary of thematic poles'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-brown-100">
                      <th className="border border-brown-300 px-4 py-3 text-left font-semibold text-brown-800">
                        {language === 'fr' ? 'Pôle Thématique' : 
                         language === 'ar' ? 'القطار الموضوعي' : 
                         'Thematic Pole'}
                      </th>
                      <th className="border border-brown-300 px-4 py-3 text-left font-semibold text-brown-800">
                        {language === 'fr' ? 'Établissement' : 
                         language === 'ar' ? 'المؤسسة' : 
                         'Establishment'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentContent.poles.map((pole, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border border-brown-300 px-4 py-3">
                          <div className={`font-semibold ${
                            index === 0 ? 'text-blue-700' :
                            index === 1 ? 'text-green-700' :
                            'text-purple-700'
                          }`}>
                            {pole.name}
                          </div>
                        </td>
                        <td className="border border-brown-300 px-4 py-3">
                          <div className="text-gray-700">
                            {pole.establishment}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="mt-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-brown-50 to-orange-50 border-b border-brown-200">
              <CardTitle className="text-xl font-bold text-brown-800">
                {language === 'fr' ? 'Contact doctoral' : 
                 language === 'ar' ? 'التواصل الدكتوراه' : 
                 'Doctoral contact'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-700 mb-4">
                  {language === 'fr' ? 'Pour toute information sur nos études doctorales, contactez le secrétariat du pôle.' :
                   language === 'ar' ? 'لأي معلومات حول دراساتنا الدكتوراه، تواصل مع أمانة القطاع.' :
                   'For any information about our doctoral studies, contact the pole secretariat.'}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <div className="flex items-center gap-2 text-brown-600">
                    <span className="font-semibold">Email:</span>
                    <span>doctoral@ump.ma</span>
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

export default PoleEtudesDoctorales;
