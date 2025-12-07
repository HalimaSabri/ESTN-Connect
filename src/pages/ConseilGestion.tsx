import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ConseilGestion = () => {
  const { language, t } = useLanguage();

  const content = {
    fr: {
      title: "Conseil de Gestion",
      subtitle: "Gouvernance et prise de décision stratégique",
      description: "Le Conseil de Gestion de l'Université Mohamed Premier est l'organe délibérant principal qui assure la gouvernance stratégique de l'établissement. Il est composé de membres représentant l'ensemble des composantes de la communauté universitaire et des partenaires externes, garantissant ainsi une prise de décision équilibrée et transparente.",
      missions: [
        "Définir la politique générale de l'université",
        "Approuver le budget et les comptes",
        "Examiner et approuver les programmes de formation",
        "Valider les conventions et partenariats",
        "Superviser la mise en œuvre des décisions stratégiques"
      ],
      composition: [
        {
          categorie: "Membres de droit",
          description: "Personnalités exerçant de plein droit au sein du conseil",
          membres: [
            "Le Président de l'université (Président du Conseil)",
            "Les Vice-présidents",
            "Les Secrétaires généraux",
            "Les Doyens des facultés",
            "Les Directeurs des écoles"
          ]
        },
        {
          categorie: "Représentants enseignants",
          description: "Représentants élus du corps enseignant et chercheur",
          membres: [
            "8 représentants des professeurs",
            "6 représentants des enseignants-chercheurs",
            "4 représentants des assistants",
            "2 représentants des chercheurs"
          ]
        },
        {
          categorie: "Représentants étudiants",
          description: "Représentants élus de la communauté étudiante",
          membres: [
            "4 représentants des étudiants en cycle licence",
            "3 représentants des étudiants en cycle master",
            "2 représentants des étudiants en cycle doctoral",
            "1 représentant des associations étudiantes"
          ]
        },
        {
          categorie: "Personnalités externes",
          description: "Experts et représentants du monde socio-économique",
          membres: [
            "2 représentants du secteur économique",
            "2 représentants des collectivités territoriales",
            "1 représentant des organisations professionnelles",
            "1 expert en gouvernance universitaire"
          ]
        }
      ],
      competences: [
        {
          domaine: "Stratégique et budgétaire",
          attributions: [
            "Adoption du budget annuel",
            "Approbation des comptes",
            "Définition des orientations stratégiques",
            "Validation du plan de développement"
          ]
        },
        {
          domaine: "Académique et pédagogique",
          attributions: [
            "Création et modification des filières",
            "Approbation des programmes de formation",
            "Validation des nouvelles recrues",
            "Suivi de la qualité de l'enseignement"
          ]
        },
        {
          domaine: "Partenariats et coopération",
          attributions: [
            "Signature des conventions",
            "Approbation des partenariats internationaux",
            "Validation des accords de coopération",
            "Suivi des relations avec les partenaires"
          ]
        }
      ],
      fonctionnement: [
        "Réunions ordinaires : une fois par mois",
        "Réunions extraordinaires : sur convocation du Président",
        "Quorum requis : majorité absolue des membres",
        "Délibérations : à la majorité des membres présents",
        "Procès-verbaux : rédigés et archivés systématiquement"
      ],
      commissions: [
        {
          nom: "Commission Budget et Finances",
          role: "Examen du budget et des questions financières",
          composition: "5 membres dont 1 expert financier"
        },
        {
          nom: "Commission Pédagogique",
          role: "Analyse des programmes et questions académiques",
          composition: "7 membres dont 3 enseignants-chercheurs"
        },
        {
          nom: "Commission Partenariats",
          role: "Évaluation des conventions et coopérations",
          composition: "5 membres dont 2 représentants externes"
        },
        {
          nom: "Commission Éthique et Qualité",
          role: "Veille éthique et qualité des prestations",
          composition: "5 membres dont 1 expert en éthique"
        }
      ],
      contact: {
        email: "conseil.gestion@ump.ma",
        telephone: "+212 5XX-XXX-XXX",
        adresse: "Campus Universitaire, Oujda, Maroc"
      }
    },
    ar: {
      title: "مجلس الإدارة",
      subtitle: "الحوكمة واتخاذ القرار الاستراتيجي",
      description: "مجلس إدارة جامعة محمد الأول هو الهيئة الاستشارية الرئيسية التي تضمن الحوكمة الاستراتيجية للمؤسسة. يتكون من أعضاء يمثلون جميع مكونات المجتمع الجامعي والشركاء الخارجيين، مما يضمن اتخاذ قرارات متوازنة وشفافة.",
      missions: [
        "تحديد السياسة العامة للجامعة",
        "المصادقة على الميزانية والحسابات",
        "دراسة والمصادقة على برامج التكوين",
        "التحقق من الاتفاقيات والشراكات",
        "الإشراف على تنفيذ القرارات الاستراتيجية"
      ],
      composition: [
        {
          categorie: "أعضاء بحكم القانون",
          description: "شخصيات تمارس بحكم القانون داخل المجلس",
          membres: [
            "رئيس الجامعة (رئيس المجلس)",
            "النواب الرئيسيون",
            "الأمناء العامون",
            "عمداء الكليات",
            "مديرو المدارس"
          ]
        },
        {
          categorie: "ممثلو الأساتذة",
          description: "ممثلون منتخبون من هيئة التدريس والبحث",
          membres: [
            "8 ممثلين للأساتذة",
            "6 ممثلين للأساتذة الباحثين",
            "4 ممثلين للمساعدين",
            "2 ممثلين للباحثين"
          ]
        },
        {
          categorie: "ممثلو الطلاب",
          description: "ممثلون منتخبون من المجتمع الطلابي",
          membres: [
            "4 ممثلين لطلاب الإجازة",
            "3 ممثلين لطلاب الماستر",
            "2 ممثلين لطلاب الدكتوراه",
            "1 ممثل للجمعيات الطلابية"
          ]
        },
        {
          categorie: "شخصيات خارجية",
          description: "خبراء وممثلون من العالم الاجتماعي والاقتصادي",
          membres: [
            "2 ممثلين من القطاع الاقتصادي",
            "2 ممثلين من الجماعات الترابية",
            "1 ممثل من المنظمات المهنية",
            "1 خبير في الحوكمة الجامعية"
          ]
        }
      ],
      competences: [
        {
          domaine: "استراتيجي وميزاني",
          attributions: [
            "تبني الميزانية السنوية",
            "المصادقة على الحسابات",
            "تحديد التوجهات الاستراتيجية",
            "التحقق من خطة التنمية"
          ]
        },
        {
          domaine: "أكاديمي وبيداغوجي",
          attributions: [
            "إنشاء وتعديل المسارات",
            "المصادقة على برامج التكوين",
            "التحقق من التوظيفات الجديدة",
            "متابعة جودة التعليم"
          ]
        },
        {
          domaine: "الشراكات والتعاون",
          attributions: [
            "توقيع الاتفاقيات",
            "المصادقة على الشراكات الدولية",
            "التحقق من اتفاقيات التعاون",
            "متابعة العلاقات مع الشركاء"
          ]
        }
      ],
      fonctionnement: [
        "الاجتماعات العادية: مرة واحدة في الشهر",
        "الاجتماعات الاستثنائية: بناءً على دعوة الرئيس",
        "النصاب القانوني المطلوب: الأغلبية المطلقة للأعضاء",
        "المداولات: بأغلبية الأعضاء الحاضرين",
        "المحاضر: تحرير وتأرشيف منهجي"
      ],
      commissions: [
        {
          nom: "لجنة الميزانية والمالية",
          role: "دراسة الميزانية والقضايا المالية",
          composition: "5 أعضاء بما في ذلك 1 خبير مالي"
        },
        {
          nom: "لجنة التكوين",
          role: "تحليل البرامج والقضايا الأكاديمية",
          composition: "7 أعضاء بما في ذلك 3 أساتذة باحثون"
        },
        {
          nom: "لجنة الشراكات",
          role: "تقييم الاتفاقيات والتعاونات",
          composition: "5 أعضاء بما في ذلك 2 ممثلين خارجيين"
        },
        {
          nom: "لجنة الأخلاق والجودة",
          role: "الرصد الأخلاقي وجودة الخدمات",
          composition: "5 أعضاء بما في ذلك 1 خبير في الأخلاق"
        }
      ],
      contact: {
        email: "conseil.gestion@ump.ma",
        telephone: "+212 5XX-XXX-XXX",
        adresse: "الحرم الجامعي، وجدة، المغرب"
      }
    },
    en: {
      title: "Management Council",
      subtitle: "Governance and strategic decision-making",
      description: "The Management Council of Mohamed First University is the main deliberative body that ensures the strategic governance of the institution. It is composed of members representing all components of the university community and external partners, thus guaranteeing balanced and transparent decision-making.",
      missions: [
        "Define the general policy of the university",
        "Approve the budget and accounts",
        "Examine and approve training programs",
        "Validate agreements and partnerships",
        "Supervise the implementation of strategic decisions"
      ],
      composition: [
        {
          categorie: "Ex officio members",
          description: "Personalities exercising by right within the council",
          membres: [
            "The President of the university (Council President)",
            "The Vice-Presidents",
            "The Secretaries General",
            "The Deans of faculties",
            "The Directors of schools"
          ]
        },
        {
          categorie: "Teacher representatives",
          description: "Elected representatives of the teaching and research staff",
          membres: [
            "8 representatives of professors",
            "6 representatives of teacher-researchers",
            "4 representatives of assistants",
            "2 representatives of researchers"
          ]
        },
        {
          categorie: "Student representatives",
          description: "Elected representatives of the student community",
          membres: [
            "4 representatives of undergraduate students",
            "3 representatives of master's students",
            "2 representatives of doctoral students",
            "1 representative of student associations"
          ]
        },
        {
          categorie: "External personalities",
          description: "Experts and representatives of the socio-economic world",
          membres: [
            "2 representatives of the economic sector",
            "2 representatives of territorial communities",
            "1 representative of professional organizations",
            "1 expert in university governance"
          ]
        }
      ],
      competences: [
        {
          domaine: "Strategic and budgetary",
          attributions: [
            "Adoption of the annual budget",
            "Approval of accounts",
            "Definition of strategic orientations",
            "Validation of the development plan"
          ]
        },
        {
          domaine: "Academic and pedagogical",
          attributions: [
            "Creation and modification of programs",
            "Approval of training programs",
            "Validation of new recruitments",
            "Monitoring of teaching quality"
          ]
        },
        {
          domaine: "Partnerships and cooperation",
          attributions: [
            "Signing of agreements",
            "Approval of international partnerships",
            "Validation of cooperation agreements",
            "Monitoring of relations with partners"
          ]
        }
      ],
      fonctionnement: [
        "Ordinary meetings: once a month",
        "Extraordinary meetings: on convocation of the President",
        "Required quorum: absolute majority of members",
        "Deliberations: majority of members present",
        "Minutes: systematically drafted and archived"
      ],
      commissions: [
        {
          nom: "Budget and Finance Commission",
          role: "Examination of the budget and financial issues",
          composition: "5 members including 1 financial expert"
        },
        {
          nom: "Pedagogical Commission",
          role: "Analysis of programs and academic issues",
          composition: "7 members including 3 teacher-researchers"
        },
        {
          nom: "Partnerships Commission",
          role: "Evaluation of agreements and cooperations",
          composition: "5 members including 2 external representatives"
        },
        {
          nom: "Ethics and Quality Commission",
          role: "Ethical monitoring and quality of services",
          composition: "5 members including 1 ethics expert"
        }
      ],
      contact: {
        email: "conseil.gestion@ump.ma",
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
                {language === 'fr' ? 'Présentation du Conseil de Gestion' : 
                 language === 'ar' ? 'تقديم مجلس الإدارة' : 
                 'Presentation of the Management Council'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-gray-700 leading-relaxed text-lg">
                {currentContent.description}
              </p>
            </CardContent>
          </Card>

          {/* Missions */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-200">
              <CardTitle className="text-xl font-bold text-blue-800">
                {language === 'fr' ? 'Missions principales' : 
                 language === 'ar' ? 'المهام الرئيسية' : 
                 'Main missions'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentContent.missions.map((mission, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <span className="text-blue-800">{mission}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Composition */}
          <div className="space-y-8 mb-12">
            {currentContent.composition.map((category, index) => (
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
                    {category.categorie}
                  </CardTitle>
                  <p className={`text-sm ${
                    index === 0 ? 'text-green-600' :
                    index === 1 ? 'text-purple-600' :
                    index === 2 ? 'text-orange-600' :
                    'text-red-600'
                  }`}>
                    {category.description}
                  </p>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-3">
                    {category.membres.map((membre, membreIndex) => (
                      <div key={membreIndex} className={`flex items-center gap-2 p-3 rounded ${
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
                        <span className="text-sm">{membre}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Competences */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 border-b border-indigo-200">
              <CardTitle className="text-xl font-bold text-indigo-800">
                {language === 'fr' ? 'Compétences et attributions' : 
                 language === 'ar' ? 'الاختصاصات والصلاحيات' : 
                 'Competences and attributions'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {currentContent.competences.map((competence, index) => (
                  <div key={index} className="border border-indigo-200 rounded-lg p-6 bg-indigo-50">
                    <h3 className="text-lg font-bold text-indigo-800 mb-4">
                      {competence.domaine}
                    </h3>
                    <ul className="space-y-2">
                      {competence.attributions.map((attribution, attributionIndex) => (
                        <li key={attributionIndex} className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                            {attributionIndex + 1}
                          </div>
                          <span className="text-gray-700">{attribution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Functioning */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-yellow-50 to-orange-50 border-b border-yellow-200">
              <CardTitle className="text-xl font-bold text-yellow-800">
                {language === 'fr' ? 'Fonctionnement' : 
                 language === 'ar' ? 'سير العمل' : 
                 'Functioning'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {currentContent.fonctionnement.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-yellow-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Commissions */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-teal-50 border-b border-cyan-200">
              <CardTitle className="text-xl font-bold text-cyan-800">
                {language === 'fr' ? 'Commissions spécialisées' : 
                 language === 'ar' ? 'اللجان المتخصصة' : 
                 'Specialized commissions'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                {currentContent.commissions.map((commission, index) => (
                  <div key={index} className="border border-cyan-200 rounded-lg p-5 bg-cyan-50">
                    <h3 className="text-lg font-bold text-cyan-800 mb-3">
                      {commission.nom}
                    </h3>
                    <p className="text-gray-700 mb-3 text-sm">
                      {commission.role}
                    </p>
                    <div className="flex items-center gap-2 text-cyan-600">
                      <div className="w-4 h-4 bg-cyan-600 rounded-full flex-shrink-0"></div>
                      <span className="text-sm font-medium">
                        {commission.composition}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-brown-50 to-gray-50 border-b border-brown-200">
              <CardTitle className="text-xl font-bold text-brown-800">
                {language === 'fr' ? 'Contact Conseil de Gestion' : 
                 language === 'ar' ? 'التواصل مجلس الإدارة' : 
                 'Management Council Contact'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-700 mb-6">
                  {language === 'fr' ? 'Pour toute information concernant le Conseil de Gestion, contactez notre secrétariat.' :
                   language === 'ar' ? 'لأي معلومات بخصوص مجلس الإدارة، تواصل مع أمانتنا.' :
                   'For any information regarding the Management Council, contact our secretariat.'}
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

export default ConseilGestion;
