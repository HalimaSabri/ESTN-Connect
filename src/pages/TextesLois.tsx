import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const TextesLois = () => {
  const { language, t } = useLanguage();

  const content = {
    fr: {
      title: "Textes & Lois",
      subtitle: "Cadre juridique et réglementaire de l'université",
      description: "L'Université Mohamed Premier fonctionne dans le respect d'un cadre juridique et réglementaire bien défini, comprenant les lois nationales relatives à l'enseignement supérieur, les décrets d'organisation, les arrêtés ministériels et les textes réglementaires internes. Ces textes garantissent le bon fonctionnement et la gouvernance transparente de l'établissement.",
      categories: [
        {
          nom: "Lois fondamentales",
          description: "Textes législatifs qui définissent le cadre général de l'enseignement supérieur au Maroc",
          textes: [
            {
              titre: "Loi 01-00 portant organisation de l'enseignement supérieur",
              reference: "Bulletin officiel n° 4860 du 15 mai 2000",
              objet: "Définit les principes fondamentaux, les missions et l'organisation de l'enseignement supérieur",
              application: "Nationale - Tous les établissements d'enseignement supérieur"
            },
            {
              titre: "Loi 07-00 relative à la recherche scientifique et technique",
              reference: "Bulletin officiel n° 4966 du 20 juillet 2000",
              objet: "Organise la recherche scientifique et définit les structures de recherche",
              application: "Nationale - Institutions de recherche et universités"
            },
            {
              titre: "Loi 01-07 relative aux établissements universitaires",
              reference: "Bulletin officiel n° 5584 du 15 janvier 2008",
              objet: "Définit le statut juridique des universités et leur autonomie",
              application: "Nationale - Universités publiques et privées"
            }
          ]
        },
        {
          nom: "Décrets d'application",
          description: "Textes réglementaires qui précisent les modalités d'application des lois fondamentales",
          textes: [
            {
              titre: "Décret n° 2-00-663 du 17 octobre 2000",
              reference: "Application de la loi 01-00",
              objet: "Fixe les statuts types des universités et les règles de gouvernance",
              application: "Universités publiques marocaines"
            },
            {
              titre: "Décret n° 2-08-540 du 23 décembre 2008",
              reference: "Application de la loi 01-07",
              objet: "Détermine les compétences des conseils universitaires et les procédures décisionnelles",
              application: "Établissements universitaires autonomes"
            },
            {
              titre: "Décret n° 2-11-255 du 13 octobre 2011",
              reference: "Réforme de l'enseignement supérieur",
              objet: "Introduit la réforme LMD et les nouvelles structures universitaires",
              application: "Universités et facultés"
            }
          ]
        },
        {
          nom: "Arrêtés ministériels",
          description: "Décisions ministérielles qui précisent les aspects opérationnels de l'organisation universitaire",
          textes: [
            {
              titre: "Arrêté du 23 juillet 2008",
              reference: "Ministère de l'Enseignement Supérieur",
              objet: "Fixe les modalités d'inscription et d'évaluation des étudiants",
              application: "Étudiants et établissements universitaires"
            },
            {
              titre: "Arrêté du 15 septembre 2011",
              reference: "Ministère de l'Enseignement Supérieur",
              objet: "Définit les programmes de licence et les conditions de validation",
              application: "Facultés et écoles supérieures"
            },
            {
              titre: "Arrêté du 20 janvier 2014",
              reference: "Ministère de l'Enseignement Supérieur",
              objet: "Établit les règles d'accréditation des formations",
              application: "Programmes de formation universitaires"
            }
          ]
        },
        {
          nom: "Textes internes",
          description: "Règlements et procédures spécifiques à l'Université Mohamed Premier",
          textes: [
            {
              titre: "Règlement intérieur de l'UMP",
              reference: "Conseil d'Université - 2015",
              objet: "Définit les règles de fonctionnement interne et les procédures administratives",
              application: "Communauté universitaire de l'UMP"
            },
            {
              titre: "Charte de l'évaluation des enseignements",
              reference: "Conseil de Gestion - 2018",
              objet: "Établit les critères et procédures d'évaluation pédagogique",
              application: "Enseignants et responsables pédagogiques"
            },
            {
              titre: "Règlement de la recherche scientifique",
              reference: "Conseil Scientifique - 2020",
              objet: "Définit les règles de conduite de la recherche et d'éthique scientifique",
              application: "Chercheurs et laboratoires de recherche"
            }
          ]
        }
      ],
      procedures: [
        {
          etape: "Adoption des textes",
          description: "Processus d'élaboration et d'adoption des textes réglementaires",
          details: [
            "Proposition par les instances compétentes",
            "Consultation des partenaires concernés",
            "Validation par le Conseil de Gestion",
            "Approbation par le Conseil d'Université",
            "Publication et mise en application"
          ]
        },
        {
          etape: "Modification des textes",
          description: "Procédures de révision et de mise à jour des textes existants",
          details: [
            "Identification des besoins de modification",
            "Analyse d'impact et proposition de révision",
            "Consultation des instances représentatives",
            "Validation par les organes de gouvernance",
            "Publication des modifications"
          ]
        }
      ],
      ressources: [
        {
          type: "Portail officiel",
          nom: "Portail du Secrétariat Général du Gouvernement",
          description: "Accès à tous les textes législatifs et réglementaires marocains",
          url: "www.sgg.gov.ma"
        },
        {
          type: "Bulletin officiel",
          nom: "Bulletin officiel du Maroc",
          description: "Publication officielle des lois, décrets et arrêtés",
          url: "www.bo.ma"
        },
        {
          type: "Documentation universitaire",
          nom: "Centre de documentation de l'UMP",
          description: "Archives et textes spécifiques à l'université",
          url: "Disponible sur campus"
        }
      ],
      contact: {
        email: "juridique@ump.ma",
        telephone: "+212 5XX-XXX-XXX",
        adresse: "Campus Universitaire, Oujda, Maroc"
      }
    },
    ar: {
      title: "النصوص والقوانين",
      subtitle: "الإطار القانوني والتنظيمي للجامعة",
      description: "تعمل جامعة محمد الأول في إطار قانوني وتنظيمي محدد جيداً، يشمل القوانين الوطنية المتعلقة بالتعليم العالي، والمراسيم التنظيمية، والقرارات الوزارية، والنصوص التنظيمية الداخلية. هذه النصوص تضمن العمل السليم والحوكمة الشفافة للمؤسسة.",
      categories: [
        {
          nom: "القوانين الأساسية",
          description: "نصوص تشريعية تحدد الإطار العام للتعليم العالي في المغرب",
          textes: [
            {
              titre: "القانون 01-00 المتعلق بتنظيم التعليم العالي",
              reference: "الجريدة الرسمية رقم 4860 بتاريخ 15 ماي 2000",
              objet: "يحدد المبادئ الأساسية والمهام وتنظيم التعليم العالي",
              application: "وطنية - جميع مؤسسات التعليم العالي"
            },
            {
              titre: "القانون 07-00 المتعلق بالبحث العلمي والتقني",
              reference: "الجريدة الرسمية رقم 4966 بتاريخ 20 يوليوز 2000",
              objet: "ينظم البحث العلمي ويحدد هياكل البحث",
              application: "وطنية - مؤسسات البحث والجامعات"
            },
            {
              titre: "القانون 01-07 المتعلق بالمؤسسات الجامعية",
              reference: "الجريدة الرسمية رقم 5584 بتاريخ 15 يناير 2008",
              objet: "يحدد الوضع القانوني للجامعات واستقلاليتها",
              application: "وطنية - الجامعات العمومية والخاصة"
            }
          ]
        },
        {
          nom: "مراسيم التطبيق",
          description: "نصوص تنظيمية تحدد كيفيات تطبيق القوانين الأساسية",
          textes: [
            {
              titre: "المرسوم رقم 2-00-663 بتاريخ 17 أكتوبر 2000",
              reference: "تطبيق القانون 01-00",
              objet: "يحدد النماذج النظامية للجامعات وقواعد الحوكمة",
              application: "الجامعات العمومية المغربية"
            },
            {
              titre: "المرسوم رقم 2-08-540 بتاريخ 23 دجنبر 2008",
              reference: "تطبيق القانون 01-07",
              objet: "يحدد اختصاصات المجالس الجامعية والإجراءات القرارية",
              application: "المؤسسات الجامعية المستقلة"
            },
            {
              titre: "المرسوم رقم 2-11-255 بتاريخ 13 أكتوبر 2011",
              reference: "إصلاح التعليم العالي",
              objet: "يدخل إصلاح LMD والهياكل الجامعية الجديدة",
              application: "الجامعات والكليات"
            }
          ]
        },
        {
          nom: "القرارات الوزارية",
          description: "قرارات وزارية تحدد الجوانب التشغيلية للتنظيم الجامعي",
          textes: [
            {
              titre: "قرار 23 يوليوز 2008",
              reference: "وزارة التعليم العالي",
              objet: "يحدد كيفيات التسجيل وتقييم الطلاب",
              application: "الطلاب والمؤسسات الجامعية"
            },
            {
              titre: "قرار 15 شتنبر 2011",
              reference: "وزارة التعليم العالي",
              objet: "يحدد برامج الإجازة وشروط التحقق",
              application: "الكليات والمدارس العليا"
            },
            {
              titre: "قرار 20 يناير 2014",
              reference: "وزارة التعليم العالي",
              objet: "يحدد قواعد اعتماد التكوينات",
              application: "برامج التكوين الجامعي"
            }
          ]
        },
        {
          nom: "النصوص الداخلية",
          description: "لوائح وإجراءات خاصة بجامعة محمد الأول",
          textes: [
            {
              titre: "النظام الداخلي لـUMP",
              reference: "مجلس الجامعة - 2015",
              objet: "يحدد قواعد العمل الداخلي والإجراءات الإدارية",
              application: "المجتمع الجامعي لـUMP"
            },
            {
              titre: "ميثاق تقييم التدريس",
              reference: "مجلس الإدارة - 2018",
              objet: "يحدد معايير وإجراءات التقييم البيداغوجي",
              application: "الأساتذة والمسؤولين البيداغوجيين"
            },
            {
              titre: "لائحة البحث العلمي",
              reference: "المجلس العلمي - 2020",
              objet: "يحدد قواعد إجراء البحث والأخلاق العلمية",
              application: "الباحثون ومختبرات البحث"
            }
          ]
        }
      ],
      procedures: [
        {
          etape: "اعتماد النصوص",
          description: "عملية إعداد واعتماد النصوص التنظيمية",
          details: [
            "اقتراح من الهيئات المختصة",
            "استشارة الشركاء المعنيين",
            "التحقق من مجلس الإدارة",
            "المصادقة من مجلس الجامعة",
            "النشر والتطبيق"
          ]
        },
        {
          etape: "تعديل النصوص",
          description: "إجراءات المراجعة والتحديث للنصوص الموجودة",
          details: [
            "تحديد احتياجات التعديل",
            "تحليل الأثر واقتراح المراجعة",
            "استشارة الهيئات التمثيلية",
            "التحقق من أجهزة الحوكمة",
            "نشر التعديلات"
          ]
        }
      ],
      ressources: [
        {
          type: "البوابة الرسمية",
          nom: "بوابة الأمانة العامة للحكومة",
          description: "الوصول إلى جميع النصوص التشريعية والتنظيمية المغربية",
          url: "www.sgg.gov.ma"
        },
        {
          type: "الجريدة الرسمية",
          nom: "الجريدة الرسمية للمغرب",
          description: "النشر الرسمي للقوانين والمراسيم والقرارات",
          url: "www.bo.ma"
        },
        {
          type: "الوثائق الجامعية",
          nom: "مركز وثائق UMP",
          description: "الأرشيف والنصوص الخاصة بالجامعة",
          url: "متاح على الحرم الجامعي"
        }
      ],
      contact: {
        email: "juridique@ump.ma",
        telephone: "+212 5XX-XXX-XXX",
        adresse: "الحرم الجامعي، وجدة، المغرب"
      }
    },
    en: {
      title: "Texts & Laws",
      subtitle: "Legal and regulatory framework of the university",
      description: "Mohamed First University operates in compliance with a well-defined legal and regulatory framework, including national laws on higher education, organization decrees, ministerial orders, and internal regulatory texts. These texts ensure the proper functioning and transparent governance of the institution.",
      categories: [
        {
          nom: "Fundamental laws",
          description: "Legislative texts that define the general framework of higher education in Morocco",
          textes: [
            {
              titre: "Law 01-00 on the organization of higher education",
              reference: "Official bulletin n° 4860 of May 15, 2000",
              objet: "Defines the fundamental principles, missions and organization of higher education",
              application: "National - All higher education institutions"
            },
            {
              titre: "Law 07-00 on scientific and technical research",
              reference: "Official bulletin n° 4966 of July 20, 2000",
              objet: "Organizes scientific research and defines research structures",
              application: "National - Research institutions and universities"
            },
            {
              titre: "Law 01-07 on university institutions",
              reference: "Official bulletin n° 5584 of January 15, 2008",
              objet: "Defines the legal status of universities and their autonomy",
              application: "National - Public and private universities"
            }
          ]
        },
        {
          nom: "Application decrees",
          description: "Regulatory texts that specify the modalities of application of fundamental laws",
          textes: [
            {
              titre: "Decree n° 2-00-663 of October 17, 2000",
              reference: "Application of law 01-00",
              objet: "Fixes the standard statutes of universities and governance rules",
              application: "Moroccan public universities"
            },
            {
              titre: "Decree n° 2-08-540 of December 23, 2008",
              reference: "Application of law 01-07",
              objet: "Determines the powers of university councils and decision-making procedures",
              application: "Autonomous university institutions"
            },
            {
              titre: "Decree n° 2-11-255 of October 13, 2011",
              reference: "Higher education reform",
              objet: "Introduces the LMD reform and new university structures",
              application: "Universities and faculties"
            }
          ]
        },
        {
          nom: "Ministerial orders",
          description: "Ministerial decisions that specify the operational aspects of university organization",
          textes: [
            {
              titre: "Order of July 23, 2008",
              reference: "Ministry of Higher Education",
              objet: "Fixes the procedures for student registration and evaluation",
              application: "Students and university institutions"
            },
            {
              titre: "Order of September 15, 2011",
              reference: "Ministry of Higher Education",
              objet: "Defines bachelor's programs and validation conditions",
              application: "Faculties and higher schools"
            },
            {
              titre: "Order of January 20, 2014",
              reference: "Ministry of Higher Education",
              objet: "Establishes the rules for accreditation of training programs",
              application: "University training programs"
            }
          ]
        },
        {
          nom: "Internal texts",
          description: "Regulations and procedures specific to Mohamed First University",
          textes: [
            {
              titre: "Internal regulations of UMP",
              reference: "University Council - 2015",
              objet: "Defines internal functioning rules and administrative procedures",
              application: "UMP university community"
            },
            {
              titre: "Teaching evaluation charter",
              reference: "Management Council - 2018",
              objet: "Establishes criteria and procedures for pedagogical evaluation",
              application: "Teachers and pedagogical managers"
            },
            {
              titre: "Scientific research regulations",
              reference: "Scientific Council - 2020",
              objet: "Defines the rules of conduct of research and scientific ethics",
              application: "Researchers and research laboratories"
            }
          ]
        }
      ],
      procedures: [
        {
          etape: "Adoption of texts",
          description: "Process of developing and adopting regulatory texts",
          details: [
            "Proposal by competent bodies",
            "Consultation of concerned partners",
            "Validation by the Management Council",
            "Approval by the University Council",
            "Publication and implementation"
          ]
        },
        {
          etape: "Modification of texts",
          description: "Procedures for revision and updating of existing texts",
          details: [
            "Identification of modification needs",
            "Impact analysis and revision proposal",
            "Consultation of representative bodies",
            "Validation by governance bodies",
            "Publication of modifications"
          ]
        }
      ],
      ressources: [
        {
          type: "Official portal",
          nom: "Portal of the General Secretariat of the Government",
          description: "Access to all Moroccan legislative and regulatory texts",
          url: "www.sgg.gov.ma"
        },
        {
          type: "Official bulletin",
          nom: "Official Bulletin of Morocco",
          description: "Official publication of laws, decrees and orders",
          url: "www.bo.ma"
        },
        {
          type: "University documentation",
          nom: "UMP Documentation Center",
          description: "Archives and texts specific to the university",
          url: "Available on campus"
        }
      ],
      contact: {
        email: "juridique@ump.ma",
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
                {language === 'fr' ? 'Cadre juridique et réglementaire' : 
                 language === 'ar' ? 'الإطار القانوني والتنظيمي' : 
                 'Legal and regulatory framework'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-gray-700 leading-relaxed text-lg">
                {currentContent.description}
              </p>
            </CardContent>
          </Card>

          {/* Legal Categories */}
          <div className="space-y-8 mb-12">
            {currentContent.categories.map((category, index) => (
              <Card key={index} className="shadow-lg border-brown-200">
                <CardHeader className={`bg-gradient-to-r ${
                  index === 0 ? 'from-blue-50 to-indigo-50 border-blue-200' :
                  index === 1 ? 'from-green-50 to-emerald-50 border-green-200' :
                  index === 2 ? 'from-orange-50 to-yellow-50 border-orange-200' :
                  'from-purple-50 to-pink-50 border-purple-200'
                } border-b`}>
                  <CardTitle className={`text-xl font-bold ${
                    index === 0 ? 'text-blue-800' :
                    index === 1 ? 'text-green-800' :
                    index === 2 ? 'text-orange-800' :
                    'text-purple-800'
                  }`}>
                    {category.nom}
                  </CardTitle>
                  <p className={`text-sm mt-2 ${
                    index === 0 ? 'text-blue-600' :
                    index === 1 ? 'text-green-600' :
                    index === 2 ? 'text-orange-600' :
                    'text-purple-600'
                  }`}>
                    {category.description}
                  </p>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    {category.textes.map((texte, texteIndex) => (
                      <div key={texteIndex} className={`border-l-4 ${
                        index === 0 ? 'border-blue-400 bg-blue-50' :
                        index === 1 ? 'border-green-400 bg-green-50' :
                        index === 2 ? 'border-orange-400 bg-orange-50' :
                        'border-purple-400 bg-purple-50'
                      } p-4 rounded-r-lg`}>
                        <h3 className={`font-bold text-lg mb-2 ${
                          index === 0 ? 'text-blue-800' :
                          index === 1 ? 'text-green-800' :
                          index === 2 ? 'text-orange-800' :
                          'text-purple-800'
                        }`}>
                          {texte.titre}
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <p className={`font-semibold text-sm mb-1 ${
                              index === 0 ? 'text-blue-600' :
                              index === 1 ? 'text-green-600' :
                              index === 2 ? 'text-orange-600' :
                              'text-purple-600'
                            }`}>
                              {language === 'fr' ? 'Référence :' : 
                               language === 'ar' ? 'المرجع :' : 
                               'Reference:'}
                            </p>
                            <p className="text-gray-700 text-sm">{texte.reference}</p>
                          </div>
                          <div>
                            <p className={`font-semibold text-sm mb-1 ${
                              index === 0 ? 'text-blue-600' :
                              index === 1 ? 'text-green-600' :
                              index === 2 ? 'text-orange-600' :
                              'text-purple-600'
                            }`}>
                              {language === 'fr' ? 'Objet :' : 
                               language === 'ar' ? 'الهدف :' : 
                               'Object:'}
                            </p>
                            <p className="text-gray-700 text-sm">{texte.objet}</p>
                          </div>
                        </div>
                        <div className="mt-3">
                          <p className={`font-semibold text-sm mb-1 ${
                            index === 0 ? 'text-blue-600' :
                            index === 1 ? 'text-green-600' :
                            index === 2 ? 'text-orange-600' :
                            'text-purple-600'
                          }`}>
                            {language === 'fr' ? "Champ d'application :" : 
                             language === 'ar' ? 'مجال التطبيق :' : 
                             'Scope of application:'}
                          </p>
                          <p className="text-gray-700 text-sm">{texte.application}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Procedures */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-red-50 to-rose-50 border-b border-red-200">
              <CardTitle className="text-xl font-bold text-red-800">
                {language === 'fr' ? 'Procédures réglementaires' : 
                 language === 'ar' ? 'الإجراءات التنظيمية' : 
                 'Regulatory procedures'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {currentContent.procedures.map((procedure, index) => (
                  <div key={index} className="border border-red-200 rounded-lg p-6 bg-red-50">
                    <h3 className="text-lg font-bold text-red-800 mb-3">
                      {procedure.etape}
                    </h3>
                    <p className="text-gray-700 mb-4">
                      {procedure.description}
                    </p>
                    <ul className="space-y-2">
                      {procedure.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                            {detailIndex + 1}
                          </div>
                          <span className="text-gray-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Resources */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-teal-50 border-b border-cyan-200">
              <CardTitle className="text-xl font-bold text-cyan-800">
                {language === 'fr' ? 'Ressources documentaires' : 
                 language === 'ar' ? 'المصادر الوثائقية' : 
                 'Documentary resources'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-3 gap-6">
                {currentContent.ressources.map((ressource, index) => (
                  <div key={index} className="border border-cyan-200 rounded-lg p-5 bg-cyan-50">
                    <div className="w-12 h-12 bg-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <div className="w-6 h-6 bg-white rounded-full"></div>
                    </div>
                    <h3 className="font-bold text-cyan-800 mb-2">
                      {ressource.nom}
                    </h3>
                    <p className="text-sm text-cyan-600 mb-2">
                      {ressource.type}
                    </p>
                    <p className="text-gray-700 text-sm mb-3">
                      {ressource.description}
                    </p>
                    <div className="text-center">
                      <span className="text-xs text-cyan-600 font-medium">
                        {ressource.url}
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
                {language === 'fr' ? 'Contact juridique' : 
                 language === 'ar' ? 'التواصل القانوني' : 
                 'Legal contact'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-700 mb-6">
                  {language === 'fr' ? 'Pour toute information sur les textes réglementaires, contactez notre service juridique.' :
                   language === 'ar' ? 'لأي معلومات بخصوص النصوص التنظيمية، تواصل مع مصلحتنا القانونية.' :
                   'For any information on regulatory texts, contact our legal service.'}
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

export default TextesLois;
