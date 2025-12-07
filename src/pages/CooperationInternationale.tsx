import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CooperationInternationale = () => {
  const { language, t } = useLanguage();

  const content = {
    fr: {
      title: "Coopération Internationale",
      subtitle: "Ouvrir les horizons vers l'excellence mondiale",
      description: "La coopération internationale de l'Université Mohamed Premier s'inscrit dans une vision d'ouverture et d'intégration dans l'espace mondial de l'enseignement supérieur et de la recherche. Ces partenariats internationaux favorisent la mobilité des étudiants et des chercheurs, le transfert de connaissances et le développement de collaborations scientifiques d'excellence.",
      objectifs: [
        "Développer des partenariats stratégiques avec des universités prestigieuses",
        "Faciliter la mobilité internationale des étudiants et chercheurs",
        "Promouvoir la recherche collaborative au niveau mondial",
        "Renforcer la visibilité internationale de l'université",
        "Contribuer à l'internationalisation des programmes de formation"
      ],
      partenaires: [
        {
          region: "Europe",
          description: "Collaboration étroite avec des universités européennes de renom pour des programmes d'échange, de recherche conjointe et de double diplôme.",
          universites: [
            "Université de Paris-Saclay (France)",
            "Université de Barcelone (Espagne)",
            "Université de Bologne (Italie)",
            "Université Technique de Munich (Allemagne)",
            "Université de Louvain (Belgique)"
          ],
          programmes: ["Erasmus+", "Bourses d'excellence", "Recherche conjointe", "Double diplôme"]
        },
        {
          region: "Amérique du Nord",
          description: "Partenariats avec des universités nord-américaines leaderes pour promouvoir l'innovation et la recherche technologique.",
          universites: [
            "Université de Montréal (Canada)",
            "Université Laval (Canada)",
            "Université du Québec (Canada)",
            "Université de l'État du Michigan (USA)",
            "Université de l'Arizona (USA)"
          ],
          programmes: ["Mobilité étudiante", "Recherche collaborative", "Stages internationaux", "Séminaires conjoints"]
        },
        {
          region: "Afrique et Moyen-Orient",
          description: "Renforcement des liens avec les universités africaines et moyen-orientales pour développer la coopération Sud-Sud.",
          universites: [
            "Université Cadi Ayyad (Maroc)",
            "Université Mohammed V (Maroc)",
            "Université d'Alger (Algérie)",
            "Université de Tunis (Tunisie)",
            "Université du Caire (Égypte)",
            "Université King Saud (Arabie Saoudite)"
          ],
          programmes: ["Coopération Sud-Sud", "Recherche régionale", "Échanges académiques", "Projets de développement"]
        },
        {
          region: "Asie",
          description: "Établissement de partenariats avec des universités asiatiques dynamiques pour explorer de nouvelles opportunités de collaboration.",
          universites: [
            "Université de Pékin (Chine)",
            "Université Fudan (Chine)",
            "Université de Tokyo (Japon)",
            "Université Nationale de Séoul (Corée du Sud)",
            "Université de Singapour (Singapour)"
          ],
          programmes: ["Échanges culturels", "Recherche technologique", "Innovation", "Entrepreneuriat"]
        }
      ],
      programmes: [
        {
          nom: "Programme Erasmus+",
          description: "Mobilité étudiante et enseignante avec les universités européennes partenaires pour des séjours d'études et de recherche.",
          type: "Échanges",
          duree: "1-2 semestres",
          financement: "Bourse Erasmus+",
          benefices: ["Crédits ECTS", "Reconnaissance internationale", "Expérience culturelle"]
        },
        {
          nom: "Bourses d'Excellence",
          description: "Soutien financier aux étudiants méritants pour poursuivre leurs études dans des universités partenaires prestigieuses.",
          type: "Financement",
          duree: "1-3 ans",
          financement: "Bourse complète",
          benefices: ["Couverture complète", "Recherche", "Logement", "Assurance"]
        },
        {
          nom: "Double Diplôme",
          description: "Programmes menant à l'obtention simultanée de diplômes de l'UMP et d'une université partenaire.",
          type: "Formation",
          duree: "2-4 ans",
          financement: "Variable selon l'accord",
          benefices: ["Deux diplômes", "Reconnaissance internationale", "Avantage concurrentiel"]
        },
        {
          nom: "Recherche Collaborative",
          description: "Projets de recherche conjoints entre laboratoires de l'UMP et des institutions partenaires internationales.",
          type: "Recherche",
          duree: "1-3 ans",
          financement: "Subventions internationales",
          benefices: ["Publications conjointes", "Innovation", "Transfert de savoir"]
        }
      ],
      statistiques: [
        { label: "Universités partenaires", valeur: "50+" },
        { label: "Étudiants en mobilité", valeur: "200+" },
        { label: "Projets de recherche", valeur: "30+" },
        { label: "Pays représentés", valeur: "25+" },
        { label: "Accords de coopération", valeur: "40+" }
      ],
      avantages: [
        "Excellence académique et reconnaissance internationale",
        "Développement des compétences interculturelles",
        "Opportunités de carrière internationales",
        "Accès à des infrastructures de recherche avancées",
        "Enrichissement personnel et professionnel"
      ],
      contact: {
        email: "cooperation.internationale@ump.ma",
        telephone: "+212 5XX-XXX-XXX",
        adresse: "Campus Universitaire, Oujda, Maroc"
      }
    },
    ar: {
      title: "التعاون الدولي",
      subtitle: "فتح الآفاق نحو التميز العالمي",
      description: "التعاون الدولي لجامعة محمد الأول يندرج في رؤية منفتحة ومندمجة في الفضاء العالمي للتعليم العالي والبحث. هذه الشراكات الدولية تعزز تنقل الطلاب والباحثين، ونقل المعارف، وتطوير التعاونات العلمية المتميزة.",
      objectifs: [
        "تطوير شراكات استراتيجية مع جامعات مرموقة",
        "تسهيل التنقل الدولي للطلاب والباحثين",
        "تعزيز البحث التعاوني على المستوى العالمي",
        "تعزيز الظهور الدولي للجامعة",
        "المساهمة في تدويل برامج التكوين"
      ],
      partenaires: [
        {
          region: "أوروبا",
          description: "تعاون وثيق مع جامعات أوروبية شهيرة لبرامج التبادل والبحث المشترك والشهادة المزدوجة.",
          universites: [
            "جامعة باريس ساكلي (فرنسا)",
            "جامعة برشلونة (إسبانيا)",
            "جامعة بولونيا (إيطاليا)",
            "جامعة ميونخ التقنية (ألمانيا)",
            "جامعة لوفان (بلجيكا)"
          ],
          programmes: ["Erasmus+", "منح التميز", "البحث المشترك", "الشهادة المزدوجة"]
        },
        {
          region: "أمريكا الشمالية",
          description: "شراكات مع جامعات أمريكية شمالية رائدة لتعزيز الابتكار والبحث التكنولوجي.",
          universites: [
            "جامعة مونتريال (كندا)",
            "جامعة لافال (كندا)",
            "جامعة كيبيك (كندا)",
            "جامعة ميشيغان (الولايات المتحدة)",
            "جامعة أريزونا (الولايات المتحدة)"
          ],
          programmes: ["تنقل الطلاب", "البحث التعاوني", "التدريب الدولي", "ندوات مشتركة"]
        },
        {
          region: "أفريقيا والشرق الأوسط",
          description: "تعزيز الروابط مع الجامعات الأفريقية والشرق أوسطية لتطوير التعاون جنوب-جنوب.",
          universites: [
            "جامعة القاضي عياض (المغرب)",
            "جامعة محمد الخامس (المغرب)",
            "جامعة الجزائر (الجزائر)",
            "جامعة تونس (تونس)",
            "جامعة القاهرة (مصر)",
            "جامعة الملك سعود (المملكة العربية السعودية)"
          ],
          programmes: ["التعاون جنوب-جنوب", "البحث الإقليمي", "التبادلات الأكاديمية", "مشاريع التنمية"]
        },
        {
          region: "آسيا",
          description: "إقامة شراكات مع جامعات آسيوية ديناميكية لاستكشاف فرص تعاون جديدة.",
          universites: [
            "جامعة بكين (الصين)",
            "جامعة فودان (الصين)",
            "جامعة طوكيو (اليابان)",
            "الجامعة الوطنية في سيول (كوريا الجنوبية)",
            "جامعة سنغافورة (سنغافورة)"
          ],
          programmes: ["التبادلات الثقافية", "البحث التكنولوجي", "الابتكار", "ريادة الأعمال"]
        }
      ],
      programmes: [
        {
          nom: "برنامج Erasmus+",
          description: "تنقل الطلاب والأساتذة مع الجامعات الأوروبية الشريكة لإقامات دراسية وبحثية.",
          type: "التبادلات",
          duree: "1-2 فصول دراسية",
          financement: "منحة Erasmus+",
          benefices: ["اعتمادات ECTS", "الاعتراف الدولي", "التجربة الثقافية"]
        },
        {
          nom: "منح التميز",
          description: "دعم مالي للطلاب المتفوقين لمتابعة دراساتهم في جامعات شريكة مرموقة.",
          type: "التمويل",
          duree: "1-3 سنوات",
          financement: "منحة كاملة",
          benefices: ["تغطية كاملة", "بحث", "سكن", "تأمين"]
        },
        {
          nom: "الشهادة المزدوجة",
          description: "برامج تؤدي إلى الحصول على شهادات من جامعة محمد الأول وجامعة شريكة في نفس الوقت.",
          type: "التكوين",
          duree: "2-4 سنوات",
          financement: "متغير حسب الاتفاق",
          benefices: ["شهادتان", "الاعتراف الدولي", "ميزة تنافسية"]
        },
        {
          nom: "البحث التعاوني",
          description: "مشاريع بحثية مشتركة بين مختبرات جامعة محمد الأول والمؤسسات الشريكة الدولية.",
          type: "البحث",
          duree: "1-3 سنوات",
          financement: "منح دولية",
          benefices: ["منشورات مشتركة", "ابتكار", "نقل المعرفة"]
        }
      ],
      statistiques: [
        { label: "الجامعات الشريكة", valeur: "50+" },
        { label: "الطلاب المتنقلين", valeur: "200+" },
        { label: "مشاريع البحث", valeur: "30+" },
        { label: "البلدان الممثلة", valeur: "25+" },
        { label: "اتفاقات التعاون", valeur: "40+" }
      ],
      avantages: [
        "التميز الأكاديمي والاعتراف الدولي",
        "تطوير المهارات بين الثقافات",
        "فرص مهنية دولية",
        "الوصول إلى بنية تحتية بحثية متقدمة",
        "إثراء شخصي ومهني"
      ],
      contact: {
        email: "cooperation.internationale@ump.ma",
        telephone: "+212 5XX-XXX-XXX",
        adresse: "الحرم الجامعي، وجدة، المغرب"
      }
    },
    en: {
      title: "International Cooperation",
      subtitle: "Opening horizons towards global excellence",
      description: "International cooperation at Mohamed First University is part of a vision of openness and integration into the global space of higher education and research. These international partnerships promote the mobility of students and researchers, knowledge transfer, and the development of excellent scientific collaborations.",
      objectifs: [
        "Develop strategic partnerships with prestigious universities",
        "Facilitate international mobility of students and researchers",
        "Promote collaborative research at global level",
        "Strengthen the international visibility of the university",
        "Contribute to the internationalization of training programs"
      ],
      partenaires: [
        {
          region: "Europe",
          description: "Close collaboration with renowned European universities for exchange programs, joint research, and dual degree programs.",
          universites: [
            "Paris-Saclay University (France)",
            "University of Barcelona (Spain)",
            "University of Bologna (Italy)",
            "Technical University of Munich (Germany)",
            "University of Louvain (Belgium)"
          ],
          programmes: ["Erasmus+", "Excellence scholarships", "Joint research", "Dual degree"]
        },
        {
          region: "North America",
          description: "Partnerships with leading North American universities to promote innovation and technological research.",
          universites: [
            "University of Montreal (Canada)",
            "Laval University (Canada)",
            "University of Quebec (Canada)",
            "Michigan State University (USA)",
            "University of Arizona (USA)"
          ],
          programmes: ["Student mobility", "Collaborative research", "International internships", "Joint seminars"]
        },
        {
          region: "Africa and Middle East",
          description: "Strengthening ties with African and Middle Eastern universities to develop South-South cooperation.",
          universites: [
            "Cadi Ayyad University (Morocco)",
            "Mohammed V University (Morocco)",
            "University of Algiers (Algeria)",
            "University of Tunis (Tunisia)",
            "Cairo University (Egypt)",
            "King Saud University (Saudi Arabia)"
          ],
          programmes: ["South-South cooperation", "Regional research", "Academic exchanges", "Development projects"]
        },
        {
          region: "Asia",
          description: "Establishing partnerships with dynamic Asian universities to explore new collaboration opportunities.",
          universites: [
            "Peking University (China)",
            "Fudan University (China)",
            "University of Tokyo (Japan)",
            "Seoul National University (South Korea)",
            "National University of Singapore (Singapore)"
          ],
          programmes: ["Cultural exchanges", "Technological research", "Innovation", "Entrepreneurship"]
        }
      ],
      programmes: [
        {
          nom: "Erasmus+ Program",
          description: "Student and teacher mobility with European partner universities for study and research stays.",
          type: "Exchanges",
          duree: "1-2 semesters",
          financement: "Erasmus+ scholarship",
          benefices: ["ECTS credits", "International recognition", "Cultural experience"]
        },
        {
          nom: "Excellence Scholarships",
          description: "Financial support for meritorious students to pursue their studies in prestigious partner universities.",
          type: "Funding",
          duree: "1-3 years",
          financement: "Full scholarship",
          benefices: ["Full coverage", "Research", "Housing", "Insurance"]
        },
        {
          nom: "Dual Degree",
          description: "Programs leading to simultaneous obtaining of degrees from UMP and a partner university.",
          type: "Training",
          duree: "2-4 years",
          financement: "Variable depending on agreement",
          benefices: ["Two degrees", "International recognition", "Competitive advantage"]
        },
        {
          nom: "Collaborative Research",
          description: "Joint research projects between UMP laboratories and international partner institutions.",
          type: "Research",
          duree: "1-3 years",
          financement: "International grants",
          benefices: ["Joint publications", "Innovation", "Knowledge transfer"]
        }
      ],
      statistiques: [
        { label: "Partner universities", valeur: "50+" },
        { label: "Mobile students", valeur: "200+" },
        { label: "Research projects", valeur: "30+" },
        { label: "Represented countries", valeur: "25+" },
        { label: "Cooperation agreements", valeur: "40+" }
      ],
      avantages: [
        "Academic excellence and international recognition",
        "Development of intercultural skills",
        "International career opportunities",
        "Access to advanced research infrastructure",
        "Personal and professional enrichment"
      ],
      contact: {
        email: "cooperation.internationale@ump.ma",
        telephone: "+212 5XX-XXX-XXX",
        adresse: "University Campus, Oujda, Morocco"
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
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-2xl font-bold text-brown-800">
                {language === 'fr' ? 'Notre vision internationale' : 
                 language === 'ar' ? 'رؤيتنا الدولية' : 
                 'Our international vision'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-gray-700 leading-relaxed text-lg">
                {currentContent.description}
              </p>
            </CardContent>
          </Card>

          {/* Statistics */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-purple-200">
              <CardTitle className="text-xl font-bold text-purple-800">
                {language === 'fr' ? 'Nos réalisations en chiffres' : 
                 language === 'ar' ? 'إنجازاتنا بالأرقام' : 
                 'Our achievements in numbers'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {currentContent.statistiques.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-purple-800 mb-2">
                      {stat.valeur}
                    </div>
                    <div className="text-sm text-purple-600">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Objectives */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-200">
              <CardTitle className="text-xl font-bold text-blue-800">
                {language === 'fr' ? 'Objectifs stratégiques' : 
                 language === 'ar' ? 'الأهداف الاستراتيجية' : 
                 'Strategic objectives'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentContent.objectifs.map((objectif, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <span className="text-blue-800">{objectif}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* International Partners */}
          <div className="space-y-8 mb-12">
            {currentContent.partenaires.map((partenaire, index) => (
              <Card key={index} className="shadow-lg border-brown-200">
                <CardHeader className={`bg-gradient-to-r ${
                  index === 0 ? 'from-green-50 to-emerald-50 border-green-200' :
                  index === 1 ? 'from-orange-50 to-yellow-50 border-orange-200' :
                  index === 2 ? 'from-red-50 to-rose-50 border-red-200' :
                  'from-indigo-50 to-blue-50 border-indigo-200'
                } border-b`}>
                  <CardTitle className={`text-xl font-bold ${
                    index === 0 ? 'text-green-800' :
                    index === 1 ? 'text-orange-800' :
                    index === 2 ? 'text-red-800' :
                    'text-indigo-800'
                  }`}>
                    {partenaire.region}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {partenaire.description}
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className={`font-semibold text-lg mb-3 ${
                        index === 0 ? 'text-green-700' :
                        index === 1 ? 'text-orange-700' :
                        index === 2 ? 'text-red-700' :
                        'text-indigo-700'
                      }`}>
                        {language === 'fr' ? 'Universités partenaires' : 
                         language === 'ar' ? 'الجامعات الشريكة' : 
                         'Partner universities'}
                      </h4>
                      <div className="space-y-2">
                        {partenaire.universites.map((universite, uniIndex) => (
                          <div key={uniIndex} className={`flex items-center gap-2 p-2 rounded ${
                            index === 0 ? 'bg-green-100 text-green-700' :
                            index === 1 ? 'bg-orange-100 text-orange-700' :
                            index === 2 ? 'bg-red-100 text-red-700' :
                            'bg-indigo-100 text-indigo-700'
                          }`}>
                            <div className={`w-2 h-2 rounded-full ${
                              index === 0 ? 'bg-green-600' :
                              index === 1 ? 'bg-orange-600' :
                              index === 2 ? 'bg-red-600' :
                              'bg-indigo-600'
                            }`}></div>
                            <span className="text-sm">{universite}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className={`font-semibold text-lg mb-3 ${
                        index === 0 ? 'text-green-700' :
                        index === 1 ? 'text-orange-700' :
                        index === 2 ? 'text-red-700' :
                        'text-indigo-700'
                      }`}>
                        {language === 'fr' ? 'Programmes' : 
                         language === 'ar' ? 'البرامج' : 
                         'Programs'}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {partenaire.programmes.map((programme, progIndex) => (
                          <span key={progIndex} className={`px-3 py-1 rounded-full text-sm font-medium ${
                            index === 0 ? 'bg-green-100 text-green-700 border border-green-200' :
                            index === 1 ? 'bg-orange-100 text-orange-700 border border-orange-200' :
                            index === 2 ? 'bg-red-100 text-red-700 border border-red-200' :
                            'bg-indigo-100 text-indigo-700 border border-indigo-200'
                          }`}>
                            {programme}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Programs */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-yellow-50 to-orange-50 border-b border-yellow-200">
              <CardTitle className="text-xl font-bold text-yellow-800">
                {language === 'fr' ? 'Programmes internationaux' : 
                 language === 'ar' ? 'البرامج الدولية' : 
                 'International programs'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {currentContent.programmes.map((programme, index) => (
                  <div key={index} className="border border-yellow-200 rounded-lg p-6 bg-yellow-50">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <h3 className="text-lg font-bold text-yellow-800 mb-2 md:mb-0">
                        {programme.nom}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-yellow-200 text-yellow-800 rounded-full text-sm font-medium">
                          {programme.type}
                        </span>
                        <span className="px-3 py-1 bg-yellow-200 text-yellow-800 rounded-full text-sm font-medium">
                          {programme.duree}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4">
                      {programme.description}
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-yellow-700 mb-2">
                          {language === 'fr' ? 'Financement :' : 
                           language === 'ar' ? 'التمويل :' : 
                           'Funding:'}
                        </h4>
                        <p className="text-yellow-600">{programme.financement}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-yellow-700 mb-2">
                          {language === 'fr' ? 'Bénéfices :' : 
                           language === 'ar' ? 'المزايا :' : 
                           'Benefits:'}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {programme.benefices.map((benefice, benefIndex) => (
                            <span key={benefIndex} className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-sm">
                              {benefice}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Advantages */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-200">
              <CardTitle className="text-xl font-bold text-green-800">
                {language === 'fr' ? 'Avantages de la coopération' : 
                 language === 'ar' ? 'مزايا التعاون' : 
                 'Cooperation advantages'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {currentContent.avantages.map((avantage, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <span className="text-gray-700">{avantage}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-brown-50 to-gray-50 border-b border-brown-200">
              <CardTitle className="text-xl font-bold text-brown-800">
                {language === 'fr' ? 'Contact coopération internationale' : 
                 language === 'ar' ? 'التواصل التعاون الدولي' : 
                 'International cooperation contact'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-700 mb-6">
                  {language === 'fr' ? 'Pour développer un partenariat international, contactez notre service de coopération internationale.' :
                   language === 'ar' ? 'لتطوير شراكة دولية، تواصل مع مصلحة التعاون الدولي.' :
                   'To develop an international partnership, contact our international cooperation service.'}
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-brown-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <div className="w-6 h-6 bg-white rounded-full"></div>
                    </div>
                    <p className="font-semibold text-brown-800 mb-1">
                      {language === 'fr' ? 'Email' : 
                       language === 'ar' ? 'البريد الإلكتروني' : 
                       'Email'}
                    </p>
                    <p className="text-brown-600">{currentContent.contact.email}</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-brown-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <div className="w-6 h-6 bg-white rounded-full"></div>
                    </div>
                    <p className="font-semibold text-brown-800 mb-1">
                      {language === 'fr' ? 'Téléphone' : 
                       language === 'ar' ? 'الهاتف' : 
                       'Phone'}
                    </p>
                    <p className="text-brown-600">{currentContent.contact.telephone}</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-brown-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <div className="w-6 h-6 bg-white rounded-full"></div>
                    </div>
                    <p className="font-semibold text-brown-800 mb-1">
                      {language === 'fr' ? 'Adresse' : 
                       language === 'ar' ? 'العنوان' : 
                       'Address'}
                    </p>
                    <p className="text-brown-600">{currentContent.contact.adresse}</p>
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

export default CooperationInternationale;
