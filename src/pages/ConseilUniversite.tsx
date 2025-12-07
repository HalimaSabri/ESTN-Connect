import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ConseilUniversite = () => {
  const { language, t } = useLanguage();

  const content = {
    fr: {
      title: "Conseil d'Université",
      subtitle: "Organe suprême de gouvernance universitaire",
      description: "Le Conseil d'Université est l'organe délibérant suprême de l'Université Mohamed Premier. Il assure la gouvernance stratégique globale de l'établissement et prend les décisions majeures concernant l'orientation, le développement et le rayonnement de l'université. Sa composition reflète la diversité de la communauté universitaire et l'importance des partenariats externes.",
      missions: [
        "Définir la politique générale et les orientations stratégiques",
        "Approuver le budget annuel et les comptes",
        "Valider les programmes de formation et de recherche",
        "Approuver les conventions et partenariats majeurs",
        "Superviser la mise en œuvre de la politique de l'université",
        "Garantir la qualité et l'excellence académique"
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
            "Les Directeurs des écoles et instituts"
          ]
        },
        {
          categorie: "Représentants académiques",
          description: "Représentants élus des différentes catégories du personnel académique",
          membres: [
            "10 représentants des professeurs",
            "8 représentants des enseignants-chercheurs",
            "6 représentants des assistants",
            "4 représentants des chercheurs",
            "2 représentants des bibliothécaires"
          ]
        },
        {
          categorie: "Représentants étudiants",
          description: "Représentants élus de la communauté étudiante",
          membres: [
            "6 représentants des étudiants en cycle licence",
            "4 représentants des étudiants en cycle master",
            "3 représentants des étudiants en cycle doctoral",
            "2 représentants des associations étudiantes"
          ]
        },
        {
          categorie: "Représentants administratifs",
          description: "Représentants du personnel administratif et technique",
          membres: [
            "4 représentants du personnel administratif",
            "3 représentants du personnel technique",
            "2 représentants des services centraux",
            "1 représentant des services de support"
          ]
        },
        {
          categorie: "Personnalités externes",
          description: "Experts et représentants du monde socio-économique",
          membres: [
            "3 représentants du secteur économique",
            "2 représentants des collectivités territoriales",
            "2 représentants des organisations professionnelles",
            "1 expert en gouvernance universitaire",
            "1 représentant des alumni"
          ]
        }
      ],
      competences: [
        {
          domaine: "Stratégie et gouvernance",
          attributions: [
            "Adoption du projet d'établissement",
            "Définition des orientations stratégiques",
            "Approbation des réformes structurelles",
            "Validation des politiques institutionnelles"
          ]
        },
        {
          domaine: "Budget et finances",
          attributions: [
            "Adoption du budget annuel",
            "Approbation des comptes financiers",
            "Validation des investissements majeurs",
            "Supervision de la gestion financière"
          ]
        },
        {
          domaine: "Académique et pédagogique",
          attributions: [
            "Création et suppression des filières",
            "Approbation des programmes de formation",
            "Validation des nouvelles recrues académiques",
            "Supervision de la qualité académique"
          ]
        },
        {
          domaine: "Recherche et innovation",
          attributions: [
            "Approbation des programmes de recherche",
            "Validation des structures de recherche",
            "Supervision des politiques d'innovation",
            "Approbation des partenariats de recherche"
          ]
        },
        {
          domaine: "Partenariats et coopération",
          attributions: [
            "Approbation des conventions majeures",
            "Validation des partenariats stratégiques",
            "Supervision des relations internationales",
            "Approbation des accords de coopération"
          ]
        }
      ],
      fonctionnement: [
        "Sessions ordinaires : deux fois par an",
        "Sessions extraordinaires : sur convocation du Président",
        "Quorum requis : majorité absolue des membres",
        "Délibérations : à la majorité des membres présents",
        "Rapports annuels : systématiques et publiés",
        "Transparence : comptes rendus accessibles à la communauté"
      ],
      commissions: [
        {
          nom: "Commission Stratégique",
          role: "Élaboration des orientations stratégiques et du projet d'établissement",
          composition: "8 membres dont le Président",
          reunion: "Mensuelle"
        },
        {
          nom: "Commission Budget et Finances",
          role: "Analyse budgétaire et suivi financier",
          composition: "6 membres dont 1 expert financier",
          reunion: "Bimensuelle"
        },
        {
          nom: "Commission Académique",
          role: "Évaluation des programmes et questions académiques",
          composition: "10 membres dont 5 académiciens",
          reunion: "Mensuelle"
        },
        {
          nom: "Commission Recherche",
          role: "Supervision des activités de recherche et d'innovation",
          composition: "8 membres dont 4 chercheurs seniors",
          reunion: "Mensuelle"
        },
        {
          nom: "Commission Partenariats",
          role: "Évaluation des conventions et relations externes",
          composition: "6 membres dont 2 représentants externes",
          reunion: "Bimensuelle"
        },
        {
          nom: "Commission Éthique et Qualité",
          role: "Veille éthique et assurance qualité",
          composition: "5 membres dont 1 expert en éthique",
          reunion: "Trimestrielle"
        }
      ],
      realisations: [
        {
          annee: "2023-2024",
          realisations: [
            "Adoption du plan stratégique 2024-2028",
            "Validation du budget d'investissement record",
            "Création de 3 nouvelles filières d'excellence",
            "Signature de 5 partenariats internationaux majeurs",
            "Lancement du programme d'accréditation qualité"
          ]
        },
        {
          annee: "2022-2023",
          realisations: [
            "Réforme du système de gouvernance",
            "Modernisation des infrastructures universitaires",
            "Développement des programmes de recherche collaborative",
            "Renforcement des relations avec les partenaires socio-économiques",
            "Amélioration de la qualité de vie étudiante"
          ]
        }
      ],
      contact: {
        email: "conseil.universite@ump.ma",
        telephone: "+212 5XX-XXX-XXX",
        adresse: "Campus Universitaire, Oujda, Maroc"
      }
    },
    ar: {
      title: "مجلس الجامعة",
      subtitle: "الهيئة العليا للحوكمة الجامعية",
      description: "مجلس الجامعة هو الهيئة الاستشارية العليا لجامعة محمد الأول. يضمن الحوكمة الاستراتيجية الشاملة للمؤسسة ويتخذ القرارات الرئيسية بخصوص توجيه وتطور وبروز الجامعة. تركيبته تعكس تنوع المجتمع الجامعي وأهمية الشراكات الخارجية.",
      missions: [
        "تحديد السياسة العامة والتوجهات الاستراتيجية",
        "المصادقة على الميزانية السنوية والحسابات",
        "التحقق من برامج التكوين والبحث",
        "المصادقة على الاتفاقيات والشراكات الرئيسية",
        "الإشراف على تنفيذ سياسة الجامعة",
        "ضمان الجودة والتميز الأكاديمي"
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
            "مديرو المدارس والمعاهد"
          ]
        },
        {
          categorie: "ممثلو الأوساط الأكاديمية",
          description: "ممثلون منتخبون من فئات الموظفين الأكاديميين المختلفة",
          membres: [
            "10 ممثلين للأساتذة",
            "8 ممثلين للأساتذة الباحثين",
            "6 ممثلين للمساعدين",
            "4 ممثلين للباحثين",
            "2 ممثلين للمكتبين"
          ]
        },
        {
          categorie: "ممثلو الطلاب",
          description: "ممثلون منتخبون من المجتمع الطلابي",
          membres: [
            "6 ممثلين لطلاب الإجازة",
            "4 ممثلين لطلاب الماستر",
            "3 ممثلين لطلاب الدكتوراه",
            "2 ممثلين للجمعيات الطلابية"
          ]
        },
        {
          categorie: "ممثلو الإدارة",
          description: "ممثلون من الموظفين الإداريين والفنيين",
          membres: [
            "4 ممثلين للموظفين الإداريين",
            "3 ممثلين للموظفين الفنيين",
            "2 ممثلين للمصالح المركزية",
            "1 ممثل لخدمات الدعم"
          ]
        },
        {
          categorie: "شخصيات خارجية",
          description: "خبراء وممثلون من العالم الاجتماعي والاقتصادي",
          membres: [
            "3 ممثلين من القطاع الاقتصادي",
            "2 ممثلين من الجماعات الترابية",
            "2 ممثلين من المنظمات المهنية",
            "1 خبير في الحوكمة الجامعية",
            "1 ممثل من الخريجين"
          ]
        }
      ],
      competences: [
        {
          domaine: "استراتيجيا وحوكمة",
          attributions: [
            "تبني مشروع المؤسسة",
            "تحديد التوجهات الاستراتيجية",
            "المصادقة على الإصلاحات الهيكلية",
            "التحقق من السياسات المؤسسية"
          ]
        },
        {
          domaine: "الميزانية والمالية",
          attributions: [
            "تبني الميزانية السنوية",
            "المصادقة على الحسابات المالية",
            "التحقق من الاستثمارات الرئيسية",
            "الإشراف على الإدارة المالية"
          ]
        },
        {
          domaine: "أكاديمي وبيداغوجي",
          attributions: [
            "إنشاء وإلغاء المسارات",
            "المصادقة على برامج التكوين",
            "التحقق من التوظيفات الأكاديمية الجديدة",
            "الإشراف على الجودة الأكاديمية"
          ]
        },
        {
          domaine: "بحث وابتكار",
          attributions: [
            "المصادقة على برامج البحث",
            "التحقق من هياكل البحث",
            "الإشراف على سياسات الابتكار",
            "المصادقة على شراكات البحث"
          ]
        },
        {
          domaine: "شراكات وتعاون",
          attributions: [
            "المصادقة على الاتفاقيات الرئيسية",
            "التحقق من الشراكات الاستراتيجية",
            "الإشراف على العلاقات الدولية",
            "المصادقة على اتفاقيات التعاون"
          ]
        }
      ],
      fonctionnement: [
        "الجلسات العادية: مرتين في السنة",
        "الجلسات الاستثنائية: بناءً على دعوة الرئيس",
        "النصاب القانوني المطلوب: الأغلبية المطلقة للأعضاء",
        "المداولات: بأغلبية الأعضاء الحاضرين",
        "التقارير السنوية: منهجية ومنشورة",
        "الشفافية: محاضر متاحة للمجتمع"
      ],
      commissions: [
        {
          nom: "اللجنة الاستراتيجية",
          role: "إعداد التوجهات الاستراتيجية ومشروع المؤسسة",
          composition: "8 أعضاء بما فيهم الرئيس",
          reunion: "شهرياً"
        },
        {
          nom: "لجنة الميزانية والمالية",
          role: "التحليل الميزاني والمتابعة المالية",
          composition: "6 أعضاء بما فيهم 1 خبير مالي",
          reunion: "مرتين في الشهر"
        },
        {
          nom: "اللجنة الأكاديمية",
          role: "تقييم البرامج والقضايا الأكاديمية",
          composition: "10 أعضاء بما فيهم 5 أكاديميين",
          reunion: "شهرياً"
        },
        {
          nom: "لجنة البحث",
          role: "الإشراف على أنشطة البحث والابتكار",
          composition: "8 أعضاء بما فيهم 4 باحثين كبار",
          reunion: "شهرياً"
        },
        {
          nom: "لجنة الشراكات",
          role: "تقييم الاتفاقيات والعلاقات الخارجية",
          composition: "6 أعضاء بما فيهم 2 ممثلين خارجيين",
          reunion: "مرتين في الشهر"
        },
        {
          nom: "لجنة الأخلاق والجودة",
          role: "الرصد الأخلاقي وضمان الجودة",
          composition: "5 أعضاء بما فيهم 1 خبير في الأخلاق",
          reunion: "كل ثلاثة أشهر"
        }
      ],
      realisations: [
        {
          annee: "2023-2024",
          realisations: [
            "تبني الخطة الاستراتيجية 2024-2028",
            "التحقق من ميزانية استثمار قياسية",
            "إنشاء 3 مسارات تميز جديدة",
            "توقيع 5 شراكات دولية رئيسية",
            "إطلاق برنامج اعتماد الجودة"
          ]
        },
        {
          annee: "2022-2023",
          realisations: [
            "إصلاح نظام الحوكمة",
            "تحديث البنية التحتية الجامعية",
            "تطوير برامج البحث التعاوني",
            "تعزيز العلاقات مع الشركاء الاجتماعيين والاقتصاديين",
            "تحسين جودة حياة الطلاب"
          ]
        }
      ],
      contact: {
        email: "conseil.universite@ump.ma",
        telephone: "+212 5XX-XXX-XXX",
        adresse: "الحرم الجامعي، وجدة، المغرب"
      }
    },
    en: {
      title: "University Council",
      subtitle: "Supreme body of university governance",
      description: "The University Council is the supreme deliberative body of Mohamed First University. It ensures the overall strategic governance of the institution and makes major decisions regarding the orientation, development, and influence of the university. Its composition reflects the diversity of the university community and the importance of external partnerships.",
      missions: [
        "Define general policy and strategic orientations",
        "Approve the annual budget and accounts",
        "Validate training and research programs",
        "Approve major agreements and partnerships",
        "Supervise the implementation of university policy",
        "Guarantee quality and academic excellence"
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
            "The Directors of schools and institutes"
          ]
        },
        {
          categorie: "Academic representatives",
          description: "Elected representatives of different categories of academic staff",
          membres: [
            "10 representatives of professors",
            "8 representatives of teacher-researchers",
            "6 representatives of assistants",
            "4 representatives of researchers",
            "2 representatives of librarians"
          ]
        },
        {
          categorie: "Student representatives",
          description: "Elected representatives of the student community",
          membres: [
            "6 representatives of undergraduate students",
            "4 representatives of master's students",
            "3 representatives of doctoral students",
            "2 representatives of student associations"
          ]
        },
        {
          categorie: "Administrative representatives",
          description: "Representatives of administrative and technical staff",
          membres: [
            "4 representatives of administrative staff",
            "3 representatives of technical staff",
            "2 representatives of central services",
            "1 representative of support services"
          ]
        },
        {
          categorie: "External personalities",
          description: "Experts and representatives of the socio-economic world",
          membres: [
            "3 representatives of the economic sector",
            "2 representatives of territorial communities",
            "2 representatives of professional organizations",
            "1 expert in university governance",
            "1 representative of alumni"
          ]
        }
      ],
      competences: [
        {
          domaine: "Strategy and governance",
          attributions: [
            "Adoption of the establishment project",
            "Definition of strategic orientations",
            "Approval of structural reforms",
            "Validation of institutional policies"
          ]
        },
        {
          domaine: "Budget and finances",
          attributions: [
            "Adoption of the annual budget",
            "Approval of financial accounts",
            "Validation of major investments",
            "Supervision of financial management"
          ]
        },
        {
          domaine: "Academic and pedagogical",
          attributions: [
            "Creation and removal of programs",
            "Approval of training programs",
            "Validation of new academic recruitments",
            "Supervision of academic quality"
          ]
        },
        {
          domaine: "Research and innovation",
          attributions: [
            "Approval of research programs",
            "Validation of research structures",
            "Supervision of innovation policies",
            "Approval of research partnerships"
          ]
        },
        {
          domaine: "Partnerships and cooperation",
          attributions: [
            "Approval of major agreements",
            "Validation of strategic partnerships",
            "Supervision of international relations",
            "Approval of cooperation agreements"
          ]
        }
      ],
      fonctionnement: [
        "Ordinary sessions: twice a year",
        "Extraordinary sessions: on convocation of the President",
        "Required quorum: absolute majority of members",
        "Deliberations: majority of members present",
        "Annual reports: systematic and published",
        "Transparency: minutes accessible to the community"
      ],
      commissions: [
        {
          nom: "Strategic Commission",
          role: "Development of strategic orientations and establishment project",
          composition: "8 members including the President",
          reunion: "Monthly"
        },
        {
          nom: "Budget and Finance Commission",
          role: "Budget analysis and financial monitoring",
          composition: "6 members including 1 financial expert",
          reunion: "Bimonthly"
        },
        {
          nom: "Academic Commission",
          role: "Evaluation of programs and academic issues",
          composition: "10 members including 5 academics",
          reunion: "Monthly"
        },
        {
          nom: "Research Commission",
          role: "Supervision of research and innovation activities",
          composition: "8 members including 4 senior researchers",
          reunion: "Monthly"
        },
        {
          nom: "Partnerships Commission",
          role: "Evaluation of agreements and external relations",
          composition: "6 members including 2 external representatives",
          reunion: "Bimonthly"
        },
        {
          nom: "Ethics and Quality Commission",
          role: "Ethical monitoring and quality assurance",
          composition: "5 members including 1 ethics expert",
          reunion: "Quarterly"
        }
      ],
      realisations: [
        {
          annee: "2023-2024",
          realisations: [
            "Adoption of the 2024-2028 strategic plan",
            "Validation of record investment budget",
            "Creation of 3 new excellence programs",
            "Signature of 5 major international partnerships",
            "Launch of the quality accreditation program"
          ]
        },
        {
          annee: "2022-2023",
          realisations: [
            "Reform of the governance system",
            "Modernization of university infrastructures",
            "Development of collaborative research programs",
            "Strengthening relations with socio-economic partners",
            "Improvement of student quality of life"
          ]
        }
      ],
      contact: {
        email: "conseil.universite@ump.ma",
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
                {language === 'fr' ? 'Présentation du Conseil d\'Université' : 
                 language === 'ar' ? 'تقديم مجلس الجامعة' : 
                 'Presentation of the University Council'}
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
                  index === 3 ? 'from-red-50 to-rose-50 border-red-200' :
                  'from-cyan-50 to-teal-50 border-cyan-200'
                } border-b`}>
                  <CardTitle className={`text-xl font-bold ${
                    index === 0 ? 'text-green-800' :
                    index === 1 ? 'text-purple-800' :
                    index === 2 ? 'text-orange-800' :
                    index === 3 ? 'text-red-800' :
                    'text-cyan-800'
                  }`}>
                    {category.categorie}
                  </CardTitle>
                  <p className={`text-sm ${
                    index === 0 ? 'text-green-600' :
                    index === 1 ? 'text-purple-600' :
                    index === 2 ? 'text-orange-600' :
                    index === 3 ? 'text-red-600' :
                    'text-cyan-600'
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
                        index === 3 ? 'bg-red-100 text-red-700' :
                        'bg-cyan-100 text-cyan-700'
                      }`}>
                        <div className={`w-2 h-2 rounded-full ${
                          index === 0 ? 'bg-green-600' :
                          index === 1 ? 'bg-purple-600' :
                          index === 2 ? 'bg-orange-600' :
                          index === 3 ? 'bg-red-600' :
                          'bg-cyan-600'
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
            <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50 border-b border-teal-200">
              <CardTitle className="text-xl font-bold text-teal-800">
                {language === 'fr' ? 'Commissions spécialisées' : 
                 language === 'ar' ? 'اللجان المتخصصة' : 
                 'Specialized commissions'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentContent.commissions.map((commission, index) => (
                  <div key={index} className="border border-teal-200 rounded-lg p-5 bg-teal-50">
                    <h3 className="text-lg font-bold text-teal-800 mb-3">
                      {commission.nom}
                    </h3>
                    <p className="text-gray-700 mb-3 text-sm">
                      {commission.role}
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-teal-600">
                        <div className="w-4 h-4 bg-teal-600 rounded-full flex-shrink-0"></div>
                        <span className="text-sm font-medium">
                          {commission.composition}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-teal-600">
                        <div className="w-4 h-4 bg-teal-600 rounded-full flex-shrink-0"></div>
                        <span className="text-sm font-medium">
                          {language === 'fr' ? 'Réunions : ' : 
                           language === 'ar' ? 'الاجتماعات : ' : 
                           'Meetings: '}{commission.reunion}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="mb-12 shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-200">
              <CardTitle className="text-xl font-bold text-green-800">
                {language === 'fr' ? 'Réalisations récentes' : 
                 language === 'ar' ? 'الإنجازات الحديثة' : 
                 'Recent achievements'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {currentContent.realisations.map((realisation, index) => (
                  <div key={index} className="border border-green-200 rounded-lg p-6 bg-green-50">
                    <h3 className="text-lg font-bold text-green-800 mb-4">
                      {realisation.annee}
                    </h3>
                    <ul className="space-y-2">
                      {realisation.realisations.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                            {itemIndex + 1}
                          </div>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className="shadow-lg border-brown-200">
            <CardHeader className="bg-gradient-to-r from-brown-50 to-gray-50 border-b border-brown-200">
              <CardTitle className="text-xl font-bold text-brown-800">
                {language === 'fr' ? 'Contact Conseil d\'Université' : 
                 language === 'ar' ? 'التواصل مجلس الجامعة' : 
                 'University Council Contact'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-700 mb-6">
                  {language === 'fr' ? 'Pour toute information concernant le Conseil d\'Université, contactez notre secrétariat.' :
                   language === 'ar' ? 'لأي معلومات بخصوص مجلس الجامعة، تواصل مع أمانتنا.' :
                   'For any information regarding the University Council, contact our secretariat.'}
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

export default ConseilUniversite;
