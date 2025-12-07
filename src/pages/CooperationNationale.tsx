import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CooperationNationale = () => {
  const { language, t } = useLanguage();

  const content = {
    fr: {
      title: "Coopération Nationale",
      subtitle: "Renforcer les partenariats pour le développement régional",
      description: "La coopération nationale de l'Université Mohamed Premier s'inscrit dans une démarche stratégique visant à renforcer les liens avec les institutions nationales, les collectivités territoriales et le secteur socio-économique. Ces partenariats permettent de créer des synergies favorables au développement de la recherche, de la formation et de l'innovation.",
      objectifs: [
        "Développer des partenariats stratégiques avec les institutions nationales",
        "Renforcer la collaboration avec les collectivités territoriales",
        "Faciliter l'insertion professionnelle des diplômés",
        "Promouvoir la recherche collaborative",
        "Contribuer au développement socio-économique régional"
      ],
      partenaires: [
        {
          type: "Institutions Gouvernementales",
          description: "Collaboration étroite avec les ministères et les agences gouvernementales pour aligner la formation et la recherche sur les priorités nationales.",
          exemples: [
            "Ministère de l'Enseignement Supérieur",
            "Ministère de l'Industrie",
            "Ministère de l'Économie et des Finances",
            "Agence Nationale de Promotion de la Recherche Scientifique"
          ]
        },
        {
          type: "Collectivités Territoriales",
          description: "Partenariats actifs avec les régions, provinces et municipalités pour répondre aux besoins locaux et promouvoir le développement territorial.",
          exemples: [
            "Conseil de la Région de l'Oriental",
            "Wilaya d'Oujda",
            "Communes de la région",
            "Agences de développement régional"
          ]
        },
        {
          type: "Secteur Privé",
          description: "Collaboration avec les entreprises nationales pour développer des programmes de formation adaptés aux besoins du marché du travail.",
          exemples: [
            "Confédération Générale des Entreprises du Maroc (CGEM)",
            "Fédérations professionnelles",
            "PME et grandes entreprises nationales",
            "Incubateurs et accélérateurs"
          ]
        },
        {
          type: "Institutions de Recherche",
          description: "Synergies avec les centres de recherche nationaux et les universités marocaines pour mutualiser les compétences et les ressources.",
          exemples: [
            "Centre National pour la Recherche Scientifique et Technique",
            "Universités marocaines partenaires",
            "Écoles d'ingénieurs et de commerce",
            "Instituts spécialisés"
          ]
        }
      ],
      projets: [
        {
          nom: "Programme d'Innovation Régionale",
          description: "Développement de projets innovants en collaboration avec les acteurs locaux pour répondre aux défis spécifiques de la région.",
          partenaires: ["Conseil Régional", "Entreprises locales", "Startups"],
          impact: "Création de 50+ projets innovants et 200+ emplois"
        },
        {
          nom: "Formation Continue pour les Entreprises",
          description: "Programmes de formation sur mesure pour les employés des entreprises nationales afin d'améliorer leurs compétences.",
          partenaires: ["CGEM", "Entreprises industrielles", "Services publics"],
          impact: "Formation de 1000+ professionnels par an"
        },
        {
          nom: "Recherche Collaborative",
          description: "Projets de recherche conjoints entre l'université et les institutions nationales sur des thématiques d'intérêt commun.",
          partenaires: ["CNRST", "Ministères", "Centres de recherche"],
          impact: "Publication de 30+ publications et 5 brevets"
        }
      ],
      avantages: [
        "Accès à un réseau étendu de partenaires nationaux",
        "Opportunités de financement pour les projets",
        "Visibilité et reconnaissance au niveau national",
        "Développement de compétences professionnelles",
        "Contribution directe au développement du pays"
      ],
      contact: {
        email: "cooperation.nationale@ump.ma",
        telephone: "+212 5XX-XXX-XXX",
        adresse: "Campus Universitaire, Oujda, Maroc"
      }
    },
    ar: {
      title: "التعاون الوطني",
      subtitle: "تعزيز الشراكات من أجل التنمية الإقليمية",
      description: "التعاون الوطني لجامعة محمد الأول يندرج في مقاربة استراتيجية تهدف إلى تعزيز العلاقات مع المؤسسات الوطنية والجماعات الترابية والقطاع الاجتماعي والاقتصادي. هذه الشراكات تتيح خلق تآثيرات إيجابية لتطوير البحث والتكوين والابتكار.",
      objectifs: [
        "تطوير شراكات استراتيجية مع المؤسسات الوطنية",
        "تعزيز التعاون مع الجماعات الترابية",
        "تسهيل الإدماج المهني للخريجين",
        "تعزيز البحث التعاوني",
        "المساهمة في التنمية الاجتماعية والاقتصادية الإقليمية"
      ],
      partenaires: [
        {
          type: "المؤسسات الحكومية",
          description: "تعاون وثيق مع الوزارات والوكالات الحكومية لمواءمة التكوين والبحث مع الأولويات الوطنية.",
          exemples: [
            "وزارة التعليم العالي",
            "وزارة الصناعة",
            "وزارة الاقتصاد والمالية",
            "الوكالة الوطنية لتشجيع البحث العلمي"
          ]
        },
        {
          type: "الجماعات الترابية",
          description: "شراكات نشطة مع الجهات والعمالات والجماعات للاستجابة للاحتياجات المحلية وتعزيز التنمية الترابية.",
          exemples: [
            "مجلس جهة الشرق",
            "عمالة وجدة",
            "جماعات المنطقة",
            "وكالات التنمية الإقليمية"
          ]
        },
        {
          type: "القطاع الخاص",
          description: "تعاون مع الشركات الوطنية لتطوير برامج تكوين متكيفة مع احتياجات سوق الشغل.",
          exemples: [
            "الاتحاد العام لمقاولات المغرب (CGEM)",
            "ال federations المهنية",
            "المقاولات الصغرى والكبرى الوطنية",
            "محوض الأفكار ومسرعات النمو"
          ]
        },
        {
          type: "مؤسسات البحث",
          description: "تآثيرات مع مراكز البحث الوطنية والجامعات المغربية لتشارك المهارات والموارد.",
          exemples: [
            "المركز الوطني للبحث العلمي والتقني",
            "الجامعات المغربية الشريكة",
            "مدارس الهندسة والتجارة",
            "المعاهد المتخصصة"
          ]
        }
      ],
      projets: [
        {
          nom: "برنامج الابتكار الإقليمي",
          description: "تطوير مشاريع مبتكرة بالتعاون مع الفاعلين المحليين للاستجابة للتحديات المحددة للمنطقة.",
          partenaires: ["المجلس الجهوي", "المقاولات المحلية", "الشركات الناشئة"],
          impact: "خلق 50+ مشروعاً مبتكراً و 200+ وظيفة"
        },
        {
          nom: "التكوين المستمر للمقاولات",
          description: "برامج تكوين حسب الطلب لموظفي المقاولات الوطنية لتحسين مهاراتهم.",
          partenaires: ["CGEM", "المقاولات الصناعية", "المصالح العمومية"],
          impact: "تكوين 1000+ محترف سنوياً"
        },
        {
          nom: "البحث التعاوني",
          description: "مشاريع بحثية مشتركة بين الجامعة والمؤسسات الوطنية حول مواضيع الاهتمام المشترك.",
          partenaires: ["CNRST", "الوزارات", "مراكز البحث"],
          impact: "نشر 30+ منشوراً و 5 براءات اختراع"
        }
      ],
      avantages: [
        "الوصول إلى شبكة واسعة من الشركاء الوطنيين",
        "فرص تمويل للمشاريع",
        "الظهور والاعتراف على المستوى الوطني",
        "تطوير المهارات المهنية",
        "المساهمة المباشرة في تنمية البلاد"
      ],
      contact: {
        email: "cooperation.nationale@ump.ma",
        telephone: "+212 5XX-XXX-XXX",
        adresse: "الحرم الجامعي، وجدة، المغرب"
      }
    },
    en: {
      title: "National Cooperation",
      subtitle: "Strengthening partnerships for regional development",
      description: "National cooperation at Mohamed First University is part of a strategic approach aimed at strengthening ties with national institutions, territorial communities, and the socio-economic sector. These partnerships help create synergies favorable to the development of research, training, and innovation.",
      objectifs: [
        "Develop strategic partnerships with national institutions",
        "Strengthen collaboration with territorial communities",
        "Facilitate professional integration of graduates",
        "Promote collaborative research",
        "Contribute to regional socio-economic development"
      ],
      partenaires: [
        {
          type: "Government Institutions",
          description: "Close collaboration with ministries and government agencies to align training and research with national priorities.",
          exemples: [
            "Ministry of Higher Education",
            "Ministry of Industry",
            "Ministry of Economy and Finance",
            "National Agency for Scientific Research Promotion"
          ]
        },
        {
          type: "Territorial Communities",
          description: "Active partnerships with regions, provinces, and municipalities to meet local needs and promote territorial development.",
          exemples: [
            "Oriental Regional Council",
            "Oujda Province",
            "Municipalities of the region",
            "Regional development agencies"
          ]
        },
        {
          type: "Private Sector",
          description: "Collaboration with national companies to develop training programs adapted to labor market needs.",
          exemples: [
            "General Confederation of Moroccan Enterprises (CGEM)",
            "Professional federations",
            "SMEs and large national companies",
            "Incubators and accelerators"
          ]
        },
        {
          type: "Research Institutions",
          description: "Synergies with national research centers and Moroccan universities to pool skills and resources.",
          exemples: [
            "National Center for Scientific and Technical Research",
            "Partner Moroccan universities",
            "Engineering and business schools",
            "Specialized institutes"
          ]
        }
      ],
      projets: [
        {
          nom: "Regional Innovation Program",
          description: "Development of innovative projects in collaboration with local actors to meet specific regional challenges.",
          partenaires: ["Regional Council", "Local companies", "Startups"],
          impact: "Creation of 50+ innovative projects and 200+ jobs"
        },
        {
          nom: "Continuing Education for Companies",
          description: "Customized training programs for employees of national companies to improve their skills.",
          partenaires: ["CGEM", "Industrial companies", "Public services"],
          impact: "Training of 1000+ professionals per year"
        },
        {
          nom: "Collaborative Research",
          description: "Joint research projects between the university and national institutions on topics of common interest.",
          partenaires: ["CNRST", "Ministries", "Research centers"],
          impact: "Publication of 30+ publications and 5 patents"
        }
      ],
      avantages: [
        "Access to an extensive network of national partners",
        "Funding opportunities for projects",
        "Visibility and recognition at national level",
        "Development of professional skills",
        "Direct contribution to the country's development"
      ],
      contact: {
        email: "cooperation.nationale@ump.ma",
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
                {language === 'fr' ? 'Notre approche de la coopération nationale' : 
                 language === 'ar' ? 'نهجنا للتعاون الوطني' : 
                 'Our national cooperation approach'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-gray-700 leading-relaxed text-lg">
                {currentContent.description}
              </p>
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

          {/* Partners */}
          <div className="space-y-8 mb-12">
            {currentContent.partenaires.map((partenaire, index) => (
              <Card key={index} className="shadow-lg border-brown-200">
                <CardHeader className={`bg-gradient-to-r ${
                  index === 0 ? 'from-green-50 to-emerald-50 border-green-200' :
                  index === 1 ? 'from-purple-50 to-pink-50 border-purple-200' :
                  index === 2 ? 'from-orange-50 to-yellow-50 border-orange-200' :
                  'from-red-50 to-rose-50 border-red-200'
                } border-b`}>
                  <CardTitle className={`text-xl font-bold ${
                    index === 0 ? 'text-green-800' :
                    index === 1 ? 'text-purple-800' :
                    index === 2 ? 'text-orange-800' :
                    'text-red-800'
                  }`}>
                    {partenaire.type}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {partenaire.description}
                  </p>
                  <div className="grid md:grid-cols-2 gap-3">
                    {partenaire.exemples.map((exemple, exempleIndex) => (
                      <div key={exempleIndex} className={`flex items-center gap-2 p-2 rounded ${
                        index === 0 ? 'bg-green-100 text-green-700' :
                        index === 1 ? 'bg-purple-100 text-purple-700' :
                        index === 2 ? 'bg-orange-100 text-orange-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        <div className={`w-2 h-2 rounded-full ${
                          index === 0 ? 'bg-green-600' :
                          index === 1 ? 'bg-purple-600' :
                          index === 2 ? 'bg-orange-600' :
                          'bg-red-600'
                        }`}></div>
                        <span className="text-sm">{exemple}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Projects */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 border-b border-indigo-200">
              <CardTitle className="text-xl font-bold text-indigo-800">
                {language === 'fr' ? 'Projets phares' : 
                 language === 'ar' ? 'المشاريع الرائدة' : 
                 'Flagship projects'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {currentContent.projets.map((projet, index) => (
                  <div key={index} className="border border-indigo-200 rounded-lg p-6 bg-indigo-50">
                    <h3 className="text-lg font-bold text-indigo-800 mb-3">
                      {projet.nom}
                    </h3>
                    <p className="text-gray-700 mb-4">
                      {projet.description}
                    </p>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="font-semibold text-indigo-700 mb-2">
                          {language === 'fr' ? 'Partenaires :' : 
                           language === 'ar' ? 'الشركاء :' : 
                           'Partners:'}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {projet.partenaires.map((partenaire, partIndex) => (
                            <span key={partIndex} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                              {partenaire}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-indigo-700 mb-2">
                          {language === 'fr' ? 'Impact :' : 
                           language === 'ar' ? 'التأثير :' : 
                           'Impact:'}
                        </h4>
                        <p className="text-indigo-600 font-medium">
                          {projet.impact}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Advantages */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-yellow-50 to-orange-50 border-b border-yellow-200">
              <CardTitle className="text-xl font-bold text-yellow-800">
                {language === 'fr' ? 'Avantages de la coopération' : 
                 language === 'ar' ? 'مزايا التعاون' : 
                 'Cooperation advantages'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {currentContent.avantages.map((avantage, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-yellow-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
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
                {language === 'fr' ? 'Contact coopération nationale' : 
                 language === 'ar' ? 'التواصل التعاون الوطني' : 
                 'National cooperation contact'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-700 mb-6">
                  {language === 'fr' ? 'Pour développer un partenariat avec notre université, contactez notre service de coopération nationale.' :
                   language === 'ar' ? 'لتطوير شراكة مع جامعتنا، تواصل مع مصلحة التعاون الوطني.' :
                   'To develop a partnership with our university, contact our national cooperation service.'}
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

export default CooperationNationale;
