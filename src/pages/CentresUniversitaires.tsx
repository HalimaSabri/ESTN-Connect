import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CentresUniversitaires = () => {
  const { language, t } = useLanguage();

  const content = {
    fr: {
      title: "Centres Universitaires",
      subtitle: "L'excellence de la recherche au service du développement",
      description: "L'Université Mohamed Premier dispose de plusieurs centres de recherche spécialisés qui contribuent à l'avancement des connaissances et au développement régional. Ces centres pluridisciplinaires rassemblent des chercheurs de haut niveau travaillant sur des enjeux majeurs pour la société.",
      centres: [
        {
          name: "COSTE",
          fullName: "Centre de l'Oriental des Sciences et Technologies de l'Eau",
          description: "Le COSTE a pour missions principales d'assurer une formation et une recherche scientifique multidisciplinaires dans le domaine de l'eau et d'élaborer des stratégies globales pour une gestion intégrée et optimale des ressources en eau dans l'Oriental.",
          missions: [
            "Formation multidisciplinaire en sciences de l'eau",
            "Recherche scientifique sur les ressources hydriques",
            "Élaboration de stratégies de gestion intégrée",
            "Optimisation des ressources en eau",
            "Développement durable de la région de l'Oriental"
          ],
          specialites: [
            "Hydrologie",
            "Gestion des ressources en eau",
            "Technologies de traitement de l'eau",
            "Écohydrologie",
            "Climatologie et eau"
          ]
        },
        {
          name: "CUEM",
          fullName: "Centre Universitaire d'Études des Migrations",
          description: "Le CUEM est un centre pluridisciplinaire de recherche sur le phénomène migratoire maghrébin. Il regroupe des chercheurs de spécialités diverses et complémentaires dans l'étude des faits migratoires.",
          missions: [
            "Recherche sur les migrations maghrébines",
            "Analyse pluridisciplinaire des phénomènes migratoires",
            "Étude des faits migratoires contemporains",
            "Collaboration internationale sur les migrations",
            "Formation des chercheurs en études migratoires"
          ],
          specialites: [
            "Sociologues",
            "Économistes",
            "Géographes",
            "Islamologues",
            "Linguistes",
            "Juristes"
          ]
        },
        {
          name: "CULCom",
          fullName: "Centre Universitaire des Langues et Communication",
          description: "Le CULCom a pour ambition d'optimiser les travaux et études des groupes de recherche existants, et de mutualiser les infrastructures et ressources matérielles disponibles dans les différents établissements.",
          missions: [
            "Optimisation des travaux de recherche existants",
            "Mutualisation des infrastructures et ressources",
            "Coordination des groupes de recherche en langues",
            "Développement des études en communication",
            "Renforcement des collaborations inter-établissements"
          ],
          specialites: [
            "Linguistique appliquée",
            "Traductologie",
            "Communication interculturelle",
            "Didactique des langues",
            "Analyse du discours"
          ]
        },
        {
          name: "CRI",
          fullName: "Centre des Ressources Informatiques",
          description: "Le CRI est dédié au développement des infrastructures informatiques et au soutien numérique des activités de recherche et d'enseignement au sein de l'université.",
          missions: [
            "Développement des infrastructures informatiques",
            "Soutien numérique aux activités de recherche",
            "Maintenance des systèmes d'information",
            "Formation aux technologies numériques",
            "Sécurité des données et réseaux"
          ],
          specialites: [
            "Infrastructure réseau",
            "Développement logiciel",
            "Sécurité informatique",
            "Base de données",
            "Cloud computing"
          ]
        }
      ],
      objectifs: [
        "Promouvoir la recherche d'excellence",
        "Développer les collaborations interdisciplinaires",
        "Contribuer au développement socio-économique",
        "Former les chercheurs de demain",
        "Renforcer le rayonnement international"
      ],
      partenariats: [
        "Collaborations nationales et internationales",
        "Partenariats avec le secteur industriel",
        "Échanges académiques et mobilité",
        "Projets de recherche européens et internationaux",
        "Réseaux d'excellence académique"
      ]
    },
    ar: {
      title: "المراكز الجامعية",
      subtitle: "تميز البحث في خدمة التنمية",
      description: "تمتلك جامعة محمد الأول عدة مراكز بحث متخصصة تسهم في تقدم المعرفة والتنمية الإقليمية. تجمع هذه المراكز متعددة التخصصات باحثين من مستوى عالٍ يعملون على قضايا كبرى للمجتمع.",
      centres: [
        {
          name: "COSTE",
          fullName: "مركز الشرق للعلوم وتقنيات المياه",
          description: "يهدف COSTE بشكل أساسي إلى ضمان تكوين وبحث علمي متعدد التخصصات في مجال المياه، وإعداد استراتيجيات شاملة للإدارة المتكاملة والمثلى لموارد المياه في شرق المغرب.",
          missions: [
            "تكوين متعدد التخصصات في علوم المياه",
            "بحث علمي حول الموارد المائية",
            "إعداد استراتيجيات الإدارة المتكاملة",
            "تحسين موارد المياه",
            "التنمية المستدامة لمنطقة الشرق"
          ],
          specialites: [
            "علم المياه",
            "إدارة الموارد المائية",
            "تقنيات معالجة المياه",
            "الإكولوجيا المائية",
            "علم المناخ والمياه"
          ]
        },
        {
          name: "CUEM",
          fullName: "المركز الجامعي لدراسات الهجرة",
          description: "CUEM هو مركز بحثي متعدد التخصصات حول ظاهرة الهجرة المغاربية. يجمع باحثين من تخصصات متنوعة ومتكاملة في دراسة الحقائق المهاجرة.",
          missions: [
            "بحث حول هجرات المغرب العربي",
            "تحليل متعدد التخصصات للظواهر المهاجرة",
            "دراسة الحقائق المهاجرة المعاصرة",
            "تعاون دولي حول الهجرات",
            "تكوين الباحثين في دراسات الهجرة"
          ],
          specialites: [
            "علماء الاجتماع",
            "الاقتصاديون",
            "الجغرافيون",
            "المستعربون",
            "اللغويون",
            "القانونيون"
          ]
        },
        {
          name: "CULCom",
          fullName: "المركز الجامعي للغات والتواصل",
          description: "يسعى CULCom إلى تحسين أعمال ودراسات مجموعات البحث الحالية، وتشارك البن التحتية والموارد المادية المتاحة في مختلف المؤسسات.",
          missions: [
            "تحسين أعمال البحث الحالية",
            "مشاركة البن التحتية والموارد",
            "تنسيق مجموعات البحث في اللغات",
            "تطوير الدراسات في التواصل",
            "تعزيز التعاون بين المؤسسات"
          ],
          specialites: [
            "اللسانيات التطبيقية",
            "علم الترجمة",
            "التواصل بين الثقافات",
            "ديداكتيك اللغات",
            "تحليل الخطاب"
          ]
        },
        {
          name: "CRI",
          fullName: "مركز الموارد المعلوماتية",
          description: "CRI مخصص لتطوير البنية التحتية المعلوماتية والدعم الرقمي لأنشطة البحث والتدريس داخل الجامعة.",
          missions: [
            "تطوير البنية التحتية المعلوماتية",
            "الدعم الرقمي لأنشطة البحث",
            "صيانة أنظمة المعلومات",
            "التكوين في التقنيات الرقمية",
            "أمن البيانات والشبكات"
          ],
          specialites: [
            "بنية الشبكة",
            "تطوير البرمجيات",
            "الأمن المعلوماتي",
            "قاعدة البيانات",
            "الحوسبة السحابية"
          ]
        }
      ],
      objectifs: [
        "تعزيز البحث المتميز",
        "تطوير التعاون متعدد التخصصات",
        "المساهمة في التنمية الاجتماعية والاقتصادية",
        "تكوين باحثي الغد",
        "تعزيز التأثير الدولي"
      ],
      partenariats: [
        "تعاونات وطنية ودولية",
        "شراكات مع القطاع الصناعي",
        "تبادلات أكاديمية وحركية",
        "مشاريع بحثية أوروبية ودولية",
        "شبكات التميز الأكاديمي"
      ]
    },
    en: {
      title: "University Centers",
      subtitle: "Research excellence in service of development",
      description: "Mohamed First University has several specialized research centers that contribute to the advancement of knowledge and regional development. These multidisciplinary centers bring together high-level researchers working on major societal issues.",
      centres: [
        {
          name: "COSTE",
          fullName: "Center of the Oriental for Water Sciences and Technologies",
          description: "COSTE's main missions are to ensure multidisciplinary training and scientific research in the field of water and to develop global strategies for integrated and optimal management of water resources in the Oriental region.",
          missions: [
            "Multidisciplinary training in water sciences",
            "Scientific research on water resources",
            "Development of integrated management strategies",
            "Optimization of water resources",
            "Sustainable development of the Oriental region"
          ],
          specialites: [
            "Hydrology",
            "Water resource management",
            "Water treatment technologies",
            "Ecohydrology",
            "Climatology and water"
          ]
        },
        {
          name: "CUEM",
          fullName: "University Center for Migration Studies",
          description: "CUEM is a multidisciplinary research center on Maghreb migration phenomena. It brings together researchers from diverse and complementary specialties in the study of migration facts.",
          missions: [
            "Research on Maghreb migrations",
            "Multidisciplinary analysis of migration phenomena",
            "Study of contemporary migration facts",
            "International collaboration on migrations",
            "Training of researchers in migration studies"
          ],
          specialites: [
            "Sociologists",
            "Economists",
            "Geographers",
            "Islamologists",
            "Linguists",
            "Jurists"
          ]
        },
        {
          name: "CULCom",
          fullName: "University Center for Languages and Communication",
          description: "CULCom aims to optimize the work and studies of existing research groups, and to pool the infrastructure and material resources available in the various establishments.",
          missions: [
            "Optimization of existing research work",
            "Pooling of infrastructure and resources",
            "Coordination of language research groups",
            "Development of communication studies",
            "Strengthening inter-institutional collaborations"
          ],
          specialites: [
            "Applied linguistics",
            "Translation studies",
            "Intercultural communication",
            "Language didactics",
            "Discourse analysis"
          ]
        },
        {
          name: "CRI",
          fullName: "Computer Resources Center",
          description: "CRI is dedicated to the development of computer infrastructure and digital support for research and teaching activities within the university.",
          missions: [
            "Development of computer infrastructure",
            "Digital support for research activities",
            "Maintenance of information systems",
            "Training in digital technologies",
            "Data and network security"
          ],
          specialites: [
            "Network infrastructure",
            "Software development",
            "Computer security",
            "Database",
            "Cloud computing"
          ]
        }
      ],
      objectifs: [
        "Promote research excellence",
        "Develop interdisciplinary collaborations",
        "Contribute to socio-economic development",
        "Train tomorrow's researchers",
        "Strengthen international influence"
      ],
      partenariats: [
        "National and international collaborations",
        "Partnerships with the industrial sector",
        "Academic exchanges and mobility",
        "European and international research projects",
        "Academic excellence networks"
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
                {language === 'fr' ? 'Présentation des centres' : 
                 language === 'ar' ? 'تقديم المراكز' : 
                 'Centers presentation'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-gray-700 leading-relaxed text-lg">
                {currentContent.description}
              </p>
            </CardContent>
          </Card>

          {/* University Centers */}
          <div className="space-y-8 mb-12">
            {currentContent.centres.map((centre, index) => (
              <Card key={index} className="shadow-lg border-brown-200">
                <CardHeader className={`bg-gradient-to-r ${
                  index === 0 ? 'from-blue-50 to-cyan-50 border-blue-200' :
                  index === 1 ? 'from-green-50 to-emerald-50 border-green-200' :
                  index === 2 ? 'from-purple-50 to-pink-50 border-purple-200' :
                  'from-orange-50 to-yellow-50 border-orange-200'
                } border-b`}>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <CardTitle className={`text-2xl font-bold ${
                        index === 0 ? 'text-blue-800' :
                        index === 1 ? 'text-green-800' :
                        index === 2 ? 'text-purple-800' :
                        'text-orange-800'
                      }`}>
                        {centre.name}
                      </CardTitle>
                      <div className={`text-lg mt-2 ${
                        index === 0 ? 'text-blue-600' :
                        index === 1 ? 'text-green-600' :
                        index === 2 ? 'text-purple-600' :
                        'text-orange-600'
                      }`}>
                        {centre.fullName}
                      </div>
                    </div>
                    <div className={`px-4 py-2 rounded-full bg-white border-2 ${
                      index === 0 ? 'border-blue-300 text-blue-700' :
                      index === 1 ? 'border-green-300 text-green-700' :
                      index === 2 ? 'border-purple-300 text-purple-700' :
                      'border-orange-300 text-orange-700'
                    } font-semibold text-sm`}>
                      {language === 'fr' ? 'Centre de recherche' : 
                       language === 'ar' ? 'مركز بحث' : 
                       'Research center'}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {centre.description}
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Missions */}
                    <div>
                      <h4 className={`font-semibold text-lg mb-3 ${
                        index === 0 ? 'text-blue-800' :
                        index === 1 ? 'text-green-800' :
                        index === 2 ? 'text-purple-800' :
                        'text-orange-800'
                      }`}>
                        {language === 'fr' ? 'Missions principales' : 
                         language === 'ar' ? 'المهام الرئيسية' : 
                         'Main missions'}
                      </h4>
                      <ul className="space-y-2">
                        {centre.missions.map((mission, missionIndex) => (
                          <li key={missionIndex} className="flex items-start gap-2">
                            <div className={`w-5 h-5 rounded-full flex-shrink-0 mt-0.5 ${
                              index === 0 ? 'bg-blue-600' :
                              index === 1 ? 'bg-green-600' :
                              index === 2 ? 'bg-purple-600' :
                              'bg-orange-600'
                            }`}>
                              <div className="w-full h-full flex items-center justify-center">
                                <div className="w-2 h-2 bg-white rounded-full"></div>
                              </div>
                            </div>
                            <span className="text-gray-700 text-sm">{mission}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Specialties */}
                    <div>
                      <h4 className={`font-semibold text-lg mb-3 ${
                        index === 0 ? 'text-blue-800' :
                        index === 1 ? 'text-green-800' :
                        index === 2 ? 'text-purple-800' :
                        'text-orange-800'
                      }`}>
                        {language === 'fr' ? 'Spécialités' : 
                         language === 'ar' ? 'التخصصات' : 
                         'Specialties'}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {centre.specialites.map((specialite, specIndex) => (
                          <span key={specIndex} className={`px-3 py-1 rounded-full text-sm font-medium ${
                            index === 0 ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                            index === 1 ? 'bg-green-100 text-green-700 border border-green-200' :
                            index === 2 ? 'bg-purple-100 text-purple-700 border border-purple-200' :
                            'bg-orange-100 text-orange-700 border border-orange-200'
                          }`}>
                            {specialite}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Objectives and Partnerships */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Objectives */}
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50 border-b border-red-200">
                <CardTitle className="text-xl font-bold text-red-800">
                  {language === 'fr' ? 'Objectifs stratégiques' : 
                   language === 'ar' ? 'الأهداف الاستراتيجية' : 
                   'Strategic objectives'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {currentContent.objectifs.map((objectif, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{objectif}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Partnerships */}
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 border-b border-indigo-200">
                <CardTitle className="text-xl font-bold text-indigo-800">
                  {language === 'fr' ? 'Partenariats' : 
                   language === 'ar' ? 'الشراكات' : 
                   'Partnerships'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {currentContent.partenariats.map((partenariat, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{partenariat}</span>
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
                {language === 'fr' ? 'Résumé des centres universitaires' : 
                 language === 'ar' ? 'ملخص المراكز الجامعية' : 
                 'Summary of university centers'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-brown-100">
                      <th className="border border-brown-300 px-4 py-3 text-left font-semibold text-brown-800">
                        {language === 'fr' ? 'Centre' : 
                         language === 'ar' ? 'المركز' : 
                         'Center'}
                      </th>
                      <th className="border border-brown-300 px-4 py-3 text-left font-semibold text-brown-800">
                        {language === 'fr' ? 'Nom complet' : 
                         language === 'ar' ? 'الاسم الكامل' : 
                         'Full name'}
                      </th>
                      <th className="border border-brown-300 px-4 py-3 text-left font-semibold text-brown-800">
                        {language === 'fr' ? 'Domaine' : 
                         language === 'ar' ? 'المجال' : 
                         'Field'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentContent.centres.map((centre, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border border-brown-300 px-4 py-3">
                          <div className={`font-bold ${
                            index === 0 ? 'text-blue-700' :
                            index === 1 ? 'text-green-700' :
                            index === 2 ? 'text-purple-700' :
                            'text-orange-700'
                          }`}>
                            {centre.name}
                          </div>
                        </td>
                        <td className="border border-brown-300 px-4 py-3">
                          <div className="text-gray-700 text-sm">
                            {centre.fullName}
                          </div>
                        </td>
                        <td className="border border-brown-300 px-4 py-3">
                          <div className={`text-sm ${
                            index === 0 ? 'text-blue-600' :
                            index === 1 ? 'text-green-600' :
                            index === 2 ? 'text-purple-600' :
                            'text-orange-600'
                          }`}>
                            {index === 0 ? (language === 'fr' ? 'Eau et technologies' :
                                           language === 'ar' ? 'المياه والتقنيات' :
                                           'Water and technologies') :
                             index === 1 ? (language === 'fr' ? 'Études migratoires' :
                                           language === 'ar' ? 'دراسات الهجرة' :
                                           'Migration studies') :
                             index === 2 ? (language === 'fr' ? 'Langues et communication' :
                                           language === 'ar' ? 'اللغات والتواصل' :
                                           'Languages and communication') :
                             (language === 'fr' ? 'Ressources informatiques' :
                              language === 'ar' ? 'الموارد المعلوماتية' :
                              'Computer resources')}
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
                {language === 'fr' ? 'Coordination des centres' : 
                 language === 'ar' ? 'تنسيق المراكز' : 
                 'Centers coordination'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-700 mb-4">
                  {language === 'fr' ? 'Pour plus d\'informations sur nos centres universitaires, contactez la direction de la recherche.' :
                   language === 'ar' ? 'لمزيد من المعلومات حول مراكزنا الجامعية، تواصل مع إدارة البحث.' :
                   'For more information about our university centers, contact the research directorate.'}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <div className="flex items-center gap-2 text-brown-600">
                    <span className="font-semibold">Email:</span>
                    <span>centres@ump.ma</span>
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

export default CentresUniversitaires;
