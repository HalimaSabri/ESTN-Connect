import { Header } from '@/components/Header';
import { useLanguage } from '@/contexts/LanguageContext';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BookOpen, Clock, Users, Award, Target, Briefcase, GraduationCap } from 'lucide-react';

const MajorDetail = () => {
  const { t, language } = useLanguage();
  const { majorId } = useParams<{ majorId: string }>();

  // Major data - this will be expanded with the specific info you'll provide
  const majorData: Record<string, any> = {
    rt: {
      code: 'RT',
      name: {
        fr: 'Réseaux et Télécommunications',
        ar: 'الشبكات والاتصالات',
        en: 'Networks and Telecommunications'
      },
      description: {
        fr: '',
        ar: '',
        en: ''
      },
      objectives: [],
      skills: [],
      career: [],
      duration: '2 ans',
      degree: 'DUT',
      capacity: '60 étudiants',
      prerequisites: {
        fr: '',
        ar: '',
        en: ''
      }
    },
    mgpdi: {
      code: 'MGPDI',
      name: {
        fr: 'Marketing et Gestion des Projets Digitaux Innovants',
        ar: 'التسويق وإدارة المشاريع الرقمية المبتكرة',
        en: 'Marketing and Management of Innovative Digital Projects'
      },
      description: {
        fr: '',
        ar: '',
        en: ''
      },
      objectives: [],
      skills: [],
      career: [],
      duration: '2 ans',
      degree: 'DUT',
      capacity: '60 étudiants',
      prerequisites: {
        fr: '',
        ar: '',
        en: ''
      }
    },
    mlt: {
      code: 'MLT',
      name: {
        fr: 'Management Logistique et Transport',
        ar: 'إدارة اللوجستيات والنقل',
        en: 'Logistics and Transport Management'
      },
      description: {
        fr: '',
        ar: '',
        en: ''
      },
      objectives: [],
      skills: [],
      career: [],
      duration: '2 ans',
      degree: 'DUT',
      capacity: '60 étudiants',
      prerequisites: {
        fr: '',
        ar: '',
        en: ''
      }
    },
    fbtd: {
      code: 'FBTD',
      name: {
        fr: 'Finance, Banque et Transformation Digitale',
        ar: 'المالية والبنوك والتحول الرقمي',
        en: 'Finance, Banking and Digital Transformation'
      },
      description: {
        fr: '',
        ar: '',
        en: ''
      },
      objectives: [],
      skills: [],
      career: [],
      duration: '2 ans',
      degree: 'DUT',
      capacity: '60 étudiants',
      prerequisites: {
        fr: '',
        ar: '',
        en: ''
      }
    },
    ilcs: {
      code: 'ILCS',
      name: {
        fr: 'Ingénierie Logiciel et Cybersecurity',
        ar: 'هندسة البرمجيات والأمن السيبراني',
        en: 'Software Engineering and Cybersecurity'
      },
      description: {
        fr: '',
        ar: '',
        en: ''
      },
      objectives: [],
      skills: [],
      career: [],
      duration: '2 ans',
      degree: 'DUT',
      capacity: '60 étudiants',
      prerequisites: {
        fr: '',
        ar: '',
        en: ''
      }
    },
    gccd: {
      code: 'GCCD',
      name: {
        fr: 'Génie Civil – Construction Durable',
        ar: 'الهندسة المدنية - البناء المستدام',
        en: 'Civil Engineering - Sustainable Construction'
      },
      description: {
        fr: '',
        ar: '',
        en: ''
      },
      objectives: [],
      skills: [],
      career: [],
      duration: '2 ans',
      degree: 'DUT',
      capacity: '60 étudiants',
      prerequisites: {
        fr: '',
        ar: '',
        en: ''
      }
    },
    idsd: {
      code: 'IDSD',
      name: {
        fr: 'Informatique Décisionnelle et Sciences des Données',
        ar: 'المعلوماتية القرارية وعلوم البيانات',
        en: 'Business Intelligence and Data Sciences'
      },
      description: {
        fr: '',
        ar: '',
        en: ''
      },
      objectives: [],
      skills: [],
      career: [],
      duration: '2 ans',
      degree: 'DUT',
      capacity: '60 étudiants',
      prerequisites: {
        fr: '',
        ar: '',
        en: ''
      }
    },
    gee: {
      code: 'GEE',
      name: {
        fr: 'Génie de l\'Eau et de l\'Environnement',
        ar: 'هندسة المياه والبيئة',
        en: 'Water and Environmental Engineering'
      },
      description: {
        fr: '',
        ar: '',
        en: ''
      },
      objectives: [],
      skills: [],
      career: [],
      duration: '2 ans',
      degree: 'DUT',
      capacity: '60 étudiants',
      prerequisites: {
        fr: '',
        ar: '',
        en: ''
      }
    },
    gitam: {
      code: 'GITAM',
      name: {
        fr: 'Génie Industriel 4.0 et Techniques Avancées de la Maintenance',
        ar: 'الهندسة الصناعية 4.0 وتقنيات الصيانة المتقدمة',
        en: 'Industrial Engineering 4.0 and Advanced Maintenance Techniques'
      },
      description: {
        fr: '',
        ar: '',
        en: ''
      },
      objectives: [],
      skills: [],
      career: [],
      duration: '2 ans',
      degree: 'DUT',
      capacity: '60 étudiants',
      prerequisites: {
        fr: '',
        ar: '',
        en: ''
      }
    },
    wm: {
      code: 'WM',
      name: {
        fr: 'Web Marketing',
        ar: 'التسويق الإلكتروني',
        en: 'Web Marketing'
      },
      description: {
        fr: '',
        ar: '',
        en: ''
      },
      objectives: [],
      skills: [],
      career: [],
      duration: '2 ans',
      degree: 'DUT',
      capacity: '60 étudiants',
      prerequisites: {
        fr: '',
        ar: '',
        en: ''
      }
    },
    dawm: {
      code: 'DAWM',
      name: {
        fr: 'Développement d\'Applications Web & Mobile',
        ar: 'تطوير تطبيقات الويب والموبايل',
        en: 'Web & Mobile Application Development'
      },
      description: {
        fr: '',
        ar: '',
        en: ''
      },
      objectives: [],
      skills: [],
      career: [],
      duration: '2 ans',
      degree: 'DUT',
      capacity: '60 étudiants',
      prerequisites: {
        fr: '',
        ar: '',
        en: ''
      }
    },
    iaid: {
      code: 'IAID',
      name: {
        fr: 'Intelligence Artificielle et Ingénierie des Données',
        ar: 'الذكاء الاصطناعي وهندسة البيانات',
        en: 'Artificial Intelligence and Data Engineering'
      },
      description: {
        fr: '',
        ar: '',
        en: ''
      },
      objectives: [],
      skills: [],
      career: [],
      duration: '2 ans',
      degree: 'DUT',
      capacity: '60 étudiants',
      prerequisites: {
        fr: '',
        ar: '',
        en: ''
      }
    }
    // Other majors will be added similarly...
  };

  const major = majorData[majorId || 'rt'];

  if (!major) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold text-brown-800 mb-4">
            {t('majorNotFound')}
          </h1>
          <Link to="/formations/initiale">
            <Button className="bg-brown-600 hover:bg-brown-700">
              {t('backToMajors')}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <Header />
      
      {/* Section that starts after header */}
      <section className="pt-56">
        <div className="container mx-auto px-4 pb-16">
          {/* Major Title */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {major.name[language]}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {majorId === 'rt' ? (
            <>
              {/* Objectifs de la formation */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">1</span>
                    </div>
                    {language === 'fr' ? 'Objectifs de la formation' : 
                     language === 'ar' ? 'أهداف التكوين' : 
                     'Training Objectives'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        `La filière Réseaux & Télécoms (R&T), revue et mise à jour dans le contexte des besoins du marché de l'emploi et de la poursuite d'études des étudiants, est organisée en quatre semestres et couronnée par un Diplôme Universitaire de Technologie (DUT). Les enseignements qui y sont dispensés ont pour objectif de former des techniciens supérieurs de haut niveau en 2 ans, capables d'occuper des emplois clés dans le secteur des Télécoms.` :
                        language === 'ar' ?
                        `تخصص الشبكات والاتصالات (R&T)، تمت مراجعته وتحديثه في سياق احتياجات سوق العمل ومتابعة الدراسات للطلاب، منظم على أربعة فصول دراسية وي crowned بشهادة جامعية للتكنولوجيا (DUT). التدريبات المقدمة تهدف إلى تكوين فنيين متفوقين من高水平 في سنتين، قادرين على شغل وظائف رئيسية في قطاع الاتصالات.` :
                        `The Networks & Telecoms (R&T) program, reviewed and updated in the context of job market needs and student academic progression, is organized over four semesters and culminates in a University Diploma of Technology (DUT). The training provided aims to develop high-level senior technicians in 2 years, capable of holding key positions in the Telecom sector.`
                      }
                    </p>
                    <p>
                      {language === 'fr' ? "C'est une formation à large spectre couvrant les domaines de :" :
                        language === 'ar' ? "هذا تكوين واسع النطاق يغطي مجالات :" :
                        "This is a broad-spectrum training covering the areas of:"
                      }
                    </p>
                    <div className="bg-brown-50 p-6 rounded-lg border-l-4 border-brown-600">
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-brown-600 rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            {language === 'fr' ? "Réseaux de télécommunications : Antennes & Propagation, Hyperfréquences, Réseaux d'accès câblés et sans fil, lignes de Transmission, Réseaux des opérateurs télécoms et des câblo-opérateurs, Téléphonie fixe et mobile, …" :
                             language === 'ar' ? "شبكات الاتصالات : الهوائيات والانتشار، الترددات العالية، شبكات الوصول السلكية واللاسلكية، خطوط النقل، شبكات مشغلي الاتصالات وشركات الكابلات، الهاتف الثابت والمتنقل، …" :
                             "Telecommunication networks: Antennas & Propagation, Microwaves, Wired and wireless access networks, Transmission lines, Telecom operator and cable operator networks, Fixed and mobile telephony, …"
                            }
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-brown-600 rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            {language === 'fr' ? "Réseaux Informatiques" :
                             language === 'ar' ? "شبكات الكمبيوتر" :
                             "Computer Networks"
                            }
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-brown-600 rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            {language === 'fr' ? "Développement d'applications pour les télécoms : algorithmique, programmation, base de données, systèmes d'information, …" :
                             language === 'ar' ? "تطوير تطبيقات الاتصالات : الخوارزميات، البرمجة، قواعد البيانات، أنظمة المعلومات، …" :
                             "Telecom application development: algorithms, programming, databases, information systems, …"
                            }
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-brown-600 rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            {language === 'fr' ? "Programmation mobile" :
                             language === 'ar' ? "البرمجة المحمولة" :
                             "Mobile programming"
                            }
                          </div>
                        </li>
                      </ul>
                    </div>
                    <p>
                      {language === 'fr' ? 
                        "La nécessité d'une telle formation diplômante (Bac + 2) se faisait de plus en plus sentir pour combler le vide dans cette spécialité. L'accroissement des besoins de personnel qualifié dans ce domaine résulte de six éléments principaux :" :
                        language === 'ar' ?
                        "كانت الحاجة إلى مثل هذا التكوين المؤدي (بك + 2) تزداد بشكل متزايد لملء الفراغ في هذا التخصص. الزيادة في احتياجات الموظفين المؤهلين في هذا المجال ناتجة عن ستة عناصر رئيسية :" :
                        "The need for such a degree program (Bac + 2) was increasingly felt to fill the gap in this specialty. The growing need for qualified personnel in this area results from six main elements:"
                      }
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      {[
                        language === 'fr' ? "L'avènement de nouvelles technologies et services" :
                        language === 'ar' ? "ظهور تقنيات وخدمات جديدة" :
                        "The advent of new technologies and services",
                        language === 'fr' ? "L'augmentation du nombre de réseaux et du nombre des services proposés sur ces réseaux" :
                        language === 'ar' ? "زيادة عدد الشبكات وعدد الخدمات المقدمة على هذه الشبكات" :
                        "The increase in the number of networks and the number of services offered on these networks",
                        language === 'fr' ? "L'augmentation du nombre d'utilisateurs de ces services" :
                        language === 'ar' ? "زيادة عدد مستخدمي هذه الخدمات" :
                        "The increase in the number of users of these services",
                        language === 'fr' ? "L'accroissement de la complexité des réseaux, des matériels de télécommunication et des services qu'ils supportent" :
                        language === 'ar' ? "زيادة تعقيد الشبكات ومعدات الاتصالات والخدمات التي تدعمها" :
                        "The growing complexity of networks, telecommunications equipment and the services they support",
                        language === 'fr' ? "Prolifération des sociétés de services qui proposent des services dans le domaine des R&T" :
                        language === 'ar' ? "انتشار شركات الخدمات التي تقدم خدمات في مجال R&T" :
                        "Proliferation of service companies offering services in the R&T field",
                        language === 'fr' ? "Libéralisation du domaine R&T donnant naissance à de nouvelles entreprises et l'installation au Maroc de filiales de sociétés étrangères" :
                        language === 'ar' ? "تحرير مجال R&T مما أدى إلى ولادة شركات جديدة وتثبيت في المغرب فروع شركات أجنبية" :
                        "Liberalization of the R&T sector giving birth to new companies and the establishment in Morocco of subsidiaries of foreign companies"
                      ].map((item, index) => (
                        <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-lg border border-brown-100">
                          <div className="w-6 h-6 bg-brown-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                            {index + 1}
                          </div>
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Compétences à acquérir */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    {language === 'fr' ? 'Compétences à acquérir' : 
                     language === 'ar' ? 'المهارات المكتسبة' : 
                     'Skills to Acquire'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "Le titulaire du DUT en R&T sera capable de s'adapter facilement à l'évolution technologique dans plusieurs domaines d'activités professionnelles liés aux réseaux et télécommunication. Une part importante de la formation est consacrée aux projets et aux stages en entreprises ; l'étudiant recevra également une formation aux soft skills, sciences et techniques de management et aux langues étrangères. La nature de la formation offre aux diplômés la possibilité de poursuite d'études supérieures (Ingénierie, Licence fondamentale et licence professionnelle)." :
                        language === 'ar' ?
                        "حامل DUT في R&T سيكون قادرا على التكيف بسهولة مع التطور التكنولوجي في عدة مجالات أنشطة مهنية مرتبطة بالشبكات والاتصالات. جزء مهم من التكوين مخصص للمشاريع والتدريبات في الشركات؛ الطالب سيتلقى أيضا تكوينا في المهارات الناعمة، العلوم وتقنيات الإدارة واللغات الأجنبية. طبيعة التكوين تقدم للخريجين إمكانية متابعة الدراسات العليا (الهندسة، الإجازة الأساسية والإجازة المهنية)." :
                        "The holder of the DUT in R&T will be able to easily adapt to technological evolution in several professional activity areas related to networks and telecommunications. A significant part of the training is dedicated to projects and internships in companies; the student will also receive training in soft skills, management sciences and techniques and foreign languages. The nature of the training offers graduates the possibility of pursuing higher studies (Engineering, Fundamental License and Professional License)."
                      }
                    </p>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        {language === 'fr' ? "Points clés de la formation" :
                         language === 'ar' ? "نقاط التكوين الرئيسية" :
                         "Key training points"
                        }
                      </h4>
                      <ul className="space-y-2 text-gray-700">
                        <li>{language === 'fr' ? "• Adaptation facile à l'évolution technologique" : language === 'ar' ? "• التكيف السهل مع التطور التكنولوجي" : "• Easy adaptation to technological evolution"}</li>
                        <li>{language === 'fr' ? "• Projets et stages en entreprises" : language === 'ar' ? "• مشاريع وتدريبات في الشركات" : "• Projects and internships in companies"}</li>
                        <li>{language === 'fr' ? "• Formation aux soft skills" : language === 'ar' ? "• تكوين في المهارات الناعمة" : "• Soft skills training"}</li>
                        <li>{language === 'fr' ? "• Sciences et techniques de management" : language === 'ar' ? "• العلوم وتقنيات الإدارة" : "• Management sciences and techniques"}</li>
                        <li>{language === 'fr' ? "• Langues étrangères" : language === 'ar' ? "• اللغات الأجنبية" : "• Foreign languages"}</li>
                        <li>{language === 'fr' ? "• Possibilité de poursuite d'études supérieures" : language === 'ar' ? "• إمكانية متابعة الدراسات العليا" : "• Possibility of pursuing higher studies"}</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Débouchés de la formation */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    {language === 'fr' ? 'Débouchés de la formation' : 
                     language === 'ar' ? 'فرص العمل' : 
                     'Career Opportunities'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "Les métiers des réseaux et télécommunications consistent à comprendre, installer, administrer et maintenir les réseaux informatiques et les réseaux de télécommunications." :
                        language === 'ar' ?
                        "مهن الشبكات والاتصالات تتضمن فهم وتركيب وإدارة وصيانة شبكات الكمبيوتر وشبكات الاتصالات." :
                        "The professions of networks and telecommunications consist of understanding, installing, administering and maintaining computer networks and telecommunications networks."
                      }
                    </p>
                    <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-4">
                        {language === 'fr' ? "Exemples de métiers :" :
                         language === 'ar' ? "أمثلة المهن :" :
                         "Job examples :"
                        }
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {[
                          language === 'fr' ? "technicien(ne) en télécommunications et réseaux d'entreprise" :
                          language === 'ar' ? "فني/ة في الاتصالات وشبكات الشركة" :
                          "telecommunications and corporate network technician",
                          language === 'fr' ? "technicien(ne) de déploiement télécom" :
                          language === 'ar' ? "فني/ة نشر الاتصالات" :
                          "telecom deployment technician",
                          language === 'fr' ? "administrateur (trice) réseau informatique" :
                          language === 'ar' ? "مدير/ة شبكة الكمبيوتر" :
                          "computer network administrator",
                          language === 'fr' ? "administrateur (trice) sécurité informatique" :
                          language === 'ar' ? "مدير/ة أمن الكمبيوتر" :
                          "computer security administrator"
                        ].map((job, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-green-100">
                            <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                              <span>👔</span>
                            </div>
                            <span className="text-gray-700">{job}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organisation modulaire */}
              <Card className="shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">4</span>
                    </div>
                    {language === 'fr' ? 'Organisation modulaire de la filière' : 
                     language === 'ar' ? 'الهيكل المعياري للتخصص' : 
                     'Modular Program Organization'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {[
                      {
                        semester: language === 'fr' ? "Semestre 1" : language === 'ar' ? "الفصل الدراسي 1" : "Semester 1",
                        modules: [
                          language === 'fr' ? "Langues Etrangères (Anglais/ Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية)" :
                          "Foreign Languages (English/ French)",
                          language === 'fr' ? "Electrostatique et magnétisme" :
                          language === 'ar' ? "الكهرباء الساكنة والمغناطيسية" :
                          "Electrostatics and magnetism",
                          language === 'fr' ? "CIRCUITS ET SIMULATION ELECTRIQUES" :
                          language === 'ar' ? "الدوائر والمحاكاة الكهربائية" :
                          "CIRCUITS AND ELECTRICAL SIMULATION",
                          language === 'fr' ? "Algorithmique et Programmation" :
                          language === 'ar' ? "الخوارزميات والبرمجة" :
                          "Algorithms and Programming",
                          language === 'fr' ? "Mathématiques I" :
                          language === 'ar' ? "الرياضيات I" :
                          "Mathematics I",
                          language === 'fr' ? "RESEAUX I" :
                          language === 'ar' ? "الشبكات I" :
                          "NETWORKS I",
                          language === 'fr' ? "METHODOLOGIE DE TRAVAIL UNIVERSITAIRE" :
                          language === 'ar' ? "منهجية العمل الجامعي" :
                          "UNIVERSITY WORK METHODOLOGY"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 2" : language === 'ar' ? "الفصل الدراسي 2" : "Semester 2",
                        modules: [
                          language === 'fr' ? "Langues Etrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Culture digitale" :
                          language === 'ar' ? "الثقافة الرقمية" :
                          "Digital culture",
                          language === 'fr' ? "Electroniques analogique" :
                          language === 'ar' ? "الإلكترونيات التناظرية" :
                          "Analog electronics",
                          language === 'fr' ? "Logique et codage" :
                          language === 'ar' ? "المنطق والترميز" :
                          "Logic and coding",
                          language === 'fr' ? "Traitement de signal et hyperfréquences" :
                          language === 'ar' ? "معالجة الإشارة والترددات العالية" :
                          "Signal processing and microwaves",
                          language === 'fr' ? "MATHEMATIQUE II" :
                          language === 'ar' ? "الرياضيات II" :
                          "MATHEMATICS II",
                          language === 'fr' ? "Informatique II" :
                          language === 'ar' ? "المعلوماتية II" :
                          "Computer Science II"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 3" : language === 'ar' ? "الفصل الدراسي 3" : "Semester 3",
                        modules: [
                          language === 'fr' ? "Langues Etrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Culture and art skills" :
                          language === 'ar' ? "الثقافة والمهارات الفنية" :
                          "Culture and art skills",
                          language === 'fr' ? "Lignes de transmission et Antennes" :
                          language === 'ar' ? "خطوط النقل والهوائيات" :
                          "Transmission lines and Antennas",
                          language === 'fr' ? "Guides d'ondes et Fibre optique" :
                          language === 'ar' ? "مرشات الموجات والألياف البصرية" :
                          "Waveguides and Optical fiber",
                          language === 'fr' ? "Réseaux étendus et réseaux cellulaires" :
                          language === 'ar' ? "الشبكات الواسعة والشبكات الخلوية" :
                          "Wide area networks and cellular networks",
                          language === 'fr' ? "Programmation mobile et Java" :
                          language === 'ar' ? "البرمجة المحمولة وجافا" :
                          "Mobile programming and Java"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 4" : language === 'ar' ? "الفصل الدراسي 4" : "Semester 4",
                        modules: [
                          language === 'fr' ? "Réseaux II" :
                          language === 'ar' ? "الشبكات II" :
                          "Networks II",
                          language === 'fr' ? "Langues Etrangères (Anglais, Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية، الفرنسية)" :
                          "Foreign Languages (English, French)",
                          language === 'fr' ? "Développement personnel" :
                          language === 'ar' ? "التطور الشخصي" :
                          "Personal development",
                          language === 'fr' ? "Administration et sécurité des réseaux" :
                          language === 'ar' ? "إدارة وأمان الشبكات" :
                          "Network administration and security",
                          language === 'fr' ? "Téléphonie (fixe, Mobile, VoIP)" :
                          language === 'ar' ? "الهاتفية (الثابت، المحمول، VoIP)" :
                          "Telephony (fixed, Mobile, VoIP)",
                          language === 'fr' ? "COMMUNICATION ET CULTURE DE L'ENTREPRISE" :
                          language === 'ar' ? "التواصل وثقافة الشركة" :
                          "COMMUNICATION AND COMPANY CULTURE",
                          language === 'fr' ? "Stage technique" :
                          language === 'ar' ? "التدريب التقني" :
                          "Technical internship",
                          language === 'fr' ? "Projet de fin d'études (PFE)" :
                          language === 'ar' ? "مشروع نهاية الدراسات (PFE)" :
                          "End of studies project (PFE)"
                        ]
                      }
                    ].map((sem, semIndex) => (
                      <div key={semIndex} className="bg-gradient-to-r from-gray-50 to-brown-50 rounded-lg overflow-hidden">
                        <div className="bg-brown-600 text-white p-4">
                          <h3 className="text-xl font-bold">{sem.semester}</h3>
                        </div>
                        <div className="p-6">
                          <div className="grid md:grid-cols-2 gap-3">
                            {sem.modules.map((module, modIndex) => (
                              <div key={modIndex} className="flex items-start gap-3 p-3 bg-white rounded border border-brown-200">
                                <div className="w-6 h-6 bg-brown-100 text-brown-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                  {modIndex + 1}
                                </div>
                                <span className="text-gray-700 text-sm">{module}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : majorId === 'mgpdi' ? (
            <>
              {/* Objectifs de la formation - Marketing */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">1</span>
                    </div>
                    {language === 'fr' ? 'Objectifs de la formation' : 
                     language === 'ar' ? 'أهداف التكوين' : 
                     'Training Objectives'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "Le DUT en Marketing et Gestion des Projets Digitaux Innovants est une formation de deux ans axés sur l'acquisition de compétences professionnelles en marketing digital, expérience utilisateur, gestion de startups, gestion de projets digitaux innovants, gestion des données, et conception et développement de logiciels. Ce programme vise à préparer les étudiants aux défis du marketing et de l'innovation technologique dans un monde de plus en plus numérique et connecté. Les étudiants apprendront à concevoir, mettre en œuvre et analyser des campagnes de marketing digital, à gérer des projets digitaux innovants et à développer des solutions technologiques adaptées aux besoins des entreprises et des consommateurs." :
                        language === 'ar' ?
                        "DUT في التسويق وإدارة المشاريع الرقمية المبتكرة هو تكوين مدته سنتان يركز على اكتساب المهارات المهنية في التسويق الرقمي، تجربة المستخدم، إدارة الشركات الناشئة، إدارة المشاريع الرقمية المبتكرة، إدارة البيانات، وتصميم وتطوير البرمجيات. يهدف هذا البرنامج إلى إعداد الطلاب لتحديات التسويق والابتكار التكنولوجي في عالم أصبح رقميا ومتصلًا بشكل متزايد. سيتعلم الطلاب تصميم وتنفيذ وتحليل حملات التسويق الرقمي، وإدارة المشاريع الرقمية المبتكرة وتطوير حلول تكنولوجية تلبي احتياجات الشركات والمستهلكين." :
                        "The DUT in Marketing and Management of Innovative Digital Projects is a two-year program focused on acquiring professional skills in digital marketing, user experience, startup management, innovative digital project management, data management, and software design and development. This program aims to prepare students for the challenges of marketing and technological innovation in an increasingly digital and connected world. Students will learn to design, implement and analyze digital marketing campaigns, manage innovative digital projects and develop technological solutions adapted to the needs of businesses and consumers."
                      }
                    </p>
                    <div className="bg-brown-50 p-6 rounded-lg border-l-4 border-brown-600">
                      <h4 className="font-semibold text-brown-800 mb-4">
                        {language === 'fr' ? "Objectifs de la formation :" :
                         language === 'ar' ? "أهداف التكوين :" :
                         "Training objectives :"
                        }
                      </h4>
                      <div className="space-y-3">
                        {[
                          language === 'fr' ? "Fournir aux étudiants une compréhension solide des principes et des pratiques du marketing digital, y compris les stratégies de marketing en ligne, la création de contenu, l'analyse des données et l'optimisation des performances." :
                          language === 'ar' ? "تزويد الطلاب بفهم قوي لمبادئ وممارسات التسويق الرقمي، بما في ذلك استراتيجيات التسويق عبر الإنترنت، وإنشاء المحتوى، وتحليل البيانات، وتحسين الأداء." :
                          "Provide students with a solid understanding of digital marketing principles and practices, including online marketing strategies, content creation, data analysis and performance optimization.",
                          language === 'fr' ? "Développer les compétences des étudiants en matière de conception et de développement de logiciels, y compris les langages de programmation, les technologies web et mobiles, et les méthodologies de développement." :
                          language === 'ar' ? "تطوير مهارات الطلاب في مجال تصميم وتطوير البرمجيات، بما في ذلك لغات البرمجة، وتقنيات الويب والموبايل، ومنهجيات التطوير." :
                          "Develop students' skills in software design and development, including programming languages, web and mobile technologies, and development methodologies.",
                          language === 'fr' ? "Préparer les étudiants à gérer des projets digitaux innovants et des startups, en leur enseignant les compétences en gestion de projet, en leadership, en entrepreneuriat et en innovation." :
                          language === 'ar' ? "إعداد الطلاب لإدارة المشاريع الرقمية المبتكرة والشركات الناشئة، من خلال تعليمهم المهارات في إدارة المشاريع، والقيادة، وريادة الأعمال، والابتكار." :
                          "Prepare students to manage innovative digital projects and startups, teaching them project management skills, leadership, entrepreneurship and innovation.",
                          language === 'fr' ? "Offrir aux étudiants des connaissances sur la gestion des données, les systèmes d'information et les meilleures pratiques en matière de protection des données et de sécurité informatique." :
                          language === 'ar' ? "تزويد الطلاب بمعرفة حول إدارة البيانات، وأنظمة المعلومات، وأفضل الممارسات في حماية البيانات وأمن المعلوماتية." :
                          "Provide students with knowledge of data management, information systems and best practices in data protection and computer security.",
                          language === 'fr' ? "Encourager le développement de compétences transversales telles que le travail en équipe, la communication, la résolution de problèmes et l'apprentissage autonome." :
                          language === 'ar' ? "تشجيع تطوير المهارات المتعددة مثل العمل الجماعي، والتواصل، وحل المشكلات، والتعلم الذاتي." :
                          "Encourage the development of cross-functional skills such as teamwork, communication, problem solving and autonomous learning.",
                          language === 'fr' ? "Exposer les étudiants à des cas réels et des projets pratiques pour leur permettre d'appliquer leurs compétences et leurs connaissances dans des situations concrètes et professionnelles." :
                          language === 'ar' ? "تعريض الطلاب لحالات واقعية ومشاريع عملية للسماح لهم بتطبيق مهاراتهم ومعرفتهم في مواقف ملموسة واحترافية." :
                          "Expose students to real cases and practical projects to allow them to apply their skills and knowledge in concrete and professional situations.",
                          language === 'fr' ? "Préparer les étudiants à intégrer rapidement et efficacement le marché du travail, en leur fournissant les compétences nécessaires pour réussir dans diverses carrières liées au marketing et à la technologie de l'information." :
                          language === 'ar' ? "إعداد الطلاب للاندماج بسرعة وفعالية في سوق العمل، من خلال تزويدهم بالمهارات اللازمة للنجاح في مختلف المسارات المهنية المرتبطة بالتسويق وتكنولوجيا المعلومات." :
                          "Prepare students to integrate quickly and effectively into the job market, providing them with the necessary skills to succeed in various careers related to marketing and information technology."
                        ].map((objective, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-brown-600 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-700">{objective}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <p>
                      {language === 'fr' ? 
                        "Le DUT en Marketing et Gestion des Projets Digitaux Innovants est une formation complète et polyvalente qui permet aux étudiants d'acquérir les compétences et les connaissances nécessaires pour réussir dans des carrières liées au marketing digital, à la gestion de projets digitaux innovants et au développement de solutions technologiques. Les diplômés de ce programme seront bien préparés pour travailler dans des entreprises de toutes tailles, des startups aux grandes entreprises, et dans divers secteurs d'activité." :
                        language === 'ar' ?
                        "DUT في التسويق وإدارة المشاريع الرقمية المبتكرة هو تكوين شامل ومتعدد الاستخدامات يسمح للطلاب باكتساب المهارات والمعارف اللازمة للنجاح في مسارات مهنية مرتبطة بالتسويق الرقمي، وإدارة المشاريع الرقمية المبتكرة، وتطوير الحلول التكنولوجية. سيكون خريجو هذا البرنامج مستعدين جيدًا للعمل في شركات من جميع الأحجام، من الشركات الناشئة إلى الشركات الكبيرة، وفي مختلف القطاعات الاقتصادية." :
                        "The DUT in Marketing and Management of Innovative Digital Projects is a comprehensive and versatile training that allows students to acquire the skills and knowledge necessary to succeed in careers related to digital marketing, management of innovative digital projects and the development of technological solutions. Graduates of this program will be well prepared to work in companies of all sizes, from startups to large companies, and in various business sectors."
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Compétences à acquérir - Marketing */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    {language === 'fr' ? 'Compétences à acquérir' : 
                     language === 'ar' ? 'المهارات المكتسبة' : 
                     'Skills to Acquire'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "Les compétences clés que les étudiants devraient acquérir au cours du programme DUT :" :
                        language === 'ar' ?
                        "المهارات الرئيسية التي يجب على الطلاب اكتسابها خلال برنامج DUT :" :
                        "The key skills that students should acquire during the DUT program :"
                      }
                    </p>
                    <div className="space-y-4">
                      {[
                        {
                          title: language === 'fr' ? "Compétences en marketing digital" :
                                 language === 'ar' ? "مهارات التسويق الرقمي" :
                                 "Digital marketing skills",
                          items: [
                            language === 'fr' ? "Connaissance des principes et stratégies de marketing en ligne" :
                            language === 'ar' ? "معرفة مبادئ واستراتيجيات التسويق عبر الإنترنت" :
                            "Knowledge of online marketing principles and strategies",
                            language === 'fr' ? "Création et gestion de contenu adapté aux différentes plateformes" :
                            language === 'ar' ? "إنشاء وإدارة المحتوى المناسب لمنصات مختلفة" :
                            "Creation and management of content adapted to different platforms",
                            language === 'fr' ? "Analyse des données de performance et optimisation des campagnes marketing" :
                            language === 'ar' ? "تحليل بيانات الأداء وتحسين الحملات التسويقية" :
                            "Performance data analysis and marketing campaign optimization"
                          ]
                        },
                        {
                          title: language === 'fr' ? "Compétences en expérience utilisateur (UX)" :
                                 language === 'ar' ? "مهارات تجربة المستخدم (UX)" :
                                 "User experience (UX) skills",
                          items: [
                            language === 'fr' ? "Conception et développement d'interfaces utilisateur attractives et fonctionnelles" :
                            language === 'ar' ? "تصميم وتطوير واجهات مستخدم جذابة ووظيفية" :
                            "Design and development of attractive and functional user interfaces",
                            language === 'fr' ? "Techniques de prototypage et de test utilisateur" :
                            language === 'ar' ? "تقنيات النماذج الأولية واختبار المستخدم" :
                            "Prototyping and user testing techniques",
                            language === 'fr' ? "Analyse des besoins et des attentes des utilisateurs" :
                            language === 'ar' ? "تحليل احتياجات وتوقعات المستخدمين" :
                            "Analysis of user needs and expectations"
                          ]
                        },
                        {
                          title: language === 'fr' ? "Compétences en gestion de startups et de projets digitaux innovants" :
                                 language === 'ar' ? "مهارات إدارة الشركات الناشئة والمشاريع الرقمية المبتكرة" :
                                 "Startup management and innovative digital project skills",
                          items: [
                            language === 'fr' ? "Planification, organisation et suivi de projets digitaux" :
                            language === 'ar' ? "تخطيط وتنظيم ومتابعة المشاريع الرقمية" :
                            "Planning, organization and monitoring of digital projects",
                            language === 'fr' ? "Techniques de gestion d'équipe et leadership" :
                            language === 'ar' ? "تقنيات إدارة الفرق والقيادة" :
                            "Team management and leadership techniques",
                            language === 'fr' ? "Capacité à identifier et exploiter des opportunités d'innovation" :
                            language === 'ar' ? "القدرة على تحديد واستغلال فرص الابتكار" :
                            "Ability to identify and exploit innovation opportunities"
                          ]
                        },
                        {
                          title: language === 'fr' ? "Compétences en gestion des données" :
                                 language === 'ar' ? "مهارات إدارة البيانات" :
                                 "Data management skills",
                          items: [
                            language === 'fr' ? "Compréhension des principes et des outils de gestion de bases de données" :
                            language === 'ar' ? "فهم مبادئ وأدوات إدارة قواعد البيانات" :
                            "Understanding of database management principles and tools",
                            language === 'fr' ? "Analyse et interprétation de données pour la prise de décision" :
                            language === 'ar' ? "تحليل وتفسير البيانات لاتخاذ القرارات" :
                            "Data analysis and interpretation for decision making",
                            language === 'fr' ? "Connaissance des meilleures pratiques en matière de protection des données et de sécurité informatique" :
                            language === 'ar' ? "معرفة أفضل الممارسات في حماية البيانات وأمن المعلوماتية" :
                            "Knowledge of best practices in data protection and computer security"
                          ]
                        },
                        {
                          title: language === 'fr' ? "Compétences en conception et développement de logiciels" :
                                 language === 'ar' ? "مهارات تصميم وتطوير البرمجيات" :
                                 "Software design and development skills",
                          items: [
                            language === 'fr' ? "Maîtrise des langages de programmation courants (ex. Python, Java, JavaScript)" :
                            language === 'ar' ? "إتقان لغات البرمجة الشائعة (مثل Python, Java, JavaScript)" :
                            "Mastery of common programming languages (e.g. Python, Java, JavaScript)",
                            language === 'fr' ? "Connaissance des technologies web et mobiles et des Framework associés" :
                            language === 'ar' ? "معرفة تقنيات الويب والموبايل والأطر المرتبطة بها" :
                            "Knowledge of web and mobile technologies and associated Frameworks",
                            language === 'fr' ? "Utilisation des méthodologies de développement de logiciels (ex. Agile, Scrum)" :
                            language === 'ar' ? "استخدام منهجيات تطوير البرمجيات (مثل Agile, Scrum)" :
                            "Use of software development methodologies (e.g. Agile, Scrum)"
                          ]
                        }
                      ].map((skillGroup, groupIndex) => (
                        <div key={groupIndex} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200">
                          <h4 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            {skillGroup.title}
                          </h4>
                          <ul className="space-y-2 text-gray-700">
                            {skillGroup.items.map((item, itemIndex) => (
                              <li key={itemIndex} className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-sm">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Débouchés de la formation - Marketing */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    {language === 'fr' ? 'Débouchés de la formation' : 
                     language === 'ar' ? 'فرص العمل' : 
                     'Career Opportunities'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-4">
                        {language === 'fr' ? "Exemples de métiers :" :
                         language === 'ar' ? "أمثلة المهن :" :
                         "Job examples :"
                        }
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {[
                          language === 'fr' ? "Chef de projet digital / Gestionnaire de projet digital" :
                          language === 'ar' ? "مدير مشروع رقمي / مدير مشروع رقمي" :
                          "Digital project manager / Digital project manager",
                          language === 'fr' ? "Spécialiste en marketing digital / Responsable marketing digital" :
                          language === 'ar' ? "خبير التسويق الرقمي / مدير التسويق الرقمي" :
                          "Digital marketing specialist / Digital marketing manager",
                          language === 'fr' ? "Concepteur UX/UI (User Experience / User Interface)" :
                          language === 'ar' ? "مصمم تجربة المستخدم/واجهة المستخدم (UX/UI)" :
                          "UX/UI designer (User Experience / User Interface)",
                          language === 'fr' ? "Développeur web front-end / back-end" :
                          language === 'ar' ? "مطور واجهة أمامية / خلفية للويب" :
                          "Front-end / back-end web developer",
                          language === 'fr' ? "Développeur d'applications mobiles" :
                          language === 'ar' ? "مطور تطبيقات الموبايل" :
                          "Mobile application developer",
                          language === 'fr' ? "Analyste de données / Data scientist" :
                          language === 'ar' ? "محلل بيانات / عالم بيانات" :
                          "Data analyst / Data scientist",
                          language === 'fr' ? "Gestionnaire de communauté / Community manager" :
                          language === 'ar' ? "مدير مجتمع / مدير مجتمع" :
                          "Community manager / Community manager",
                          language === 'fr' ? "Consultant en transformation digitale" :
                          language === 'ar' ? "مستشار التحول الرقمي" :
                          "Digital transformation consultant"
                        ].map((job, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-green-100">
                            <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                              <span>👔</span>
                            </div>
                            <span className="text-gray-700">{job}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organisation modulaire - Marketing */}
              <Card className="shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">4</span>
                    </div>
                    {language === 'fr' ? 'Organisation modulaire de la filière' : 
                     language === 'ar' ? 'الهيكل المعياري للتخصص' : 
                     'Modular Program Organization'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {[
                      {
                        semester: language === 'fr' ? "Semestre 1" : language === 'ar' ? "الفصل الدراسي 1" : "Semester 1",
                        modules: [
                          language === 'fr' ? "Comptabilité Générale" :
                          language === 'ar' ? "المحاسبة العامة" :
                          "General Accounting",
                          language === 'fr' ? "Fondements économiques" :
                          language === 'ar' ? "الأسس الاقتصادية" :
                          "Economic Fundamentals",
                          language === 'fr' ? "Mathématique appliquée et informatique de base" :
                          language === 'ar' ? "الرياضيات التطبيقية والمعلوماتية الأساسية" :
                          "Applied Mathematics and Basic Computer Science",
                          language === 'fr' ? "Markéting Fondamental" :
                          language === 'ar' ? "التسويق الأساسي" :
                          "Fundamental Marketing",
                          language === 'fr' ? "Introduction au Management et théories des organisations" :
                          language === 'ar' ? "مقدمة في الإدارة ونظريات المنظمات" :
                          "Introduction to Management and Organizational Theories",
                          language === 'fr' ? "Langues Etrangères (Anglais/ Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية)" :
                          "Foreign Languages (English/ French)",
                          language === 'fr' ? "Méthodologie de travail universitaire" :
                          language === 'ar' ? "منهجية العمل الجامعي" :
                          "University Work Methodology"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 2" : language === 'ar' ? "الفصل الدراسي 2" : "Semester 2",
                        modules: [
                          language === 'fr' ? "Marketing stratégique et opérationnel" :
                          language === 'ar' ? "التسويق الاستراتيجي والتشغيلي" :
                          "Strategic and Operational Marketing",
                          language === 'fr' ? "Financement et Réglementation des startups et projets digitaux" :
                          language === 'ar' ? "تمويل وتنظيم الشركات الناشئة والمشاريع الرقمية" :
                          "Financing and Regulation of Startups and Digital Projects",
                          language === 'fr' ? "Conception et Développement de Projets digitaux" :
                          language === 'ar' ? "تصميم وتطوير المشاريع الرقمية" :
                          "Design and Development of Digital Projects",
                          language === 'fr' ? "Techniques de Programmation (Python/JavaScript)" :
                          language === 'ar' ? "تقنيات البرمجة (Python/JavaScript)" :
                          "Programming Techniques (Python/JavaScript)",
                          language === 'fr' ? "Droit des affaires et des sociétés" :
                          language === 'ar' ? "قانون الأعمال والشركات" :
                          "Business and Company Law",
                          language === 'fr' ? "Langues Etrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Culture digitale" :
                          language === 'ar' ? "الثقافة الرقمية" :
                          "Digital Culture"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 3" : language === 'ar' ? "الفصل الدراسي 3" : "Semester 3",
                        modules: [
                          language === 'fr' ? "Marketing digital" :
                          language === 'ar' ? "التسويق الرقمي" :
                          "Digital Marketing",
                          language === 'fr' ? "Design Thinking et Innovation" :
                          language === 'ar' ? "التفكير التصميمي والابتكار" :
                          "Design Thinking and Innovation",
                          language === 'fr' ? "Design d'interface et prototypage" :
                          language === 'ar' ? "تصميم الواجهة والنماذج الأولية" :
                          "Interface Design and Prototyping",
                          language === 'fr' ? "Introduction au machine learning et data mining" :
                          language === 'ar' ? "مقدمة في تعلم الآلة وتعدين البيانات" :
                          "Introduction to Machine Learning and Data Mining",
                          language === 'fr' ? "Création et validation d'une idée de startup et Business model" :
                          language === 'ar' ? "إنشاء وتحقق من فكرة شركة ناشئة ونموذج العمل" :
                          "Creation and Validation of a Startup Idea and Business Model",
                          language === 'fr' ? "Langues Etrangéres (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Culture and art skills" :
                          language === 'ar' ? "الثقافة والمهارات الفنية" :
                          "Culture and art skills"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 4" : language === 'ar' ? "الفصل الدراسي 4" : "Semester 4",
                        modules: [
                          language === 'fr' ? "Marketing Mobile et Démarches Innovantes en Marketing Digital" :
                          language === 'ar' ? "التسويق عبر الموبايل والأساليب المبتكرة في التسويق الرقمي" :
                          "Mobile Marketing and Innovative Approaches in Digital Marketing",
                          language === 'fr' ? "Analytics et Big Data" :
                          language === 'ar' ? "التحليلات والبيانات الضخمة" :
                          "Analytics and Big Data",
                          language === 'fr' ? "Analyse et optimisation des performances digitales" :
                          language === 'ar' ? "تحليل وتحسين الأداء الرقمي" :
                          "Analysis and Optimization of Digital Performance",
                          language === 'fr' ? "Langues Etrangères (Anglais, Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية، الفرنسية)" :
                          "Foreign Languages (English, French)",
                          language === 'fr' ? "Développement personnel" :
                          language === 'ar' ? "التطور الشخصي" :
                          "Personal Development",
                          language === 'fr' ? "Stage technique" :
                          language === 'ar' ? "التدريب التقني" :
                          "Technical Internship",
                          language === 'fr' ? "Projet de fin d'études (PFE)" :
                          language === 'ar' ? "مشروع نهاية الدراسات (PFE)" :
                          "End of Studies Project (PFE)"
                        ]
                      }
                    ].map((sem, semIndex) => (
                      <div key={semIndex} className="bg-gradient-to-r from-gray-50 to-brown-50 rounded-lg overflow-hidden">
                        <div className="bg-brown-600 text-white p-4">
                          <h3 className="text-xl font-bold">{sem.semester}</h3>
                        </div>
                        <div className="p-6">
                          <div className="grid md:grid-cols-2 gap-3">
                            {sem.modules.map((module, modIndex) => (
                              <div key={modIndex} className="flex items-start gap-3 p-3 bg-white rounded border border-brown-200">
                                <div className="w-6 h-6 bg-brown-100 text-brown-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                  {modIndex + 1}
                                </div>
                                <span className="text-gray-700 text-sm">{module}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : majorId === 'mlt' ? (
            <>
              {/* Objectifs de la formation - MLT */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">1</span>
                    </div>
                    {language === 'fr' ? 'Objectifs de la formation' : 
                     language === 'ar' ? 'أهداف التكوين' : 
                     'Training Objectives'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "La filière de Management logistique et transport a pour objectif principal de préparer les étudiants à répondre aux exigences croissantes du marché d'emploi dans ce domaine dynamique. Cette mission revêt une importance particulière à la lumière des projets structurants lancés par le Maroc dans la région de l'Oriental, notamment le complexe industrialo-portuaire Nador West Med, le Parc industriel de Selouane et l'Agropole de Berkane. Ces initiatives requièrent des professionnels hautement qualifiés pour en assurer le succès." :
                        language === 'ar' ?
                        "يهدف تخصص إدارة اللوجستيات والنقل بشكل أساسي إلى إعداد الطلاب لتلبية المتطلبات المتزايدة لسوق العمل في هذا المجال الديناميكي. تكتسب هذه المهمة أهمية خاصة في ضوء المشاريع الهيكلية التي أطلقها المغرب في منطقة الشرق، لا سيما المجمع الصناعي والمينائي نادر ويست ميد، والحديقة الصناعية سلوان، والأغروبول بركان. تتطلب هذه المبادرات متخصصين مؤهلين تأهيلاً عالياً لضمان نجاحها." :
                        "The Logistics and Transport Management program's main objective is to prepare students to meet the growing demands of the job market in this dynamic field. This mission is particularly important in light of the structuring projects launched by Morocco in the Oriental region, notably the Nador West Med industrial-port complex, the Selouane industrial park and the Berkane Agropole. These initiatives require highly qualified professionals to ensure their success."
                      }
                    </p>
                    <p>
                      {language === 'fr' ? 
                        "Notre programme propose une formation théorique et pratique de haut niveau, couvrant l'ensemble des maillons de la chaîne logistique, permettant ainsi à nos diplômés de saisir les nombreuses opportunités de carrière dans ce secteur stratégique." :
                        language === 'ar' ?
                        "يقدم برنامجنا تكويناً نظرياً وعملياً من المستوى الرفيع، يغطي جميع حلقات سلسلة التوريد، مما يسمح لخريجينا بالاستفادة من الفرص الوظيفية العديدة في هذا القطاع الاستراتيجي." :
                        "Our program offers high-level theoretical and practical training, covering all links in the logistics chain, thus enabling our graduates to seize the numerous career opportunities in this strategic sector."
                      }
                    </p>
                    <p>
                      {language === 'fr' ? 
                        "En outre, nous aspirons à former non seulement des praticiens compétents, mais aussi des chercheurs capables de mener des études approfondies et de proposer des solutions innovantes aux défis logistiques actuels et futurs." :
                        language === 'ar' ?
                        "بالإضافة إلى ذلك، نسعى إلى تكوين ليس فقط ممارسين أكفاء، بل أيضاً باحثين قادرين على إجراء دراسات معمقة واقتراح حلول مبتكرة للتحديات اللوجستية الحالية والمستقبلية." :
                        "Furthermore, we aspire to train not only competent practitioners but also researchers capable of conducting in-depth studies and proposing innovative solutions to current and future logistics challenges."
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Compétences à acquérir - MLT */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    {language === 'fr' ? 'Compétences à acquérir' : 
                     language === 'ar' ? 'المهارات المكتسبة' : 
                     'Skills to Acquire'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "L'ensemble de la formation a pour objectifs de donner aux étudiants les compétences suivantes :" :
                        language === 'ar' ?
                        "يهدف التكوين بأكمله إلى منح الطلاب المهارات التالية :" :
                        "The entire training aims to give students the following skills:"
                      }
                    </p>
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Gestion et optimisation de la chaine logistique globale" :
                        language === 'ar' ? "إدارة وتحسين سلسلة التوريد العالمية" :
                        "Management and optimization of the global logistics chain",
                        language === 'fr' ? "Suivi des performances logistiques" :
                        language === 'ar' ? "متابعة الأداء اللوجستي" :
                        "Monitoring logistics performance",
                        language === 'fr' ? "Résolution des problèmes logistiques" :
                        language === 'ar' ? "حل المشكلات اللوجستية" :
                        "Resolution of logistics problems",
                        language === 'fr' ? "Analyser les besoins technologiques des prestataires logistiques" :
                        language === 'ar' ? "تحليل الاحتياجات التكنولوجية لمزودي الخدمات اللوجستية" :
                        "Analyze the technological needs of logistics providers",
                        language === 'fr' ? "Maitriser les outils de négociation avec les fournisseurs" :
                        language === 'ar' ? "إتقان أدوات التفاوض مع الموردين" :
                        "Master negotiation tools with suppliers",
                        language === 'fr' ? "Coordination et sélection des modes transports" :
                        language === 'ar' ? "التنسيق واختيار وسائل النقل" :
                        "Coordination and selection of transport modes",
                        language === 'fr' ? "Gestion des flux de marchandises" :
                        language === 'ar' ? "إدارة تدفق البضائع" :
                        "Management of goods flows",
                        language === 'fr' ? "Maitriser le processus de dédouanement import/export" :
                        language === 'ar' ? "إتقان عملية التخليص الجمركي للواردات/الصادرات" :
                        "Master the import/export customs clearance process"
                      ].map((skill, index) => (
                        <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{skill}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Débouchés de la formation - MLT */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    {language === 'fr' ? 'Débouchés de la formation' : 
                     language === 'ar' ? 'فرص العمل' : 
                     'Career Opportunities'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "Les métiers visés par cette formation sont nombreux :" :
                        language === 'ar' ?
                        "المهن المستهدفة بهذا التكوين متعددة :" :
                        "The jobs targeted by this training are numerous:"
                      }
                    </p>
                    <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-4">
                        {language === 'fr' ? "Exemples de métiers :" :
                         language === 'ar' ? "أمثلة المهن :" :
                         "Job examples :"
                        }
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {[
                          language === 'fr' ? "Responsable logistique" :
                          language === 'ar' ? "مدير لوجستي" :
                          "Logistics manager",
                          language === 'fr' ? "Planificateur de la chaîne d'approvisionnement" :
                          language === 'ar' ? "مخطط سلسلة التوريد" :
                          "Supply chain planner",
                          language === 'fr' ? "Analyste logistique" :
                          language === 'ar' ? "محلل لوجستي" :
                          "Logistics analyst",
                          language === 'fr' ? "Responsable d'exploitation logistique" :
                          language === 'ar' ? "مدير التشغيل اللوجستي" :
                          "Logistics operations manager",
                          language === 'fr' ? "Responsable d'exploitation transport" :
                          language === 'ar' ? "مدير تشغيل النقل" :
                          "Transport operations manager",
                          language === 'fr' ? "Coordinateur du transport" :
                          language === 'ar' ? "منسق النقل" :
                          "Transport coordinator",
                          language === 'fr' ? "Consultant en logistique et transport" :
                          language === 'ar' ? "مستشار في اللوجستيات والنقل" :
                          "Logistics and transport consultant",
                          language === 'fr' ? "Responsable des opérations d'import/export" :
                          language === 'ar' ? "مدير عمليات الاستيراد/التصدير" :
                          "Import/export operations manager",
                          language === 'fr' ? "Chef de zone import/export" :
                          language === 'ar' ? "رئيس منطقة الاستيراد/التصدير" :
                          "Import/export zone manager",
                          language === 'fr' ? "Commissionnaire de transport international" :
                          language === 'ar' ? "وسيط النقل الدولي" :
                          "International freight forwarder"
                        ].map((job, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-green-100">
                            <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                              <span>👔</span>
                            </div>
                            <span className="text-gray-700">{job}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organisation modulaire - MLT */}
              <Card className="shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">4</span>
                    </div>
                    {language === 'fr' ? 'Organisation modulaire de la filière' : 
                     language === 'ar' ? 'الهيكل المعياري للتخصص' : 
                     'Modular Program Organization'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {[
                      {
                        semester: language === 'fr' ? "Semestre 1" : language === 'ar' ? "الفصل الدراسي 1" : "Semester 1",
                        modules: [
                          language === 'fr' ? "Fondements économiques" :
                          language === 'ar' ? "الأسس الاقتصادية" :
                          "Economic Fundamentals",
                          language === 'fr' ? "Management et théorie des organisations" :
                          language === 'ar' ? "الإدارة ونظرية المنظمات" :
                          "Management and Organizational Theory",
                          language === 'fr' ? "Comptabilité générale" :
                          language === 'ar' ? "المحاسبة العامة" :
                          "General Accounting",
                          language === 'fr' ? "Mathématiques appliquées" :
                          language === 'ar' ? "الرياضيات التطبيقية" :
                          "Applied Mathematics",
                          language === 'fr' ? "Langues étrangères (Anglais / Français )" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Méthodologie de travail universitaire" :
                          language === 'ar' ? "منهجية العمل الجامعي" :
                          "University Work Methodology",
                          language === 'fr' ? "Droit d'entreprise et du travail" :
                          language === 'ar' ? "قانون الشركات والعمل" :
                          "Business and Labor Law"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 2" : language === 'ar' ? "الفصل الدراسي 2" : "Semester 2",
                        modules: [
                          language === 'fr' ? "Système d'information logistique et Technologies digitales" :
                          language === 'ar' ? "نظام المعلومات اللوجستي والتقنيات الرقمية" :
                          "Logistics Information System and Digital Technologies",
                          language === 'fr' ? "Fondements de la logistique" :
                          language === 'ar' ? "أساسيات اللوجستيات" :
                          "Logistics Fundamentals",
                          language === 'fr' ? "Economie et approches de transport" :
                          language === 'ar' ? "الاقتصاد ونهج النقل" :
                          "Economics and Transport Approaches",
                          language === 'fr' ? "Statistique appliquée" :
                          language === 'ar' ? "الإحصاء التطبيقي" :
                          "Applied Statistics",
                          language === 'fr' ? "Marketing d'entreprise" :
                          language === 'ar' ? "تسويق الشركات" :
                          "Corporate Marketing",
                          language === 'fr' ? "Langues étrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Culture digitale" :
                          language === 'ar' ? "الثقافة الرقمية" :
                          "Digital Culture"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 3" : language === 'ar' ? "الفصل الدراسي 3" : "Semester 3",
                        modules: [
                          language === 'fr' ? "Techniques d'exploitation du transport" :
                          language === 'ar' ? "تقنيات تشغيل النقل" :
                          "Transport Operation Techniques",
                          language === 'fr' ? "Analyse comptable et financière des coûts logistiques" :
                          language === 'ar' ? "التحليل المحاسبي والمالي للتكاليف اللوجستية" :
                          "Accounting and Financial Analysis of Logistics Costs",
                          language === 'fr' ? "Logistique d'approvisionnement et de stockage" :
                          language === 'ar' ? "لوجستيات التوريد والتخزين" :
                          "Supply and Storage Logistics",
                          language === 'fr' ? "Entrepreneuriat et management de projet" :
                          language === 'ar' ? "ريادة الأعمال وإدارة المشاريع" :
                          "Entrepreneurship and Project Management",
                          language === 'fr' ? "Marketing digital et international" :
                          language === 'ar' ? "التسويق الرقمي والدولي" :
                          "Digital and International Marketing",
                          language === 'fr' ? "Langues étrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Culture and art skills" :
                          language === 'ar' ? "الثقافة والمهارات الفنية" :
                          "Culture and art skills"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 4" : language === 'ar' ? "الفصل الدراسي 4" : "Semester 4",
                        modules: [
                          language === 'fr' ? "Logistique et transport International" :
                          language === 'ar' ? "اللوجستيات والنقل الدولي" :
                          "International Logistics and Transport",
                          language === 'fr' ? "Logistique de production et de distribution" :
                          language === 'ar' ? "لوجستيات الإنتاج والتوزيع" :
                          "Production and Distribution Logistics",
                          language === 'fr' ? "Management digital de la chaîne logistique" :
                          language === 'ar' ? "الإدارة الرقمية لسلسلة التوريد" :
                          "Digital Management of the Supply Chain",
                          language === 'fr' ? "Langues étrangères (Anglais , Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية ، الفرنسية)" :
                          "Foreign Languages (English, French)",
                          language === 'fr' ? "Développement personnel" :
                          language === 'ar' ? "التطور الشخصي" :
                          "Personal Development",
                          language === 'fr' ? "Stage technique" :
                          language === 'ar' ? "التدريب التقني" :
                          "Technical Internship",
                          language === 'fr' ? "Projet de fin d'études (PFE)" :
                          language === 'ar' ? "مشروع نهاية الدراسات (PFE)" :
                          "End of Studies Project (PFE)"
                        ]
                      }
                    ].map((sem, semIndex) => (
                      <div key={semIndex} className="bg-gradient-to-r from-gray-50 to-brown-50 rounded-lg overflow-hidden">
                        <div className="bg-brown-600 text-white p-4">
                          <h3 className="text-xl font-bold">{sem.semester}</h3>
                        </div>
                        <div className="p-6">
                          <div className="grid md:grid-cols-2 gap-3">
                            {sem.modules.map((module, modIndex) => (
                              <div key={modIndex} className="flex items-start gap-3 p-3 bg-white rounded border border-brown-200">
                                <div className="w-6 h-6 bg-brown-100 text-brown-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                  {modIndex + 1}
                                </div>
                                <span className="text-gray-700 text-sm">{module}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : majorId === 'fbtd' ? (
            <>
              {/* Objectifs de la formation - FBTD */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">1</span>
                    </div>
                    {language === 'fr' ? 'Objectifs de la formation' : 
                     language === 'ar' ? 'أهداف التكوين' : 
                     'Training Objectives'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "Dans un environnement en constante mutation et de plus en plus digitalisé, caractérisé par l'expansion du numérique et la croissance de son usage dans le domaine financier, il est crucial de former des ressources humaines capables de développer des services financiers numériques et de mener des projets numériques de qualité." :
                        language === 'ar' ?
                        "في بيئة متغيرة باستمرار وتزداد رقمياً، تتميز بتوسع الرقمية ونمو استخدامها في المجال المالي، من الضروري تكوين موارد بشرية قادرة على تطوير الخدمات المالية الرقمية وإدارة مشاريع رقمية عالية الجودة." :
                        "In a constantly changing and increasingly digitalized environment, characterized by the expansion of digital technology and its growing use in the financial sector, it is crucial to train human resources capable of developing digital financial services and leading quality digital projects."
                      }
                    </p>
                    <p>
                      {language === 'fr' ? 
                        "À cet effet, l'EST -Nador- propose une filière de formation en Finance, Banque et Transformation Digitale." :
                        language === 'ar' ?
                        "لهذا الغرض، proposes EST-Nador تخصص تكوين في المالية والبنوك والتحول الرقمي." :
                        "To this end, EST-Nador offers a training program in Finance, Banking and Digital Transformation."
                      }
                    </p>
                    <p>
                      {language === 'fr' ? 
                        "Cette formation a pour objectifs de :" :
                        language === 'ar' ?
                        "تهدف هذه التكوينات إلى :" :
                        "This training aims to:"
                      }
                    </p>
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Répondre aux nouveaux défis de l'innovation digitale en environnement bancaire et financier" :
                        language === 'ar' ? "الاستجابة للتحديات الجديدة للابتكار الرقمي في البيئة المصرفية والمالية" :
                        "Respond to new challenges of digital innovation in banking and financial environment",
                        language === 'fr' ? "Comprendre les innovations digitales affectant les services financiers" :
                        language === 'ar' ? "فهم الابتكارات الرقمية المؤثرة على الخدمات المالية" :
                        "Understand digital innovations affecting financial services",
                        language === 'fr' ? "Intégrer la dimension de la transformation digitale dans la stratégie de l'entreprise" :
                        language === 'ar' ? "دمج بعد التحول الرقمي في استراتيجية الشركة" :
                        "Integrate the digital transformation dimension into corporate strategy",
                        language === 'fr' ? "Développer des compétences en comptabilité, services financiers, gestion et technologie financière" :
                        language === 'ar' ? "تطوير المهارات في المحاسبة، الخدمات المالية، الإدارة والتكنولوجيا المالية" :
                        "Develop skills in accounting, financial services, management and financial technology",
                        language === 'fr' ? "Maîtriser les outils d'ingénierie financière" :
                        language === 'ar' ? "إتقان أدوات الهندسة المالية" :
                        "Master financial engineering tools",
                        language === 'fr' ? "Répondre aux attentes des recruteurs du secteur financier, notamment dans les banques, directions financières des entreprises, startups de fintechs, etc." :
                        language === 'ar' ? "تلبية توقعات الم recruiters في القطاع المالي، لا سيما في البنوك، الإدارات المالية للشركات، شركات التكنولوجيا المالية، إلخ." :
                        "Meet the expectations of recruiters in the financial sector, particularly in banks, corporate finance departments, fintech startups, etc."
                      ].map((objective, index) => (
                        <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{objective}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Compétences à acquérir - FBTD */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    {language === 'fr' ? 'Compétences à acquérir' : 
                     language === 'ar' ? 'المهارات المكتسبة' : 
                     'Skills to Acquire'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "Les compétences techniques et analytiques à acquérir pendant les deux années de formation en finance, banque et transformation digitale sont multiples :" :
                        language === 'ar' ?
                        "المهارات التقنية والتحليلية المكتسبة خلال سنتي التكوين في المالية والبنوك والتحول الرقمي متعددة :" :
                        "The technical and analytical skills to acquire during the two years of training in finance, banking and digital transformation are multiple:"
                      }
                    </p>
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Connaître les défis et les enjeux de la digitalisation financière et bancaire" :
                        language === 'ar' ? "معرفة التحديات والمسائل المتعلقة بالرقمنة المالية والمصرفية" :
                        "Know the challenges and issues of financial and banking digitalization",
                        language === 'fr' ? "Connaître le fonctionnement et le rôle des nouveaux acteurs de la sphère financière : fintechs, moyens de paiement digitaux, téléphonie mobile, inclusion financière, etc." :
                        language === 'ar' ? "معرفة عمل ودور الفاعلين الجدد في المجال المالي: التكنولوجيا المالية، وسائل الدفع الرقمية، الهاتف المحمول، الشمول المالي، إلخ." :
                        "Know the functioning and role of new players in the financial sphere: fintechs, digital payment means, mobile telephony, financial inclusion, etc.",
                        language === 'fr' ? "Connaître les spécificités du marketing digital bancaire et financier" :
                        language === 'ar' ? "معرفة خصوصيات التسويق الرقمي المصرفي والمالي" :
                        "Know the specificities of banking and financial digital marketing",
                        language === 'fr' ? "Maîtriser les concepts de la finance, de la comptabilité, de la fiscalité, droit, informatique et les langues" :
                        language === 'ar' ? "إتقان مفاهيم المالية والمحاسبة والضرائب والقانون والمعلوماتية واللغات" :
                        "Master concepts of finance, accounting, taxation, law, computer science and languages",
                        language === 'fr' ? "Savoir interpréter les états financiers de l'entreprise, et d'en extraire les ratios comptables et financiers pour analyser sa situation financière" :
                        language === 'ar' ? "معرفة كيفية تفسير الحالات المالية للشركة واستخراج النسب المحاسبية والمالية لتحليل وضعها المالي" :
                        "Know how to interpret company financial statements and extract accounting and financial ratios to analyze its financial situation",
                        language === 'fr' ? "Elaborer le plan de trésorerie, le tableau bord de gestion et le reporting financier" :
                        language === 'ar' ? "إعداد خطة السيولة، لوحة إدارة والتقارير المالية" :
                        "Develop the cash flow plan, management dashboard and financial reporting",
                        language === 'fr' ? "Connaître des produits financiers Digitaux" :
                        language === 'ar' ? "معرفة المنتجات المالية الرقمية" :
                        "Know Digital Financial Products"
                      ].map((skill, index) => (
                        <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{skill}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Débouchés de la formation - FBTD */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    {language === 'fr' ? 'Débouchés de la formation' : 
                     language === 'ar' ? 'فرص العمل' : 
                     'Career Opportunities'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "En plus des postes classiques d'assistant Comptable, du banquier ou d'Analyste financier, etc …, cette formation conduit aux métiers suivants :" :
                        language === 'ar' ?
                        "بالإضافة إلى المناصب الكلاسيكية لمساعد محاسب، أو مصرفي أو محلل مالي، إلخ...، هذا التكوين يؤدي إلى المهن التالية :" :
                        "In addition to classic positions of accounting assistant, banker or financial analyst, etc., this training leads to the following professions:"
                      }
                    </p>
                    <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-4">
                        {language === 'fr' ? "Métiers accessibles :" :
                         language === 'ar' ? "المهن المتاحة :" :
                         "Accessible professions :"
                        }
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {[
                          language === 'fr' ? "Chargé de projet de finance digitale" :
                          language === 'ar' ? "مسؤول مشروع المالية الرقمية" :
                          "Digital finance project manager",
                          language === 'fr' ? "Chargé de clientèle dans les sociétés de bourse, OPCVM" :
                          language === 'ar' ? "مسؤول خدمة العملاء في شركات البورصة، OPCVM" :
                          "Customer service officer in stock exchange companies, OPCVM",
                          language === 'fr' ? "Conseiller financier" :
                          language === 'ar' ? "مستشار مالي" :
                          "Financial advisor",
                          language === 'fr' ? "Assistant Chef projet banque digitale" :
                          language === 'ar' ? "مساعد مدير مشروع البنك الرقمي" :
                          "Digital bank project assistant manager",
                          language === 'fr' ? "Assistant Chef de produit financier digital" :
                          language === 'ar' ? "مساعد مدير منتج مالي رقمي" :
                          "Digital financial product assistant manager",
                          language === 'fr' ? "Chargé de projet paiements numériques" :
                          language === 'ar' ? "مسؤول مشروع المدفوعات الرقمية" :
                          "Digital payments project manager",
                          language === 'fr' ? "Chargé de service mobile money" :
                          language === 'ar' ? "مسؤول خدمة المحمول موني" :
                          "Mobile money service manager"
                        ].map((job, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-green-100">
                            <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                              <span>👔</span>
                            </div>
                            <span className="text-gray-700">{job}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organisation modulaire - FBTD */}
              <Card className="shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">4</span>
                    </div>
                    {language === 'fr' ? 'Organisation modulaire de la filière' : 
                     language === 'ar' ? 'الهيكل المعياري للتخصص' : 
                     'Modular Program Organization'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {[
                      {
                        semester: language === 'fr' ? "Semestre 1" : language === 'ar' ? "الفصل الدراسي 1" : "Semester 1",
                        modules: [
                          language === 'fr' ? "Droit de l'entreprise et du travail" :
                          language === 'ar' ? "قانون الشركات والعمل" :
                          "Business and Labor Law",
                          language === 'fr' ? "Fondements économiques" :
                          language === 'ar' ? "الأسس الاقتصادية" :
                          "Economic Fundamentals",
                          language === 'fr' ? "Management et théorie des organisations" :
                          language === 'ar' ? "الإدارة ونظرية المنظمات" :
                          "Management and Organizational Theory",
                          language === 'fr' ? "Comptabilité générale 1" :
                          language === 'ar' ? "المحاسبة العامة 1" :
                          "General Accounting 1",
                          language === 'fr' ? "Mathématiques appliquées" :
                          language === 'ar' ? "الرياضيات التطبيقية" :
                          "Applied Mathematics",
                          language === 'fr' ? "Langues Etrangères (Anglais/ Français )" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية)" :
                          "Foreign Languages (English/ French)",
                          language === 'fr' ? "Méthodologie de travail universitaire" :
                          language === 'ar' ? "منهجية العمل الجامعي" :
                          "University Work Methodology"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 2" : language === 'ar' ? "الفصل الدراسي 2" : "Semester 2",
                        modules: [
                          language === 'fr' ? "Statistiques appliquées" :
                          language === 'ar' ? "الإحصاء التطبيقي" :
                          "Applied Statistics",
                          language === 'fr' ? "Mathématiques financières" :
                          language === 'ar' ? "الرياضيات المالية" :
                          "Financial Mathematics",
                          language === 'fr' ? "Environnement Bancaire et Financier" :
                          language === 'ar' ? "البيئة المصرفية والمالية" :
                          "Banking and Financial Environment",
                          language === 'fr' ? "Comptabilité générale 2" :
                          language === 'ar' ? "المحاسبة العامة 2" :
                          "General Accounting 2",
                          language === 'fr' ? "Marketing d'entreprise" :
                          language === 'ar' ? "تسويق الشركات" :
                          "Corporate Marketing",
                          language === 'fr' ? "Langues Etrangères (Anglais/ Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية)" :
                          "Foreign Languages (English/ French)",
                          language === 'fr' ? "Culture digitale" :
                          language === 'ar' ? "الثقافة الرقمية" :
                          "Digital Culture"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 3" : language === 'ar' ? "الفصل الدراسي 3" : "Semester 3",
                        modules: [
                          language === 'fr' ? "Management des opérations bancaires" :
                          language === 'ar' ? "إدارة العمليات المصرفية" :
                          "Banking Operations Management",
                          language === 'fr' ? "Contrôle de gestion" :
                          language === 'ar' ? "الرقابة الإدارية" :
                          "Management Control",
                          language === 'fr' ? "Initiation aux marchés financiers et FinTech" :
                          language === 'ar' ? "مقدمة في الأسواق المالية والتكنولوجيا المالية" :
                          "Introduction to Financial Markets and FinTech",
                          language === 'fr' ? "Marketing digital bancaire et E CRM" :
                          language === 'ar' ? "التسويق الرقمي المصرفي و E CRM" :
                          "Digital Banking Marketing and E CRM",
                          language === 'fr' ? "Entrepreneuriat et management de projet" :
                          language === 'ar' ? "ريادة الأعمال وإدارة المشاريع" :
                          "Entrepreneurship and Project Management",
                          language === 'fr' ? "Langues Etrangères (Anglais/ Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية)" :
                          "Foreign Languages (English/ French)",
                          language === 'fr' ? "Culture and art skills" :
                          language === 'ar' ? "الثقافة والمهارات الفنية" :
                          "Culture and art skills"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 4" : language === 'ar' ? "الفصل الدراسي 4" : "Semester 4",
                        modules: [
                          language === 'fr' ? "Systèmes et moyens de paiement digitaux" :
                          language === 'ar' ? "أنظمة ووسائل الدفع الرقمية" :
                          "Digital payment systems and means",
                          language === 'fr' ? "Fiscalité des entreprises" :
                          language === 'ar' ? "ضرائب الشركات" :
                          "Corporate Taxation",
                          language === 'fr' ? "Analyse et Gestion financière" :
                          language === 'ar' ? "التحليل والإدارة المالية" :
                          "Financial Analysis and Management",
                          language === 'fr' ? "Langues Etrangères (Anglais/ Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية)" :
                          "Foreign Languages (English/ French)",
                          language === 'fr' ? "Développement personnel" :
                          language === 'ar' ? "التطور الشخصي" :
                          "Personal Development",
                          language === 'fr' ? "Stage technique" :
                          language === 'ar' ? "التدريب التقني" :
                          "Technical Internship",
                          language === 'fr' ? "Projet de fin d'études (PFE)" :
                          language === 'ar' ? "مشروع نهاية الدراسات (PFE)" :
                          "End of Studies Project (PFE)"
                        ]
                      }
                    ].map((sem, semIndex) => (
                      <div key={semIndex} className="bg-gradient-to-r from-gray-50 to-brown-50 rounded-lg overflow-hidden">
                        <div className="bg-brown-600 text-white p-4">
                          <h3 className="text-xl font-bold">{sem.semester}</h3>
                        </div>
                        <div className="p-6">
                          <div className="grid md:grid-cols-2 gap-3">
                            {sem.modules.map((module, modIndex) => (
                              <div key={modIndex} className="flex items-start gap-3 p-3 bg-white rounded border border-brown-200">
                                <div className="w-6 h-6 bg-brown-100 text-brown-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                  {modIndex + 1}
                                </div>
                                <span className="text-gray-700 text-sm">{module}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : majorId === 'ilcs' ? (
            <>
              {/* Objectifs de la formation - ILCS */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">1</span>
                    </div>
                    {language === 'fr' ? 'Objectifs de la formation' : 
                     language === 'ar' ? 'أهداف التكوين' : 
                     'Training Objectives'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "L'objectif de la filière DUT en Ingénierie Logicielle et Cybersécurité est de former des techniciens supérieurs compétents et polyvalents, capables de concevoir, développer, et sécuriser des applications informatiques. Cette formation vise à répondre aux besoins du marché en professionnels qualifiés dans ces domaines, en rendant les diplômés immédiatement opérationnels." :
                        language === 'ar' ?
                        "يهدف تخصص DUT في هندسة البرمجيات والأمن السيبراني إلى تكوين فنيين متفوقين أكفاء ومتعددي المهارات، قادرين على تصميم وتطوير وتأمين تطبيقات الكمبيوتر. يهدف هذا التكوين إلى تلبية احتياجات سوق العمل للمهنيين المؤهلين في هذه المجالات، وجعل الخريجين جاهزين للعمل فوراً." :
                        "The objective of the DUT program in Software Engineering and Cybersecurity is to train competent and versatile senior technicians, capable of designing, developing, and securing computer applications. This training aims to meet market needs for qualified professionals in these fields, making graduates immediately operational."
                      }
                    </p>
                    <p>
                      {language === 'fr' ? 
                        "La mise en place de cette formation vise principalement à :" :
                        language === 'ar' ?
                        "يهدف إعداد هذا التكوين بشكل أساسي إلى :" :
                        "The implementation of this training mainly aims to:"
                      }
                    </p>
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Répondre à un besoin croissant dans les entreprises de qualifications nouvelles dans le domaine administration et cybersécurité des systèmes et développement informatiques" :
                        language === 'ar' ? "الاستجابة لطلب متزايد في الشركات على مؤهلات جديدة في مجال إدارة وأمن الأنظمة وتطوير البرمجيات" :
                        "Respond to a growing need in companies for new qualifications in system administration and cybersecurity and software development",
                        language === 'fr' ? "Développer une base solide de connaissances en programmation, Administration systèmes, réseaux, bases de données, et sécurité informatique" :
                        language === 'ar' ? "تطوير قاعدة معرفية صلبة في البرمجة، إدارة الأنظمة، الشبكات، قواعد البيانات، وأمن المعلومات" :
                        "Develop a solid knowledge base in programming, system administration, networks, databases, and computer security",
                        language === 'fr' ? "Apprendre les techniques de développement logiciel, de la conception à la réalisation et au maintien des applications informatiques" :
                        language === 'ar' ? "تعلم تقنيات تطوير البرمجيات، من التصميم إلى التنفيذ وصيانة تطبيقات الكمبيوتر" :
                        "Learn software development techniques, from design to implementation and maintenance of computer applications",
                        language === 'fr' ? "Mettre en œuvre de mesures de protection des données et infrastructures informatiques" :
                        language === 'ar' ? "تنفيذ تدابير حماية البيانات والبنى التحتية للمعلوماتية" :
                        "Implement data protection and IT infrastructure measures",
                        language === 'fr' ? "Former les étudiants à analyser des problèmes complexes et à développer des solutions informatiques adaptées" :
                        language === 'ar' ? "تدريب الطلاب على تحليل المشكلات المعقدة وتطوير حلول معلوماتية مناسبة" :
                        "Train students to analyze complex problems and develop appropriate IT solutions",
                        language === 'fr' ? "Encourager la pensée critique et la capacité à résoudre des problèmes techniques de manière efficace" :
                        language === 'ar' ? "تشجيع التفكير النقدي والقدرة على حل المشكلات التقنية بكفاءة" :
                        "Encourage critical thinking and the ability to solve technical problems effectively",
                        language === 'fr' ? "Préparer les étudiants à entrer sur le marché du travail en tant que techniciens supérieurs, en informatique et cybersécurité, souvent via des stages et des projets en entreprise" :
                        language === 'ar' ? "إعداد الطلاب لدخول سوق العمل كفنيين متفوقين في المعلوماتية والأمن السيبراني، غالباً عبر التدريبات والمشاريع في الشركات" :
                        "Prepare students to enter the job market as senior technicians in IT and cybersecurity, often through internships and company projects",
                        language === 'fr' ? "Offrir une solide formation théorique en informatique qui peut servir de base pour des études ultérieures" :
                        language === 'ar' ? "تقديم تكوين نظري صلب في المعلوماتية يمكن أن يشكل أساساً لدراسات لاحقة" :
                        "Provide solid theoretical training in computer science that can serve as a basis for further studies",
                        language === 'fr' ? "Former les étudiants aux compétences interpersonnelles et de communication, indispensables dans le travail en équipe et la gestion de projets" :
                        language === 'ar' ? "تكوين الطلاب على المهارات الشخصية والتواصل، الضرورية في العمل الجماعي وإدارة المشاريع" :
                        "Train students in interpersonal and communication skills, essential in teamwork and project management",
                        language === 'fr' ? "Préparer les étudiants à s'adapter rapidement aux évolutions technologiques et aux nouvelles méthodes et outils de l'informatique" :
                        language === 'ar' ? "إعداد الطلاب للتكيف بسرعة مع التطورات التكنولوجية والطرق والأدوات الجديدة في المعلوماتية" :
                        "Prepare students to quickly adapt to technological developments and new methods and tools in IT",
                        language === 'fr' ? "Encourager une culture de la veille technologique et de la formation continue" :
                        language === 'ar' ? "تشجيع ثقافة الرقابة التكنولوجية والتكوين المستمر" :
                        "Encourage a culture of technological monitoring and continuous training"
                      ].map((objective, index) => (
                        <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{objective}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Compétences à acquérir - ILCS */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    {language === 'fr' ? 'Compétences à acquérir' : 
                     language === 'ar' ? 'المهارات المكتسبة' : 
                     'Skills to Acquire'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Maîtrise de langages de programmation tels que Java, Python" :
                        language === 'ar' ? "إتقان لغات البرمجة مثل Java, Python" :
                        "Mastery of programming languages such as Java, Python",
                        language === 'fr' ? "Développement d'applications web, mobiles et logicielles" :
                        language === 'ar' ? "تطوير تطبيقات الويب والموبايل والبرمجيات" :
                        "Development of web, mobile and software applications",
                        language === 'fr' ? "Conception et gestion de bases de données relationnelles (SQL) et NoSQL" :
                        language === 'ar' ? "تصميم وإدارة قواعد البيانات العلائقية (SQL) و NoSQL" :
                        "Design and management of relational databases (SQL) and NoSQL",
                        language === 'fr' ? "Analyse et gestion des risques en cybersécurité, mise en place de solutions de protection" :
                        language === 'ar' ? "تحليل وإدارة المخاطر في الأمن السيبراني، تنفيذ حلول الحماية" :
                        "Analysis and management of cybersecurity risks, implementation of protection solutions",
                        language === 'fr' ? "Administration et configuration de systèmes d'exploitation (Windows, Linux)" :
                        language === 'ar' ? "إدارة وتكوين أنظمة التشغيل (Windows, Linux)" :
                        "Administration and configuration of operating systems (Windows, Linux)",
                        language === 'fr' ? "Gestion et optimisation des réseaux informatiques" :
                        language === 'ar' ? "إدارة وتحسين شبكات الكمبيوتر" :
                        "Management and optimization of computer networks",
                        language === 'fr' ? "Gestion et administration des droits des utilisateurs" :
                        language === 'ar' ? "إدارة حقوق المستخدمين" :
                        "Management and administration of user rights",
                        language === 'fr' ? "Gestion des équipements de sécurité du système d'information (antivirus, pare-feu, serveurs ...)" :
                        language === 'ar' ? "إدارة معدات أمن نظام المعلومات (مضاد الفيروسات، جدار الحماية، الخوادم ...)" :
                        "Management of information system security equipment (antivirus, firewall, servers...)",
                        language === 'fr' ? "Réalisation des tests d'intrusion en pénétrant dans un système" :
                        language === 'ar' ? "إجراء اختبارات الاختراق بالاختراق في نظام" :
                        "Performing penetration tests by penetrating a system",
                        language === 'fr' ? "Développement selon les bonnes pratiques de génie logiciel (tests unitaires, clean code)" :
                        language === 'ar' ? "التطوير وفقاً لممارسات هندسة البرمجيات الجيدة (الاختبارات الوحدوية، الكود النظيف)" :
                        "Development according to good software engineering practices (unit tests, clean code)",
                        language === 'fr' ? "Compréhension des algorithmes, structures de données et systèmes d'exploitation" :
                        language === 'ar' ? "فهم الخوارزميات وهياكل البيانات وأنظمة التشغيل" :
                        "Understanding algorithms, data structures and operating systems",
                        language === 'fr' ? "Communication technique efficace et travail en équipe" :
                        language === 'ar' ? "التواصل التقني الفعال والعمل الجماعي" :
                        "Effective technical communication and teamwork"
                      ].map((skill, index) => (
                        <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{skill}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Débouchés de la formation - ILCS */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    {language === 'fr' ? 'Débouchés de la formation' : 
                     language === 'ar' ? 'فرص العمل' : 
                     'Career Opportunities'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "Les débouchés de la formation DUT en Ingénierie logicielle et Cybersécurité sont variés et offrent de nombreuses opportunités professionnelles. Voici quelques exemples :" :
                        language === 'ar' ?
                        "فرص العمل لتكوين DUT في هندسة البرمجيات والأمن السيبراني متنوعة وتقدم العديد من الفرص المهنية. إليك بعض الأمثلة :" :
                        "The career opportunities of the DUT training in Software Engineering and Cybersecurity are varied and offer many professional opportunities. Here are some examples:"
                      }
                    </p>
                    <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-4">
                        {language === 'fr' ? "Métiers accessibles :" :
                         language === 'ar' ? "المهن المتاحة :" :
                         "Accessible professions :"
                        }
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {[
                          language === 'fr' ? "Développeur d'applications web, mobiles et logicielles" :
                          language === 'ar' ? "مطور تطبيقات الويب والموبايل والبرمجيات" :
                          "Web, mobile and software application developer",
                          language === 'fr' ? "Développeur full-stack" :
                          language === 'ar' ? "مطور full-stack" :
                          "Full-stack developer",
                          language === 'fr' ? "Analyste programmeur" :
                          language === 'ar' ? "محلل مبرمج" :
                          "Programmer analyst",
                          language === 'fr' ? "Assistant chef de projet informatique" :
                          language === 'ar' ? "مساعد مدير مشروع معلوماتي" :
                          "IT project assistant manager",
                          language === 'fr' ? "Administrateur de base de données" :
                          language === 'ar' ? "مدير قاعدة البيانات" :
                          "Database administrator",
                          language === 'fr' ? "Technicien en sécurité informatique" :
                          language === 'ar' ? "فني أمن المعلومات" :
                          "IT security technician",
                          language === 'fr' ? "Analyste en sécurité des systèmes d'information" :
                          language === 'ar' ? "محلل أمن أنظمة المعلومات" :
                          "Information systems security analyst",
                          language === 'fr' ? "Technicien en cybersécurité" :
                          language === 'ar' ? "فني الأمن السيبراني" :
                          "Cybersecurity technician",
                          language === 'fr' ? "Technicien de maintenance informatique" :
                          language === 'ar' ? "فني صيانة المعلوماتية" :
                          "IT maintenance technician",
                          language === 'fr' ? "Auditeur en sécurité informatique" :
                          language === 'ar' ? "مدقق أمن المعلومات" :
                          "IT security auditor"
                        ].map((job, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-green-100">
                            <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                              <span>👔</span>
                            </div>
                            <span className="text-gray-700">{job}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-4">
                        {language === 'fr' ? "Poursuites d'études possibles :" :
                         language === 'ar' ? "متابعة الدراسات الممكنة :" :
                         "Possible further studies :"
                        }
                      </h4>
                      <div className="space-y-3">
                        {[
                          language === 'fr' ? "Une Licence Professionnelle en informatique et/ou en cybersécurité" :
                          language === 'ar' ? "إجازة مهنية في المعلوماتية و/أو الأمن السيبراني" :
                          "A Professional License in computer science and/or cybersecurity",
                          language === 'fr' ? "Un Bachelor en informatique et/ou en cybersécurité" :
                          language === 'ar' ? "بكالوريوس في المعلوماتية و/أو الأمن السيبراني" :
                          "A Bachelor in computer science and/or cybersecurity",
                          language === 'fr' ? "Ou encore être admis dans une école d'ingénieurs spécialisée dans ces domaines" :
                          language === 'ar' ? "أو القبول في مدرسة هندسة متخصصة في هذه المجالات" :
                          "Or be admitted to an engineering school specializing in these fields"
                        ].map((study, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-blue-100">
                            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                              🎓
                            </div>
                            <span className="text-gray-700">{study}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organisation modulaire - ILCS */}
              <Card className="shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">4</span>
                    </div>
                    {language === 'fr' ? 'Organisation modulaire de la filière' : 
                     language === 'ar' ? 'الهيكل المعياري للتخصص' : 
                     'Modular Program Organization'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {[
                      {
                        semester: language === 'fr' ? "Semestre 1" : language === 'ar' ? "الفصل الدراسي 1" : "Semester 1",
                        modules: [
                          language === 'fr' ? "Algorithmique et base de programmation" :
                          language === 'ar' ? "الخوارزميات وأساسيات البرمجة" :
                          "Algorithms and programming basics",
                          language === 'fr' ? "Architecture des ordinateurs et Systèmes d'exploitation" :
                          language === 'ar' ? "هندسة الكمبيوتر وأنظمة التشغيل" :
                          "Computer architecture and Operating systems",
                          language === 'fr' ? "Systèmes d'information et Base de données" :
                          language === 'ar' ? "أنظمة المعلومات وقواعد البيانات" :
                          "Information systems and Databases",
                          language === 'fr' ? "Réseaux et sécurité informatique" :
                          language === 'ar' ? "الشبكات وأمن المعلومات" :
                          "Networks and computer security",
                          language === 'fr' ? "Technologies du web" :
                          language === 'ar' ? "تقنيات الويب" :
                          "Web technologies",
                          language === 'fr' ? "Langues étrangères (Anglais/ Français) I" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية) I" :
                          "Foreign Languages (English/ French) I",
                          language === 'fr' ? "Méthodologie de travail universitaire" :
                          language === 'ar' ? "منهجية العمل الجامعي" :
                          "University Work Methodology"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 2" : language === 'ar' ? "الفصل الدراسي 2" : "Semester 2",
                        modules: [
                          language === 'fr' ? "Modélisation et Programmation orientée objet" :
                          language === 'ar' ? "النمذجة والبرمجة الموجهة للكائنات" :
                          "Modeling and Object-Oriented Programming",
                          language === 'fr' ? "Administration Système et Cloud Computing" :
                          language === 'ar' ? "إدارة الأنظمة والحوسبة السحابية" :
                          "System Administration and Cloud Computing",
                          language === 'fr' ? "Big Data & Bases de données Avancées" :
                          language === 'ar' ? "البيانات الضخمة وقواعد البيانات المتقدمة" :
                          "Big Data & Advanced Databases",
                          language === 'fr' ? "Cybersécurité et Ethical Hacking" :
                          language === 'ar' ? "الأمن السيبراني والاختراق الأخلاقي" :
                          "Cybersecurity and Ethical Hacking",
                          language === 'fr' ? "Développement web avancé" :
                          language === 'ar' ? "تطوير الويب المتقدم" :
                          "Advanced web development",
                          language === 'fr' ? "Langues Etrangères (Anglais/ Français) II" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية) II" :
                          "Foreign Languages (English/ French) II",
                          language === 'fr' ? "Culture digitale" :
                          language === 'ar' ? "الثقافة الرقمية" :
                          "Digital Culture"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 3" : language === 'ar' ? "الفصل الدراسي 3" : "Semester 3",
                        modules: [
                          language === 'fr' ? "Atelier Génie logiciel" :
                          language === 'ar' ? "ورشة هندسة البرمجيات" :
                          "Software Engineering Workshop",
                          language === 'fr' ? "Intelligence artificielle et ingénierie des prompts" :
                          language === 'ar' ? "الذكاء الاصطناعي وهندسة المطالبات" :
                          "Artificial intelligence and prompt engineering",
                          language === 'fr' ? "Architectures distribuées et Sécurité des Applications" :
                          language === 'ar' ? "الهياكل الموزعة وأمان التطبيقات" :
                          "Distributed Architectures and Application Security",
                          language === 'fr' ? "Développement Mobile" :
                          language === 'ar' ? "تطوير الموبايل" :
                          "Mobile Development",
                          language === 'fr' ? "Entrepreneuriat et Management de projets" :
                          language === 'ar' ? "ريادة الأعمال وإدارة المشاريع" :
                          "Entrepreneurship and Project Management",
                          language === 'fr' ? "Langues Etrangères (Anglais/ Français) III" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية) III" :
                          "Foreign Languages (English/ French) III",
                          language === 'fr' ? "Compétences culturelles et artistiques" :
                          language === 'ar' ? "المهارات الثقافية والفنية" :
                          "Cultural and artistic skills"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 4" : language === 'ar' ? "الفصل الدراسي 4" : "Semester 4",
                        modules: [
                          language === 'fr' ? "Sciences pour l'Ingénierie" :
                          language === 'ar' ? "العلوم للهندسة" :
                          "Sciences for Engineering",
                          language === 'fr' ? "Virtualisation et Conteneurisation" :
                          language === 'ar' ? "الافتراضية والحاويات" :
                          "Virtualization and Containerization",
                          language === 'fr' ? "Audit et Conformité en Cybersécurité" :
                          language === 'ar' ? "التدقيق والامتثال في الأمن السيبراني" :
                          "Audit and Compliance in Cybersecurity",
                          language === 'fr' ? "Langues Etrangères (Anglais/ Français) IV" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية) IV" :
                          "Foreign Languages (English/ French) IV",
                          language === 'fr' ? "Développement personnel" :
                          language === 'ar' ? "التطور الشخصي" :
                          "Personal Development",
                          language === 'fr' ? "Stage technique" :
                          language === 'ar' ? "التدريب التقني" :
                          "Technical Internship",
                          language === 'fr' ? "Projet de fin d'études (PFE)" :
                          language === 'ar' ? "مشروع نهاية الدراسات (PFE)" :
                          "End of Studies Project (PFE)"
                        ]
                      }
                    ].map((sem, semIndex) => (
                      <div key={semIndex} className="bg-gradient-to-r from-gray-50 to-brown-50 rounded-lg overflow-hidden">
                        <div className="bg-brown-600 text-white p-4">
                          <h3 className="text-xl font-bold">{sem.semester}</h3>
                        </div>
                        <div className="p-6">
                          <div className="grid md:grid-cols-2 gap-3">
                            {sem.modules.map((module, modIndex) => (
                              <div key={modIndex} className="flex items-start gap-3 p-3 bg-white rounded border border-brown-200">
                                <div className="w-6 h-6 bg-brown-100 text-brown-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                  {modIndex + 1}
                                </div>
                                <span className="text-gray-700 text-sm">{module}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : majorId === 'gccd' ? (
            <>
              {/* Objectifs de la formation - GCCD */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">1</span>
                    </div>
                    {language === 'fr' ? 'Objectifs de la formation' : 
                     language === 'ar' ? 'أهداف التكوين' : 
                     'Training Objectives'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "La filière Génie Civil, Construction Durable proposée par l'Ecole Supérieure de Technologie de Nador (ESTN), a pour objectif de former à travers cette filière des cadres polyvalent en Génie Civil de forte culture et ouverture, capable de participer à la conception, réalisation des ouvrages de génie civil et gérer des entreprises et chantiers, tout en respectant avec rigueur les normes, les règles de conception et d'exécution du métier, d'une part, et le respect total de l'environnement et de la sécurité, d'autre part." :
                        language === 'ar' ?
                        "يهدف تخصص الهندسة المدنية، البناء المستدام الذي تقدمه المدرسة العليا للتكنولوجيا في نادر (ESTN)، إلى تكوين إطارات متعددة المهارات في الهندسة المدنية ذات ثقافة وانفتاح قويين، قادرة على المشاركة في تصميم وتنفيذ منشآت الهندسة المدنية وإدارة الشركات ومواقع البناء، مع احترام صارم للمعايير وقواعد التصميم والتنفيذ المهني من جهة، واحترام كامل للبيئة والسلامة من جهة أخرى." :
                        "The Civil Engineering, Sustainable Construction program offered by the Higher School of Technology of Nador (ESTN), aims to train through this program versatile executives in Civil Engineering with strong culture and openness, capable of participating in the design and realization of civil engineering works and managing companies and construction sites, while rigorously respecting standards, rules of design and execution of the profession, on the one hand, and total respect for the environment and safety, on the other hand."
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Compétences à acquérir - GCCD */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    {language === 'fr' ? 'Compétences à acquérir' : 
                     language === 'ar' ? 'المهارات المكتسبة' : 
                     'Skills to Acquire'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Concevoir et dimensionner des ouvrages en béton armé ou en acier" :
                        language === 'ar' ? "تصميم وتحجيم المنشآت الخرسانية المسلحة أو الفولاذية" :
                        "Design and dimension reinforced concrete or steel structures",
                        language === 'fr' ? "Maîtrise d'œuvre (du permis de construire à la construction de l'ouvrage) : guide du maître d'ouvrage dans le choix des matériaux et des systèmes à mettre en œuvre" :
                        language === 'ar' ? "إدارة الأعمال (من ترخيص البناء إلى بناء المنشأة): توجيه صاحب المشروع في اختيار المواد والأنظمة المطلوب تطبيقها" :
                        "Project management (from building permit to construction of the work): guiding the client in the choice of materials and systems to be implemented",
                        language === 'fr' ? "Elaborer des ouvrages fonctionnels, durables et économes en énergie" :
                        language === 'ar' ? "إعداد منشآت وظيفية ومستدامة وموفرة للطاقة" :
                        "Develop functional, durable and energy-efficient structures",
                        language === 'fr' ? "Gérer l'exécution des travaux, assurer la gestion financière et le management des équipes" :
                        language === 'ar' ? "إدارة تنفيذ الأعمال، وضمان الإدارة المالية وإدارة الفرق" :
                        "Manage the execution of works, ensure financial management and team management"
                      ].map((skill, index) => (
                        <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{skill}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Débouchés de la formation - GCCD */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    {language === 'fr' ? 'Débouchés de la formation' : 
                     language === 'ar' ? 'فرص العمل' : 
                     'Career Opportunities'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "Cette formation en « Génie Civil-Construction Durable\" permet aux diplômés de s'intégrer dans tous les types d'entreprises comme :" :
                        language === 'ar' ?
                        "هذا التكوين في \"الهندسة المدنية-البناء المستدام\" يسمح للخريجين بالاندماج في جميع أنواع الشركات مثل :" :
                        "This training in \"Civil Engineering-Sustainable Construction\" allows graduates to integrate into all types of companies such as:"
                      }
                    </p>
                    <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-4">
                        {language === 'fr' ? "Types d'entreprises accessibles :" :
                         language === 'ar' ? "أنواع الشركات المتاحة :" :
                         "Accessible company types :"
                        }
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {[
                          language === 'fr' ? "Entreprises de BTP (bureaux d'études et chantiers)" :
                          language === 'ar' ? "شركات البناء والأشغال العامة (مكاتب الدراسات ومواقع البناء)" :
                          "BTP companies (study offices and construction sites)",
                          language === 'fr' ? "Bureaux d'Etudes et Sociétés d'Ingénierie" :
                          language === 'ar' ? "مكاتب الدراسات وشركات الهندسة" :
                          "Study Offices and Engineering Companies"
                        ].map((company, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-green-100">
                            <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                              <span>🏢</span>
                            </div>
                            <span className="text-gray-700">{company}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organisation modulaire - GCCD */}
              <Card className="shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">4</span>
                    </div>
                    {language === 'fr' ? 'Organisation modulaire de la filière' : 
                     language === 'ar' ? 'الهيكل المعياري للتخصص' : 
                     'Modular Program Organization'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {[
                      {
                        semester: language === 'fr' ? "Semestre 1" : language === 'ar' ? "الفصل الدراسي 1" : "Semester 1",
                        modules: [
                          language === 'fr' ? "Mathématique et informatique I" :
                          language === 'ar' ? "الرياضيات والمعلوماتية I" :
                          "Mathematics and Computer Science I",
                          language === 'fr' ? "Résistance Des Matériaux" :
                          language === 'ar' ? "مقاومة المواد" :
                          "Strength of Materials",
                          language === 'fr' ? "GEOTECHNIQUE" :
                          language === 'ar' ? "جيوتقنية" :
                          "GEOTECHNICS",
                          language === 'fr' ? "Techniques de construction" :
                          language === 'ar' ? "تقنيات البناء" :
                          "Construction techniques",
                          language === 'fr' ? "Droit du travail" :
                          language === 'ar' ? "قانون العمل" :
                          "Labor Law",
                          language === 'fr' ? "Langues Etrangères (Anglais/ Français )" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية)" :
                          "Foreign Languages (English/ French)",
                          language === 'fr' ? "METHODOLOGIE DE TRAVAIL UNIVERSITAIRE" :
                          language === 'ar' ? "منهجية العمل الجامعي" :
                          "UNIVERSITY WORK METHODOLOGY"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 2" : language === 'ar' ? "الفصل الدراسي 2" : "Semester 2",
                        modules: [
                          language === 'fr' ? "Mathématiques II" :
                          language === 'ar' ? "الرياضيات II" :
                          "Mathematics II",
                          language === 'fr' ? "MATERIAUX DE GENIE CIVIL" :
                          language === 'ar' ? "مواد الهندسة المدنية" :
                          "CIVIL ENGINEERING MATERIALS",
                          language === 'fr' ? "DESSIN DE GENIE CIVIL" :
                          language === 'ar' ? "رسم الهندسة المدنية" :
                          "CIVIL ENGINEERING DRAWING",
                          language === 'fr' ? "CALCUL DES STUCTURES EN BETON ARME" :
                          language === 'ar' ? "حساب الهياكل الخرسانية المسلحة" :
                          "CALCULATION OF REINFORCED CONCRETE STRUCTURES",
                          language === 'fr' ? "TOPOGRAPHIE" :
                          language === 'ar' ? "مساحة" :
                          "TOPOGRAPHY",
                          language === 'fr' ? "Langues Etrangères (Anglais / Français )" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Culture digitale" :
                          language === 'ar' ? "الثقافة الرقمية" :
                          "Digital Culture"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 3" : language === 'ar' ? "الفصل الدراسي 3" : "Semester 3",
                        modules: [
                          language === 'fr' ? "CALCUL DES STRUCTURES EN CONSTRUCTION METALIQUE" :
                          language === 'ar' ? "حساب الهياكل في البناء المعدني" :
                          "CALCULATION OF METAL CONSTRUCTION STRUCTURES",
                          language === 'fr' ? "Matériaux des infrastructures routières" :
                          language === 'ar' ? "مواد البنية التحتية الطرقية" :
                          "Road infrastructure materials",
                          language === 'fr' ? "ROUTES" :
                          language === 'ar' ? "طرق" :
                          "ROADS",
                          language === 'fr' ? "PHYSIQUE ET ENERGITIQE DU BATIMENT" :
                          language === 'ar' ? "فيزياء وطاقة المبنى" :
                          "PHYSICS AND ENERGY OF THE BUILDING",
                          language === 'fr' ? "Transferts thermiques et hydriques dans les parois" :
                          language === 'ar' ? "الانتقالات الحرارية والمائية في الجدران" :
                          "Thermal and hydric transfers in walls",
                          language === 'fr' ? "Langues Etrangères (Anglais / Français )" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Compétences culturelles et artistiques" :
                          language === 'ar' ? "المهارات الثقافية والفنية" :
                          "Cultural and artistic skills"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 4" : language === 'ar' ? "الفصل الدراسي 4" : "Semester 4",
                        modules: [
                          language === 'fr' ? "RESEAUX" :
                          language === 'ar' ? "شبكات" :
                          "NETWORKS",
                          language === 'fr' ? "ORGANISATION DES CHANTIERS DE BATIMENT" :
                          language === 'ar' ? "تنظيم مواقع البناء" :
                          "ORGANIZATION OF BUILDING SITES",
                          language === 'fr' ? "Modélisation des Informations du Bâtiment" :
                          language === 'ar' ? "نمذجة معلومات المبنى" :
                          "Building Information Modeling",
                          language === 'fr' ? "Langues Etrangères (Anglais / Français )" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Développement personnel" :
                          language === 'ar' ? "التطور الشخصي" :
                          "Personal Development",
                          language === 'fr' ? "Stage technique" :
                          language === 'ar' ? "التدريب التقني" :
                          "Technical Internship",
                          language === 'fr' ? "Projet de fin d'études (PFE)" :
                          language === 'ar' ? "مشروع نهاية الدراسات (PFE)" :
                          "End of Studies Project (PFE)"
                        ]
                      }
                    ].map((sem, semIndex) => (
                      <div key={semIndex} className="bg-gradient-to-r from-gray-50 to-brown-50 rounded-lg overflow-hidden">
                        <div className="bg-brown-600 text-white p-4">
                          <h3 className="text-xl font-bold">{sem.semester}</h3>
                        </div>
                        <div className="p-6">
                          <div className="grid md:grid-cols-2 gap-3">
                            {sem.modules.map((module, modIndex) => (
                              <div key={modIndex} className="flex items-start gap-3 p-3 bg-white rounded border border-brown-200">
                                <div className="w-6 h-6 bg-brown-100 text-brown-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                  {modIndex + 1}
                                </div>
                                <span className="text-gray-700 text-sm">{module}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : majorId === 'idsd' ? (
            <>
              {/* Objectifs de la formation - IDSD */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">1</span>
                    </div>
                    {language === 'fr' ? 'Objectifs de la formation' : 
                     language === 'ar' ? 'أهداف التكوين' : 
                     'Training Objectives'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "Former des techniciens Supérieur en informatique décisionnelle et en sciences des données, capables de développer des solutions informatiques et de traiter des informations pour soutenir la prise de décision dans les organisations. Le programme permet également d'acquérir une compréhension approfondie des dynamiques d'entreprise et de gagner une expérience professionnelle concrète grâce à des projets et des stages." :
                        language === 'ar' ?
                        "تكوين فنيين متفوقين في المعلوماتية القرارية وعلوم البيانات، قادرين على تطوير حلول معلوماتية ومعالجة المعلومات لدعم اتخاذ القرار في المنظمات. يتيح البرنامج أيضاً اكتساب فهم عميق لديناميكيات الشركات وكسب خبرة مهنية ملموسة بفضل المشاريع والتدريبات." :
                        "Train senior technicians in business intelligence and data sciences, capable of developing IT solutions and processing information to support decision-making in organizations. The program also allows for acquiring an in-depth understanding of business dynamics and gaining concrete professional experience through projects and internships."
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Compétences à acquérir - IDSD */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    {language === 'fr' ? 'Compétences à acquérir' : 
                     language === 'ar' ? 'المهارات المكتسبة' : 
                     'Skills to Acquire'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "A la fin de cette formation, les lauréats seront compétents en :" :
                        language === 'ar' ?
                        "في نهاية هذا التكوين، سيكون الحاصلون مؤهلين في :" :
                        "At the end of this training, graduates will be competent in:"
                      }
                    </p>
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Programmation (Python, C++, HTML, CSS, JS, PHP, SQL et NoSQL)" :
                        language === 'ar' ? "البرمجة (Python, C++, HTML, CSS, JS, PHP, SQL و NoSQL)" :
                        "Programming (Python, C++, HTML, CSS, JS, PHP, SQL and NoSQL)",
                        language === 'fr' ? "Gestion de bases de données (relationnel et distribué)" :
                        language === 'ar' ? "إدارة قواعد البيانات (علائقية وموزعة)" :
                        "Database management (relational and distributed)",
                        language === 'fr' ? "Analyse efficace des données (CSI)" :
                        language === 'ar' ? "التحليل الفعال للبيانات (CSI)" :
                        "Effective data analysis (CSI)",
                        language === 'fr' ? "Outils de Business Intelligence (Power BI et Tableau)" :
                        language === 'ar' ? "أدوات ذكاء الأعمال (Power BI و Tableau)" :
                        "Business Intelligence tools (Power BI and Tableau)",
                        language === 'fr' ? "Algorithmes avancés d'intelligence artificielle et machine learning" :
                        language === 'ar' ? "خوارزميات متقدمة للذكاء الاصطناعي وتعلم الآلة" :
                        "Advanced artificial intelligence and machine learning algorithms",
                        language === 'fr' ? "Traitement de Big Data" :
                        language === 'ar' ? "معالجة البيانات الضخمة" :
                        "Big Data processing",
                        language === 'fr' ? "Visualisation de données" :
                        language === 'ar' ? "تصور البيانات" :
                        "Data visualization",
                        language === 'fr' ? "Gestion de projets et respect des normes éthiques en matière de données" :
                        language === 'ar' ? "إدارة المشاريع واحترام المعايير الأخلاقية في مجال البيانات" :
                        "Project management and compliance with ethical data standards"
                      ].map((skill, index) => (
                        <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{skill}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Débouchés de la formation - IDSD */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    {language === 'fr' ? 'Débouchés de la formation' : 
                     language === 'ar' ? 'فرص العمل' : 
                     'Career Opportunities'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "La formation dispensée en IDSD permet à son diplômé de travailler en tant que technicien développeur, assistant ou chargé d'études dans tous les secteurs d'activité pour exercer dans différents domaines :" :
                        language === 'ar' ?
                        "التكوين المقدم في IDSD يسمح لخريجه بالعمل كفني مطور، مساعد أو مكلف دراسات في جميع القطاعات النشطة لممارسة مختلف المجالات :" :
                        "The training provided in IDSD allows its graduate to work as a developer technician, assistant or study officer in all business sectors to practice in different fields:"
                      }
                    </p>
                    <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-4">
                        {language === 'fr' ? "Secteurs d'activité accessibles :" :
                         language === 'ar' ? "القطاعات النشطة المتاحة :" :
                         "Accessible business sectors :"
                        }
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {[
                          language === 'fr' ? "Banques, assurances, santé et industrie" :
                          language === 'ar' ? "البنوك، التأمين، الصحة والصناعة" :
                          "Banks, insurance, health and industry",
                          language === 'fr' ? "Sociétés d'études et de services" :
                          language === 'ar' ? "شركات الدراسات والخدمات" :
                          "Study and service companies",
                          language === 'fr' ? "Centres de recherches publics et privé" :
                          language === 'ar' ? "مراكز البحوث العامة والخاصة" :
                          "Public and private research centers",
                          language === 'fr' ? "Collectivités, administrations" :
                          language === 'ar' ? "الجماعات، الإدارات" :
                          "Communities, administrations"
                        ].map((sector, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-green-100">
                            <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                              <span>💼</span>
                            </div>
                            <span className="text-gray-700">{sector}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organisation modulaire - IDSD */}
              <Card className="shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">4</span>
                    </div>
                    {language === 'fr' ? 'Organisation modulaire de la filière' : 
                     language === 'ar' ? 'الهيكل المعياري للتخصص' : 
                     'Modular Program Organization'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {[
                      {
                        semester: language === 'fr' ? "Semestre 1" : language === 'ar' ? "الفصل الدراسي 1" : "Semester 1",
                        modules: [
                          language === 'fr' ? "Algorithmique et Programmation" :
                          language === 'ar' ? "الخوارزميات والبرمجة" :
                          "Algorithms and Programming",
                          language === 'fr' ? "Architecture des ordinateurs" :
                          language === 'ar' ? "هندسة الكمبيوتر" :
                          "Computer Architecture",
                          language === 'fr' ? "Systèmes d'exploitation et réseaux informatiques" :
                          language === 'ar' ? "أنظمة التشغيل والشبكات المعلوماتية" :
                          "Operating Systems and Computer Networks",
                          language === 'fr' ? "Analyse et Algèbre" :
                          language === 'ar' ? "التحليل والجبر" :
                          "Analysis and Algebra",
                          language === 'fr' ? "Probabilité et Statistiques appliquées" :
                          language === 'ar' ? "الاحتمالات والإحصاء التطبيقي" :
                          "Probability and Applied Statistics",
                          language === 'fr' ? "Langues Etrangères (Anglais/ Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية)" :
                          "Foreign Languages (English/ French)",
                          language === 'fr' ? "Méthodologie de travail universitaire" :
                          language === 'ar' ? "منهجية العمل الجامعي" :
                          "University Work Methodology"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 2" : language === 'ar' ? "الفصل الدراسي 2" : "Semester 2",
                        modules: [
                          language === 'fr' ? "Analyse et conception des systèmes d'information" :
                          language === 'ar' ? "تحليل وتصميم أنظمة المعلومات" :
                          "Analysis and design of information systems",
                          language === 'fr' ? "Introduction aux Base des données" :
                          language === 'ar' ? "مقدمة في قواعد البيانات" :
                          "Introduction to Databases",
                          language === 'fr' ? "Structures des données" :
                          language === 'ar' ? "هياكل البيانات" :
                          "Data Structures",
                          language === 'fr' ? "Programmation orienté objet" :
                          language === 'ar' ? "البرمجة الموجهة للكائنات" :
                          "Object-Oriented Programming",
                          language === 'fr' ? "Algèbre linéaire numérique pour l'analyse des données" :
                          language === 'ar' ? "الجبر الخطي العددي لتحليل البيانات" :
                          "Numerical linear algebra for data analysis",
                          language === 'fr' ? "Langues Etrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Culture digitale" :
                          language === 'ar' ? "الثقافة الرقمية" :
                          "Digital Culture"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 3" : language === 'ar' ? "الفصل الدراسي 3" : "Semester 3",
                        modules: [
                          language === 'fr' ? "Web Analytics et Visualisation de données" :
                          language === 'ar' ? "تحليل الويب وتصور البيانات" :
                          "Web Analytics and Data Visualization",
                          language === 'fr' ? "Développement web" :
                          language === 'ar' ? "تطوير الويب" :
                          "Web Development",
                          language === 'fr' ? "Bases de données avancées" :
                          language === 'ar' ? "قواعد البيانات المتقدمة" :
                          "Advanced Databases",
                          language === 'fr' ? "Machine Learning & Data mining" :
                          language === 'ar' ? "تعلم الآلة واستخراج البيانات" :
                          "Machine Learning & Data mining",
                          language === 'fr' ? "Supervision et sécurisation des système d'information" :
                          language === 'ar' ? "الإشراف وتأمين أنظمة المعلومات" :
                          "Supervision and security of information systems",
                          language === 'fr' ? "Langues Etrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Compétences culturelles et artistiques" :
                          language === 'ar' ? "المهارات الثقافية والفنية" :
                          "Cultural and artistic skills"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 4" : language === 'ar' ? "الفصل الدراسي 4" : "Semester 4",
                        modules: [
                          language === 'fr' ? "Introduction aux Big Data" :
                          language === 'ar' ? "مقدمة في البيانات الضخمة" :
                          "Introduction to Big Data",
                          language === 'fr' ? "Gestion de projets et Méthode Agile" :
                          language === 'ar' ? "إدارة المشاريع وطريقة Agile" :
                          "Project Management and Agile Method",
                          language === 'fr' ? "Droit des entreprises" :
                          language === 'ar' ? "قانون الشركات" :
                          "Corporate Law",
                          language === 'fr' ? "Langues Etrangères (Anglais, Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية، الفرنسية)" :
                          "Foreign Languages (English, French)",
                          language === 'fr' ? "Développement personnel" :
                          language === 'ar' ? "التطور الشخصي" :
                          "Personal Development",
                          language === 'fr' ? "Stage technique" :
                          language === 'ar' ? "التدريب التقني" :
                          "Technical Internship",
                          language === 'fr' ? "Projet de fin d'études (PFE)" :
                          language === 'ar' ? "مشروع نهاية الدراسات (PFE)" :
                          "End of Studies Project (PFE)"
                        ]
                      }
                    ].map((sem, semIndex) => (
                      <div key={semIndex} className="bg-gradient-to-r from-gray-50 to-brown-50 rounded-lg overflow-hidden">
                        <div className="bg-brown-600 text-white p-4">
                          <h3 className="text-xl font-bold">{sem.semester}</h3>
                        </div>
                        <div className="p-6">
                          <div className="grid md:grid-cols-2 gap-3">
                            {sem.modules.map((module, modIndex) => (
                              <div key={modIndex} className="flex items-start gap-3 p-3 bg-white rounded border border-brown-200">
                                <div className="w-6 h-6 bg-brown-100 text-brown-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                  {modIndex + 1}
                                </div>
                                <span className="text-gray-700 text-sm">{module}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : majorId === 'gee' ? (
            <>
              {/* Objectifs de la formation - GEE */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">1</span>
                    </div>
                    {language === 'fr' ? 'Objectifs de la formation' : 
                     language === 'ar' ? 'أهداف التكوين' : 
                     'Training Objectives'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "L'objectif de cette formation pluridisciplinaire et technologique est de former des techniciens supérieurs de terrain, autonomes ou animateurs d'équipes privilégiant l'aspect méthodologique. Cette formation permet aux étudiants d'appréhender les techniques spécifiques à l'eau et à l'environnement, d'acquérir les bases et les principes de raisonnement scientifique et développe leurs capacités d'initiative, d'adaptabilité, de responsabilité et de communication avec leur entourage professionnel. Ils auront des compétences qui s'étendent à l'ensemble des métiers de l'eau et de l'environnement." :
                        language === 'ar' ?
                        "يهدف هذا التكوين متعدد التخصصات والتكنولوجي إلى تكوين فنيين متفوقين ميدانيين، مستقلين أو منشطين للفرق مع إعطاء الأولوية للجانب المنهجي. يتيح هذا التكوين للطلاب فهم التقنيات الخاصة بالمياه والبيئة، واكتساب الأسس ومبادئ التفكير العلمي، وتطوير قدراتهم على المبادرة والتكيف والمسؤولية والتواصل مع محيطهم المهني. سيكون لديهم مهارات تمتد إلى جميع مهن المياه والبيئة." :
                        "The objective of this multidisciplinary and technological training is to train field senior technicians, autonomous or team leaders favoring the methodological aspect. This training allows students to understand specific techniques for water and environment, acquire the basics and principles of scientific reasoning and develop their initiative, adaptability, responsibility and communication skills with their professional environment. They will have skills that extend to all water and environment professions."
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Compétences à acquérir - GEE */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    {language === 'fr' ? 'Compétences à acquérir' : 
                     language === 'ar' ? 'المهارات المكتسبة' : 
                     'Skills to Acquire'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "On peut mettre en évidence les compétences à acquérir sur deux volets : le volet technique et le volet transversal aux filières de l'école" :
                        language === 'ar' ?
                        "يمكن التمييز بين المهارات المكتسبة على جانبين: الجانب التقني والجانب العابر لتخصصات المدرسة" :
                        "We can highlight the skills to acquire on two aspects: the technical aspect and the transversal aspect to the school's programs"
                      }
                    </p>
                    
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold text-green-800 mb-4">
                          {language === 'fr' ? "Le volet technique :" :
                           language === 'ar' ? "الجانب التقني :" :
                           "The technical aspect :"
                          }
                        </h4>
                        <div className="space-y-4">
                          {[
                            language === 'fr' ? "Élaboration des plans d'assainissement urbain" :
                            language === 'ar' ? "إعداد خطط الصرف الصحي الحضري" :
                            "Development of urban sanitation plans",
                            language === 'fr' ? "Plan d'alimentation en eau potable" :
                            language === 'ar' ? "خطة تزويد مياه الشرب" :
                            "Drinking water supply plan",
                            language === 'fr' ? "Dimensionnement des stations d'épuration" :
                            language === 'ar' ? "تحجيم محطات معالجة مياه الصرف الصحي" :
                            "Sizing of wastewater treatment plants",
                            language === 'fr' ? "Collecte, traitement et valorisation des déchets" :
                            language === 'ar' ? "جمع ومعالجة واستعادة قيمة النفايات" :
                            "Collection, treatment and valorization of waste",
                            language === 'fr' ? "Maîtrise les méthodes de gestion des déchets" :
                            language === 'ar' ? "إتقان طرق إدارة النفايات" :
                            "Mastery of waste management methods",
                            language === 'fr' ? "Contrôle de la qualité des eaux" :
                            language === 'ar' ? "التحكم في جودة المياه" :
                            "Water quality control",
                            language === 'fr' ? "Méthodes de traitement des eaux potables" :
                            language === 'ar' ? "طرق معالجة مياه الشرب" :
                            "Drinking water treatment methods",
                            language === 'fr' ? "Maîtrise plusieurs outils comme DGC, AUTOAD, ARCGIS" :
                            language === 'ar' ? "إتقان عدة أدوات مثل DGC, AUTOAD, ARCGIS" :
                            "Mastery of several tools like DGC, AUTOAD, ARCGIS"
                          ].map((skill, index) => (
                            <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                              <div className="flex items-start gap-3">
                                <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                  {index + 1}
                                </div>
                                <span className="text-gray-700">{skill}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-blue-800 mb-4">
                          {language === 'fr' ? "Le volet transversal :" :
                           language === 'ar' ? "الجانب العابر :" :
                           "The transversal aspect :"
                          }
                        </h4>
                        <p className="text-gray-700 mb-4">
                          {language === 'fr' ? 
                            "Le diplômé est amené à évoluer dans un environnement ouvert où la communication est essentielle à son activité professionnelle, Il est :" :
                            language === 'ar' ?
                            "الحاصل على الشهادة مدعو للتطور في بيئة مفتوحة حيث التواصل ضروري لنشاطه المهني، هو :" :
                            "The graduate is led to evolve in an open environment where communication is essential to his professional activity, He is :"
                          }
                        </p>
                        <div className="space-y-4">
                          {[
                            language === 'fr' ? "Capable de rédiger et d'interpréter des documents professionnels" :
                            language === 'ar' ? "قادر على كتابة وتفسير الوثائق المهنية" :
                            "Able to write and interpret professional documents",
                            language === 'fr' ? "De communiquer avec son environnement en français" :
                            language === 'ar' ? "التواصل مع محيطه باللغة الفرنسية" :
                            "To communicate with his environment in French",
                            language === 'fr' ? "De communiquer avec son environnement en anglais" :
                            language === 'ar' ? "التواصل مع محيطه باللغة الإنجليزية" :
                            "To communicate with his environment in English",
                            language === 'fr' ? "De maîtriser les compétences liées à la gestion de projet" :
                            language === 'ar' ? "إتقان المهارات المتعلقة بإدارة المشاريع" :
                            "To master project management skills",
                            language === 'fr' ? "Développement personnel" :
                            language === 'ar' ? "التطور الشخصي" :
                            "Personal development"
                          ].map((skill, index) => (
                            <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                              <div className="flex items-start gap-3">
                                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                  {index + 1}
                                </div>
                                <span className="text-gray-700">{skill}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Débouchés de la formation - GEE */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    {language === 'fr' ? 'Débouchés de la formation' : 
                     language === 'ar' ? 'فرص العمل' : 
                     'Career Opportunities'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "Le diplômé en DUT \"Génie de l'Eau et de l'environnement\" sera amené à suivre une formation technique, scientifique et humaine qui lui permet d'analyser, prévenir et traiter les problèmes techniques rencontrés dans les trois domaines principaux :" :
                        language === 'ar' ?
                        "الحاصل على DUT \"هندسة المياه والبيئة\" سيتبع تكويناً تقنياً وعلمياً وإنسانياً يسمح له بتحليل ومنع ومعالجة المشاكل التقنية الموجودة في المجالات الرئيسية الثلاثة :" :
                        "The graduate with DUT \"Water and Environmental Engineering\" will follow a technical, scientific and human training that allows him to analyze, prevent and treat technical problems encountered in the three main areas:"
                      }
                    </p>
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "L'alimentation en eau potable et l'assainissement en milieu urbain" :
                        language === 'ar' ? "تزويد مياه الشرب والصرف الصحي في البيئة الحضرية" :
                        "Drinking water supply and sanitation in urban areas",
                        language === 'fr' ? "La physico-chimie et la biologie des milieux ; pollution de l'air, des eaux et des sols, gestion des déchets" :
                        language === 'ar' ? "الكيمياء الفيزيائية وبيولوجيا الوسطاء؛ تلوث الهواء والمياه والتربة، إدارة النفايات" :
                        "Physico-chemistry and biology of environments; air, water and soil pollution, waste management",
                        language === 'fr' ? "L'analyse des systèmes vivants et leurs interactions avec les milieux naturels ou MODIFIES ; écosystèmes urbains, industriels …" :
                        language === 'ar' ? "تحليل الأنظمة الحية وتفاعلاتها مع الوسطاء الطبيعيين أو المعدلين؛ النظم البيئية الحضرية، الصناعية..." :
                        "Analysis of living systems and their interactions with natural or MODIFIED environments; urban, industrial ecosystems..."
                      ].map((domain, index) => (
                        <div key={index} className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border border-orange-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{domain}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-4">
                        {language === 'fr' ? "Les débouchés de la formation sont variés et concernent-les :" :
                         language === 'ar' ? "فرص العمل متنوعة وتشمل :" :
                         "The career opportunities are varied and concern :"
                        }
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {[
                          language === 'fr' ? "Bureaux d'Etudes Techniques (BET)" :
                          language === 'ar' ? "مكاتب الدراسات التقنية (BET)" :
                          "Technical Study Offices (BET)",
                          language === 'fr' ? "Entreprises opérant dans les travaux d'assainissement" :
                          language === 'ar' ? "شركات تعمل في أعمال الصرف الصحي" :
                          "Companies operating in sanitation works",
                          language === 'fr' ? "Organismes publics et semi-publics s'intéressant à la gestion de l'eau et de l'environnement" :
                          language === 'ar' ? "منظمات عامة وشبه عامة تهتم بإدارة المياه والبيئة" :
                          "Public and semi-public organizations interested in water and environment management",
                          language === 'fr' ? "Laboratoires d'essais ou d'analyses privés ou publics" :
                          language === 'ar' ? "مختبرات اختبارات أو تحاليل خاصة أو عامة" :
                          "Private or public testing or analysis laboratories",
                          language === 'fr' ? "Industries consommatrices d'eau" :
                          language === 'ar' ? "الصناعات المستهلكة للمياه" :
                          "Water-consuming industries",
                          language === 'fr' ? "Offices, Régies,…" :
                          language === 'ar' ? "مكاتب، هيئات،..." :
                          "Offices, Agencies,...",
                          language === 'fr' ? "Administrations, Collectivités locales,…" :
                          language === 'ar' ? "إدارات، جماعات محلية،..." :
                          "Administrations, Local communities,..."
                        ].map((opportunity, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-green-100">
                            <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                              <span>🏢</span>
                            </div>
                            <span className="text-gray-700">{opportunity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-4">
                        {language === 'fr' ? "Sociétés d'exploitation en tant que :" :
                         language === 'ar' ? "شركات التشغيل كـ :" :
                         "Operating companies as :"
                        }
                      </h4>
                      <div className="space-y-3">
                        {[
                          language === 'fr' ? "Techniciens dans un organisme de contrôle et de prévention des pollutions" :
                          language === 'ar' ? "فنيون في هيئة مراقبة ومنع التلوث" :
                          "Technicians in a pollution control and prevention organization",
                          language === 'fr' ? "Techniciens chargés du suivi des unités de potabilisation, des stations d'épuration, des installations de traitements des résidus urbains et industriels" :
                          language === 'ar' ? "فنيون مكلفون بمتابعة وحدات تحلية المياه، محطات معالجة مياه الصرف الصحي، منشآت معالجة المخلفات الحضرية والصناعية" :
                          "Technicians responsible for monitoring drinking water units, wastewater treatment plants, urban and industrial residue treatment facilities"
                        ].map((position, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-blue-100">
                            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                              <span>👷</span>
                            </div>
                            <span className="text-gray-700">{position}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organisation modulaire - GEE */}
              <Card className="shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">4</span>
                    </div>
                    {language === 'fr' ? 'Organisation modulaire de la filière' : 
                     language === 'ar' ? 'الهيكل المعياري للتخصص' : 
                     'Modular Program Organization'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {[
                      {
                        semester: language === 'fr' ? "Semestre 1" : language === 'ar' ? "الفصل الدراسي 1" : "Semester 1",
                        modules: [
                          language === 'fr' ? "Hydraulique" :
                          language === 'ar' ? "الهيدروليكا" :
                          "Hydraulics",
                          language === 'fr' ? "Mathématique I: Probabilités et statistiques" :
                          language === 'ar' ? "الرياضيات I: الاحتمالات والإحصاء" :
                          "Mathematics I: Probability and statistics",
                          language === 'fr' ? "Algorithme et programmation C" :
                          language === 'ar' ? "الخوارزميات والبرمجة C" :
                          "Algorithm and C programming",
                          language === 'fr' ? "Chimie des solutions" :
                          language === 'ar' ? "كيمياء المحاليل" :
                          "Solution chemistry",
                          language === 'fr' ? "Chimie physique" :
                          language === 'ar' ? "الكيمياء الفيزيائية" :
                          "Physical chemistry",
                          language === 'fr' ? "Langues Etrangères (Anglais/ Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية)" :
                          "Foreign Languages (English/ French)",
                          language === 'fr' ? "METHODOLOGIE DE TRAVAIL UNIVERSITAIRE" :
                          language === 'ar' ? "منهجية العمل الجامعي" :
                          "UNIVERSITY WORK METHODOLOGY"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 2" : language === 'ar' ? "الفصل الدراسي 2" : "Semester 2",
                        modules: [
                          language === 'fr' ? "Thermochimie" :
                          language === 'ar' ? "الكيمياء الحرارية" :
                          "Thermochemistry",
                          language === 'fr' ? "Chimie de l'eau" :
                          language === 'ar' ? "كيمياء المياه" :
                          "Water chemistry",
                          language === 'fr' ? "Déchées solide" :
                          language === 'ar' ? "النفايات الصلبة" :
                          "Solid waste",
                          language === 'fr' ? "Mathématique II: Algèbre et Analyse" :
                          language === 'ar' ? "الرياضيات II: الجبر والتحليل" :
                          "Mathematics II: Algebra and Analysis",
                          language === 'fr' ? "Architecture, aménagement des espaces vertes et Topographe" :
                          language === 'ar' ? "الهندسة المعمارية، تنسيق المساحات الخضراء والمساحة" :
                          "Architecture, green space planning and Topography",
                          language === 'fr' ? "Langues Etrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Culture digitale" :
                          language === 'ar' ? "الثقافة الرقمية" :
                          "Digital Culture"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 3" : language === 'ar' ? "الفصل الدراسي 3" : "Semester 3",
                        modules: [
                          language === 'fr' ? "Télédétection et SIG" :
                          language === 'ar' ? "الاستشعار عن بعد ونظم المعلومات الجغرافية" :
                          "Remote sensing and GIS",
                          language === 'fr' ? "Dessalement de l'eau et procédés de traitement et épuration des eaux" :
                          language === 'ar' ? "تحلية المياه وعمليات معالجة وتنقية المياه" :
                          "Water desalination and water treatment and purification processes",
                          language === 'fr' ? "Pollutions, nuisances et impacts" :
                          language === 'ar' ? "التلوث، الإزعاج والتأثيرات" :
                          "Pollution, nuisances and impacts",
                          language === 'fr' ? "Microbiologie de l'eau" :
                          language === 'ar' ? "ميكروبيولوجيا المياه" :
                          "Water microbiology",
                          language === 'fr' ? "Voiries et réseaux divers (VRD)" :
                          language === 'ar' ? "الطرق والشبكات المتنوعة (VRD)" :
                          "Roads and various networks (VRD)",
                          language === 'fr' ? "Langues Etrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Culture and art skills" :
                          language === 'ar' ? "الثقافة والمهارات الفنية" :
                          "Culture and art skills"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 4" : language === 'ar' ? "الفصل الدراسي 4" : "Semester 4",
                        modules: [
                          language === 'fr' ? "Gestion du projet & Marché publiques" :
                          language === 'ar' ? "إدارة المشاريع والأسواق العامة" :
                          "Project management & Public markets",
                          language === 'fr' ? "Droit du travail (en arabe)" :
                          language === 'ar' ? "قانون العمل (بالعربية)" :
                          "Labor law (in Arabic)",
                          language === 'fr' ? "Développement durable, Etude d'impact et Hygiène et sécurité" :
                          language === 'ar' ? "التنمية المستدامة، دراسة التأثير والنظافة والسلامة" :
                          "Sustainable development, impact study and Hygiene and safety",
                          language === 'fr' ? "Langues Etrangères (Anglais , Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية، الفرنسية)" :
                          "Foreign Languages (English, French)",
                          language === 'fr' ? "Développement personnel" :
                          language === 'ar' ? "التطور الشخصي" :
                          "Personal Development",
                          language === 'fr' ? "Stage technique" :
                          language === 'ar' ? "التدريب التقني" :
                          "Technical Internship",
                          language === 'fr' ? "Projet de fin d'études (PFE)" :
                          language === 'ar' ? "مشروع نهاية الدراسات (PFE)" :
                          "End of Studies Project (PFE)"
                        ]
                      }
                    ].map((sem, semIndex) => (
                      <div key={semIndex} className="bg-gradient-to-r from-gray-50 to-brown-50 rounded-lg overflow-hidden">
                        <div className="bg-brown-600 text-white p-4">
                          <h3 className="text-xl font-bold">{sem.semester}</h3>
                        </div>
                        <div className="p-6">
                          <div className="grid md:grid-cols-2 gap-3">
                            {sem.modules.map((module, modIndex) => (
                              <div key={modIndex} className="flex items-start gap-3 p-3 bg-white rounded border border-brown-200">
                                <div className="w-6 h-6 bg-brown-100 text-brown-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                  {modIndex + 1}
                                </div>
                                <span className="text-gray-700 text-sm">{module}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : majorId === 'gitam' ? (
            <>
              {/* Objectifs de la formation - GI40 */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">1</span>
                    </div>
                    {language === 'fr' ? 'Objectifs de la formation' : 
                     language === 'ar' ? 'أهداف التكوين' : 
                     'Training Objectives'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "La filière \"Génie Industriel 4.0 et Maintenance Innovante\" vise à former des techniciens supérieurs généralistes en deux ans, capables d'intégrer et d'exploiter les technologies digitales et les nouvelles technologies dans le domaine de l'industrie et de la maintenance. Ces professionnels seront en mesure de gérer, d'organiser et d'optimiser les opérations de maintenance des installations, tout en augmentant la disponibilité et l'efficacité des outils de production et de service grâce à l'utilisation de solutions numériques avancées et de l'Internet des objets (IoT)." :
                        language === 'ar' ?
                        "يهدف تخصص \"الهندسة الصناعية 4.0 والصيانة المبتكرة\" إلى تكوين فنيين متفوقين عامين في سنتين، قادرين على دمج واستغلال التقنيات الرقمية والتقنيات الجديدة في مجال الصناعة والصيانة. سيكون هؤلاء المهنيون قادرين على إدارة وتنظيم وتحسين عمليات صيانة المنشآت، مع زيادة التوفر وكفاءة أدوات الإنتاج والخدمة بفضل استخدام الحلول الرقمية المتقدمة وإنترنت الأشياء (IoT)." :
                        "The \"Industrial Engineering 4.0 and Innovative Maintenance\" program aims to train generalist senior technicians in two years, capable of integrating and exploiting digital technologies and new technologies in the field of industry and maintenance. These professionals will be able to manage, organize and optimize maintenance operations of facilities, while increasing the availability and efficiency of production and service tools through the use of advanced digital solutions and the Internet of Things (IoT)."
                      }
                    </p>
                    <p>
                      {language === 'fr' ? 
                        "Les qualités fondamentales du métier restent l'aptitude à communiquer, l'autonomie et le sens des responsabilités. Cependant, la formation en Génie Industriel 4.0 et Maintenance Innovante intègre également des compétences en digitalisation et en nouvelles technologies, indispensables pour répondre aux exigences de l'industrie du futur." :
                        language === 'ar' ?
                        "تبقى الصفات الأساسية للمهنة هي القدرة على التواصل والاستقلالية وحس المسؤولية. ومع ذلك، يدمج تكوين الهندسة الصناعية 4.0 والصيانة المبتكرة أيضاً مهارات في الرقمنة والتقنيات الجديدة، الضرورية للاستجابة لمتطلبات صناعة المستقبل." :
                        "The fundamental qualities of the profession remain the ability to communicate, autonomy and sense of responsibility. However, the Industrial Engineering 4.0 and Innovative Maintenance training also integrates skills in digitalization and new technologies, essential to meet the requirements of the industry of the future."
                      }
                    </p>
                    <p>
                      {language === 'fr' ? 
                        "Les formations humaine, scientifique et technologique dispensées dans cette filière visent à doter les étudiants de compétences fondamentales tout en développant leur capacité à innover dans un contexte industriel connecté et automatisé. La filière met l'accent sur l'acquisition de compétences en matière de :" :
                        language === 'ar' ?
                        "تهدف التكوينات الإنسانية والعلمية والتكنولوجية المقدمة في هذا التخصص إلى تزويد الطلاب بالمهارات الأساسية مع تطوير قدرتهم على الابتكار في سياق صناعي متصل ومؤتمت. يركز التخصص على اكتساب المهارات في مجال :" :
                        "The human, scientific and technological training provided in this program aims to equip students with fundamental skills while developing their ability to innovate in a connected and automated industrial context. The program focuses on acquiring skills in:"
                      }
                    </p>
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Digitalisation des processus industriels : Compréhension et application des technologies numériques pour améliorer la production et la maintenance." :
                        language === 'ar' ? "رقمنة العمليات الصناعية: فهم وتطبيق التقنيات الرقمية لتحسين الإنتاج والصيانة." :
                        "Digitalization of industrial processes: Understanding and application of digital technologies to improve production and maintenance.",
                        language === 'fr' ? "Internet des objets (IoT) et systèmes cyber-physiques : Utilisation de capteurs intelligents et de réseaux pour surveiller et optimiser les installations en temps réel." :
                        language === 'ar' ? "إنترنت الأشياء (IoT) والأنظمة السيبرانية-الفيزيائية: استخدام المستشعرات الذكية والشبكات لمراقبة وتحسين المنشآت في الوقت الفعلي." :
                        "Internet of Things (IoT) and cyber-physical systems: Use of smart sensors and networks to monitor and optimize facilities in real time.",
                        language === 'fr' ? "Maintenance prédictive et intelligente : Utilisation de l'analyse de données et de l'intelligence artificielle pour anticiper les pannes et optimiser les opérations de maintenance." :
                        language === 'ar' ? "الصيانة التنبؤية والذكية: استخدام تحليل البيانات والذكاء الاصطناعي للتنبؤ بالأعطال وتحسين عمليات الصيانة." :
                        "Predictive and intelligent maintenance: Use of data analysis and artificial intelligence to anticipate failures and optimize maintenance operations.",
                        language === 'fr' ? "Automatisation avancée : Maîtrise des systèmes robotisés et des logiciels de gestion de production intégrée." :
                        language === 'ar' ? "الأتمتة المتقدمة: إتقان الأنظمة الروبوتية وبرامج إدارة الإنتاج المتكاملة." :
                        "Advanced automation: Mastery of robotic systems and integrated production management software."
                      ].map((focus, index) => (
                        <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{focus}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <p>
                      {language === 'fr' ? 
                        "Cette formation, structurée en 28 modules, est dispensée sous forme de cours magistraux (théorie), travaux dirigés (exercices pratiques) et de nombreux travaux pratiques en laboratoire, permettant aux étudiants de consolider leurs connaissances par des expériences concrètes et innovantes. En outre, cette formation met un accent particulier sur le développement des soft skills tout au long du parcours, incluant des modules spécifiques pour améliorer les compétences en communication, en gestion de projet et en travail collaboratif." :
                        language === 'ar' ?
                        "هذا التكوين، المنظم في 28 وحدة، يقدم على شكل محاضرات (نظرية)، وأعمال موجهة (تمارين عملية)، والعديد من الأعمال العملية في المختبر، مما يسمح للطلاب بتوطيد معرفتهم من خلال تجارب ملموسة ومبتكرة. بالإضافة إلى ذلك، يركز هذا التكوين بشكل خاص على تطوير المهارات الناعمة على مدار المسار، بما في ذلك وحدات محددة لتحسين المهارات في التواصل، وإدارة المشاريع، والعمل الجماعي." :
                        "This training, structured in 28 modules, is delivered in the form of lectures (theory), tutorials (practical exercises) and numerous laboratory practical works, allowing students to consolidate their knowledge through concrete and innovative experiences. In addition, this training places particular emphasis on the development of soft skills throughout the course, including specific modules to improve communication, project management and teamwork skills."
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Compétences à acquérir - GI40 */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    {language === 'fr' ? 'Compétences à acquérir' : 
                     language === 'ar' ? 'المهارات المكتسبة' : 
                     'Skills to Acquire'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8 text-gray-700 leading-relaxed">
                    {/* Compétences générales */}
                    <div>
                      <h4 className="font-semibold text-green-800 mb-4">
                        {language === 'fr' ? "Compétences générales" :
                         language === 'ar' ? "المهارات العامة" :
                         "General Skills"
                        }
                      </h4>
                      <div className="space-y-4">
                        {[
                          language === 'fr' ? "Avoir une maitrise du français permettant de communiquer à l'écrit et à l'oral de façon adaptée, de comprendre un énoncé, de l'analyser et de rédiger une solution." :
                          language === 'ar' ? "إتقان اللغة الفرنسية مما يسمح بالتواصل كتابياً وشفهياً بشكل مناسب، وفهم عبارة، وتحليلها وكتابة حل." :
                          "Have a mastery of French allowing written and oral communication in an appropriate manner, to understand a statement, analyze it and write a solution.",
                          language === 'fr' ? "Avoir une connaissance suffisante de l'anglais permettant de progresser pendant la formation : échanger à l'oral, lire et comprendre un texte, répondre aux questions écrites et orales." :
                          language === 'ar' ? "معرفة كافية باللغة الإنجليزية تسمح بالتقدم خلال التكوين: التبادل شفهياً، قراءة وفهم نص، الإجابة على الأسئلة الكتابية والشفهية." :
                          "Have sufficient knowledge of English allowing progress during training: oral exchange, reading and understanding a text, answering written and oral questions.",
                          language === 'fr' ? "Savoir mobiliser ses connaissances et développer un sens critique." :
                          language === 'ar' ? "معرفة كيفية حشد المعرفة وتطوير النقد." :
                          "Know how to mobilize knowledge and develop critical thinking.",
                          language === 'fr' ? "Être capable d'évoluer dans un environnement numérique et détenir des connaissances de base en bureautique." :
                          language === 'ar' ? "القدرة على التطور في بيئة رقمية والحصول على معرفة أساسية في المكتبية." :
                          "Be able to evolve in a digital environment and have basic knowledge in office automation."
                        ].map((skill, index) => (
                          <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {index + 1}
                              </div>
                              <span className="text-gray-700">{skill}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Compétences Techniques */}
                    <div>
                      <h4 className="font-semibold text-blue-800 mb-4">
                        {language === 'fr' ? "Compétences Techniques" :
                         language === 'ar' ? "المهارات التقنية" :
                         "Technical Skills"
                        }
                      </h4>
                      <div className="space-y-6">
                        <div>
                          <h5 className="font-medium text-blue-700 mb-3">
                            {language === 'fr' ? "Digitalisation des Processus Industriels" :
                             language === 'ar' ? "رقمنة العمليات الصناعية" :
                             "Digitalization of Industrial Processes"
                            }
                          </h5>
                          <div className="space-y-3">
                            {[
                              language === 'fr' ? "Compréhension des technologies numériques appliquées à l'industrie." :
                              language === 'ar' ? "فهم التقنيات الرقمية المطبقة في الصناعة." :
                              "Understanding of digital technologies applied to industry.",
                              language === 'fr' ? "Mise en œuvre de solutions de digitalisation pour optimiser les processus de production." :
                              language === 'ar' ? "تنفيذ حلول الرقمنة لتحسين عمليات الإنتاج." :
                              "Implementation of digitalization solutions to optimize production processes."
                            ].map((skill, index) => (
                              <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-lg border border-blue-200">
                                <div className="flex items-start gap-3">
                                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                    {index + 1}
                                  </div>
                                  <span className="text-gray-700 text-sm">{skill}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-blue-700 mb-3">
                            {language === 'fr' ? "Internet des Objets (IoT) et Systèmes Cyber-Physiques" :
                             language === 'ar' ? "إنترنت الأشياء (IoT) والأنظمة السيبرانية-الفيزيائية" :
                             "Internet of Things (IoT) and Cyber-Physical Systems"
                            }
                          </h5>
                          <div className="space-y-3">
                            {[
                              language === 'fr' ? "Installation et maintenance des capteurs intelligents et des systèmes IoT." :
                              language === 'ar' ? "تركيب وصيانة المستشعرات الذكية وأنظمة IoT." :
                              "Installation and maintenance of smart sensors and IoT systems.",
                              language === 'fr' ? "Gestion des données collectées par les systèmes cyber-physiques pour le contrôle et l'optimisation en temps réel." :
                              language === 'ar' ? "إدارة البيانات التي تم جمعها بواسطة الأنظمة السيبرانية-الفيزيائية للتحكم والتحسين في الوقت الفعلي." :
                              "Management of data collected by cyber-physical systems for real-time control and optimization."
                            ].map((skill, index) => (
                              <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-lg border border-blue-200">
                                <div className="flex items-start gap-3">
                                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                    {index + 1}
                                  </div>
                                  <span className="text-gray-700 text-sm">{skill}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-blue-700 mb-3">
                            {language === 'fr' ? "Maintenance Prédictive et Intelligente" :
                             language === 'ar' ? "الصيانة التنبؤية والذكية" :
                             "Predictive and Intelligent Maintenance"
                            }
                          </h5>
                          <div className="space-y-3">
                            {[
                              language === 'fr' ? "Utilisation des outils d'analyse de données pour prévoir les pannes." :
                              language === 'ar' ? "استخدام أدوات تحليل البيانات للتنبؤ بالأعطال." :
                              "Use of data analysis tools to predict failures.",
                              language === 'fr' ? "Application de l'intelligence artificielle pour améliorer les stratégies de maintenance." :
                              language === 'ar' ? "تطبيق الذكاء الاصطناعي لتحسين استراتيجيات الصيانة." :
                              "Application of artificial intelligence to improve maintenance strategies."
                            ].map((skill, index) => (
                              <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-lg border border-blue-200">
                                <div className="flex items-start gap-3">
                                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                    {index + 1}
                                  </div>
                                  <span className="text-gray-700 text-sm">{skill}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-blue-700 mb-3">
                            {language === 'fr' ? "Automatisation Avancée" :
                             language === 'ar' ? "الأتمتة المتقدمة" :
                             "Advanced Automation"
                            }
                          </h5>
                          <div className="space-y-3">
                            {[
                              language === 'fr' ? "Programmation et gestion des systèmes automatisés et des robots industriels." :
                              language === 'ar' ? "برمجة وإدارة الأنظمة المؤتمتة والروبوتات الصناعية." :
                              "Programming and management of automated systems and industrial robots.",
                              language === 'fr' ? "Conception et optimisation des lignes de production automatisées." :
                              language === 'ar' ? "تصميم وتحسين خطوط الإنتاج المؤتمتة." :
                              "Design and optimization of automated production lines."
                            ].map((skill, index) => (
                              <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-lg border border-blue-200">
                                <div className="flex items-start gap-3">
                                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                    {index + 1}
                                  </div>
                                  <span className="text-gray-700 text-sm">{skill}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Compétences Transversales */}
                    <div>
                      <h4 className="font-semibold text-purple-800 mb-4">
                        {language === 'fr' ? "Compétences Transversales" :
                         language === 'ar' ? "المهارات العابرة" :
                         "Transversal Skills"
                        }
                      </h4>
                      <div className="space-y-4">
                        {[
                          language === 'fr' ? "Communication et Travail en Équipe : Aptitude à communiquer efficacement avec les différents acteurs de l'entreprise." :
                          language === 'ar' ? "التواصل والعمل الجماعي: القدرة على التواصل بفعالية مع مختلف الجهات الفاعلة في الشركة." :
                          "Communication and Teamwork: Ability to communicate effectively with different stakeholders in the company.",
                          language === 'fr' ? "Autonomie et Responsabilité : Capacité à travailler de manière autonome et à prendre des décisions informées." :
                          language === 'ar' ? "الاستقلالية والمسؤولية: القدرة على العمل بشكل مستقل واتخاذ قرارات مستنيرة." :
                          "Autonomy and Responsibility: Ability to work independently and make informed decisions.",
                          language === 'fr' ? "Adaptabilité et Apprentissage Continu : Capacité à s'adapter rapidement aux nouvelles technologies et aux évolutions du secteur industriel." :
                          language === 'ar' ? "التكيف والتعلم المستمر: القدرة على التكيف بسرعة مع التقنيات الجديدة والتطورات في القطاع الصناعي." :
                          "Adaptability and Continuous Learning: Ability to quickly adapt to new technologies and developments in the industrial sector."
                        ].map((skill, index) => (
                          <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {index + 1}
                              </div>
                              <span className="text-gray-700">{skill}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Débouchés de la formation - GI40 */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    {language === 'fr' ? 'Débouchés de la formation' : 
                     language === 'ar' ? 'فرص العمل' : 
                     'Career Opportunities'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "La formation en Génie Industriel 4.0 et Maintenance Innovante prépare les étudiants à une variété de métiers dans différents secteurs industriels, grâce à une solide formation en technologies numériques et en gestion de la maintenance. Voici les principaux débouchés :" :
                        language === 'ar' ?
                        "يعد تكوين الهندسة الصناعية 4.0 والصيانة المبتكرة الطلاب لمجموعة متنوعة من المهن في قطاعات صناعية مختلفة، بفضل تكوين صلب في التقنيات الرقمية وإدارة الصيانة. إليك فرص العمل الرئيسية :" :
                        "The training in Industrial Engineering 4.0 and Innovative Maintenance prepares students for a variety of jobs in different industrial sectors, thanks to solid training in digital technologies and maintenance management. Here are the main career opportunities :"
                      }
                    </p>
                    
                    <div className="space-y-6">
                      {[
                        {
                          title: language === 'fr' ? "Technicien de Maintenance 4.0" :
                                 language === 'ar' ? "فني صيانة 4.0" :
                                 "4.0 Maintenance Technician",
                          description: language === 'fr' ? "Responsable de l'entretien, de la réparation et de l'optimisation des équipements industriels en utilisant des technologies avancées comme l'IoT et l'intelligence artificielle." :
                                       language === 'ar' ? "مسؤول عن صيانة وإصلاح وتحسين المعدات الصناعية باستخدام تقنيات متقدمة مثل IoT والذكاء الاصطناعي." :
                                       "Responsible for maintenance, repair and optimization of industrial equipment using advanced technologies like IoT and artificial intelligence.",
                          sectors: language === 'fr' ? "Industrie manufacturière, agroalimentaire, pharmaceutique, énergie, etc." :
                                    language === 'ar' ? "الصناعة التحويلية، الزراعية الغذائية، الصيدلانية، الطاقة، إلخ." :
                                    "Manufacturing industry, agri-food, pharmaceutical, energy, etc."
                        },
                        {
                          title: language === 'fr' ? "Technicien en Automatisation et Robotique" :
                                 language === 'ar' ? "فني أتمتة وروبوتات" :
                                 "Automation and Robotics Technician",
                          description: language === 'fr' ? "Spécialiste des systèmes automatisés et robotisés, chargé de leur installation, programmation, et maintenance." :
                                       language === 'ar' ? "متخصص في الأنظمة المؤتمتة والروبوتية، مسؤول عن تركيبها وبرمجتها وصيانتها." :
                                       "Specialist in automated and robotic systems, responsible for their installation, programming and maintenance.",
                          sectors: language === 'fr' ? "Automobile, aéronautique, électronique, logistique, etc." :
                                    language === 'ar' ? "السيارات، الطيران، الإلكترونيات، الخدمات اللوجستية، إلخ." :
                                    "Automobile, aeronautics, electronics, logistics, etc."
                        },
                        {
                          title: language === 'fr' ? "Coordinateur de Maintenance Prédictive" :
                                 language === 'ar' ? "منسق صيانة تنبؤية" :
                                 "Predictive Maintenance Coordinator",
                          description: language === 'fr' ? "Expert en maintenance prédictive utilisant l'analyse de données pour anticiper et prévenir les pannes des équipements." :
                                       language === 'ar' ? "خبير في الصيانة التنبؤية يستخدم تحليل البيانات للتنبؤ ومنع أعطال المعدات." :
                                       "Expert in predictive maintenance using data analysis to anticipate and prevent equipment failures.",
                          sectors: language === 'fr' ? "Tous secteurs industriels utilisant des systèmes de production complexes." :
                                    language === 'ar' ? "جميع القطاعات الصناعية التي تستخدم أنظمة إنتاج معقدة." :
                                    "All industrial sectors using complex production systems."
                        },
                        {
                          title: language === 'fr' ? "Technicien de Production" :
                                 language === 'ar' ? "فني إنتاج" :
                                 "Production Technician",
                          description: language === 'fr' ? "Responsable de l'optimisation des processus de production, intégrant les technologies de l'industrie 4.0 pour améliorer la productivité et réduire les coûts." :
                                       language === 'ar' ? "مسؤول عن تحسين عمليات الإنتاج، دمج تقنيات الصناعة 4.0 لتحسين الإنتاجية وتقليل التكاليف." :
                                       "Responsible for optimizing production processes, integrating industry 4.0 technologies to improve productivity and reduce costs.",
                          sectors: language === 'fr' ? "Industrie manufacturière, chimie, construction, etc." :
                                    language === 'ar' ? "الصناعة التحويلية، الكيمياء، البناء، إلخ." :
                                    "Manufacturing industry, chemistry, construction, etc."
                        },
                        {
                          title: language === 'fr' ? "Consultant en Digitalisation Industrielle" :
                                 language === 'ar' ? "مستشار في الرقمنة الصناعية" :
                                 "Industrial Digitalization Consultant",
                          description: language === 'fr' ? "Conseiller auprès des entreprises pour la mise en place et l'optimisation de solutions de digitalisation des processus industriels." :
                                       language === 'ar' ? "مستشار للشركات في تنفيذ وتحسين حلول الرقمنة للعمليات الصناعية." :
                                       "Advisor to companies for the implementation and optimization of digitalization solutions for industrial processes.",
                          sectors: language === 'fr' ? "Cabinets de conseil, entreprises de services numériques (ESN), grands groupes industriels." :
                                    language === 'ar' ? "مكاتب الاستشارات، شركات الخدمات الرقمية (ESN)، المجموعات الصناعية الكبرى." :
                                    "Consulting firms, digital services companies (ESN), large industrial groups."
                        },
                        {
                          title: language === 'fr' ? "Chef de Projet en Transformation Digitale" :
                                 language === 'ar' ? "مدير مشروع في التحول الرقمي" :
                                 "Digital Transformation Project Manager",
                          description: language === 'fr' ? "Responsable de la gestion et de la mise en œuvre de projets de transformation digitale au sein des entreprises industrielles." :
                                       language === 'ar' ? "مسؤول عن إدارة وتنفيذ مشاريع التحول الرقمي داخل الشركات الصناعية." :
                                       "Responsible for managing and implementing digital transformation projects within industrial companies.",
                          sectors: language === 'fr' ? "Industrie manufacturière, services, technologie, etc." :
                                    language === 'ar' ? "الصناعة التحويلية، الخدمات، التكنولوجيا، إلخ." :
                                    "Manufacturing industry, services, technology, etc."
                        },
                        {
                          title: language === 'fr' ? "Analyste de Données Industrielles" :
                                 language === 'ar' ? "محلل بيانات صناعية" :
                                 "Industrial Data Analyst",
                          description: language === 'fr' ? "Spécialiste de l'analyse des données issues des processus industriels pour améliorer la performance et l'efficacité des systèmes de production." :
                                       language === 'ar' ? "متخصص في تحليل البيانات من العمليات الصناعية لتحسين أداء وكفاءة أنظمة الإنتاج." :
                                       "Specialist in analyzing data from industrial processes to improve performance and efficiency of production systems.",
                          sectors: language === 'fr' ? "Industrie manufacturière, énergie, transport, etc." :
                                    language === 'ar' ? "الصناعة التحويلية، الطاقة، النقل، إلخ." :
                                    "Manufacturing industry, energy, transport, etc."
                        },
                        {
                          title: language === 'fr' ? "Responsable de la Sécurité des Systèmes Industriels" :
                                 language === 'ar' ? "مسؤول أمن الأنظمة الصناعية" :
                                 "Industrial Systems Security Manager",
                          description: language === 'fr' ? "Chargé de la protection des systèmes industriels contre les cyberattaques et les menaces de sécurité." :
                                       language === 'ar' ? "مسؤول عن حماية الأنظمة الصناعية ضد الهجمات السيبرانية والتهديدات الأمنية." :
                                       "Responsible for protecting industrial systems against cyberattacks and security threats.",
                          sectors: language === 'fr' ? "Tous secteurs industriels ayant une infrastructure numérique avancée." :
                                    language === 'ar' ? "جميع القطاعات الصناعية التي لديها بنية رقمية متقدمة." :
                                    "All industrial sectors with advanced digital infrastructure."
                        },
                        {
                          title: language === 'fr' ? "Formateur en Technologies Industrielles 4.0" :
                                 language === 'ar' ? "مدرب في التقنيات الصناعية 4.0" :
                                 "4.0 Industrial Technologies Trainer",
                          description: language === 'fr' ? "Professionnel chargé de former les employés d'une entreprise ou des étudiants aux nouvelles technologies et aux méthodes de l'industrie 4.0." :
                                       language === 'ar' ? "محترف مسؤول عن تدريب موظفي الشركة أو الطلاب على التقنيات الجديدة وطرق الصناعة 4.0." :
                                       "Professional responsible for training company employees or students in new technologies and industry 4.0 methods.",
                          sectors: language === 'fr' ? "Centres de formation, établissements d'enseignement, grandes entreprises industrielles." :
                                    language === 'ar' ? "مراكز التدريب، المؤسسات التعليمية، الشركات الصناعية الكبرى." :
                                    "Training centers, educational institutions, large industrial companies."
                        }
                      ].map((job, index) => (
                        <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border border-green-200">
                          <div className="flex items-start gap-4">
                            <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h5 className="font-semibold text-green-800 mb-2">{job.title}</h5>
                              <p className="text-gray-700 mb-2">{job.description}</p>
                              <p className="text-sm text-gray-600">
                                <span className="font-medium">
                                  {language === 'fr' ? "Secteurs :" :
                                   language === 'ar' ? "القطاعات :" :
                                   "Sectors :"
                                  }
                                </span> {job.sectors}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organisation modulaire - GI40 */}
              <Card className="shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">4</span>
                    </div>
                    {language === 'fr' ? 'Organisation modulaire de la filière' : 
                     language === 'ar' ? 'الهيكل المعياري للتخصص' : 
                     'Modular Program Organization'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {[
                      {
                        semester: language === 'fr' ? "Semestre 1" : language === 'ar' ? "الفصل الدراسي 1" : "Semester 1",
                        modules: [
                          language === 'fr' ? "Mathématiques Appliquées et Informatique" :
                          language === 'ar' ? "الرياضيات التطبيقية والمعلوماتية" :
                          "Applied Mathematics and Computer Science",
                          language === 'fr' ? "Langues Etrangères (Anglais/ Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية)" :
                          "Foreign Languages (English/ French)",
                          language === 'fr' ? "Construction Mécanique et Dessin Industriel" :
                          language === 'ar' ? "البناء الميكانيكي والرسم الصناعي" :
                          "Mechanical Construction and Industrial Drawing",
                          language === 'fr' ? "Électricité" :
                          language === 'ar' ? "الكهرباء" :
                          "Electricity",
                          language === 'fr' ? "Mécanique du Point" :
                          language === 'ar' ? "ميكانيكا النقطة" :
                          "Point Mechanics",
                          language === 'fr' ? "Métrologie Industrielle" :
                          language === 'ar' ? "قياسات صناعية" :
                          "Industrial Metrology",
                          language === 'fr' ? "Méthodologie de Travail Universitaire" :
                          language === 'ar' ? "منهجية العمل الجامعي" :
                          "University Work Methodology"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 2" : language === 'ar' ? "الفصل الدراسي 2" : "Semester 2",
                        modules: [
                          language === 'fr' ? "Introduction à l'Industrie 4.0" :
                          language === 'ar' ? "مقدمة في الصناعة 4.0" :
                          "Introduction to Industry 4.0",
                          language === 'fr' ? "Gestion de la Maintenance Assistée par Ordinateur (GMAO)" :
                          language === 'ar' ? "إدارة الصيانة بمساعدة الكمبيوتر (GMAO)" :
                          "Computer-Aided Maintenance Management (GMAO)",
                          language === 'fr' ? "Automatisme et Capteurs Intelligents" :
                          language === 'ar' ? "الأتمتة والمستشعرات الذكية" :
                          "Automation and Smart Sensors",
                          language === 'fr' ? "Technologie Électrique" :
                          language === 'ar' ? "التكنولوجيا الكهربائية" :
                          "Electrical Technology",
                          language === 'fr' ? "Technologie Hydraulique et Pneumatique" :
                          language === 'ar' ? "التكنولوجيا الهيدروليكية والهوائية" :
                          "Hydraulic and Pneumatic Technology",
                          language === 'fr' ? "Culture Digitale" :
                          language === 'ar' ? "الثقافة الرقمية" :
                          "Digital Culture",
                          language === 'fr' ? "Langues Etrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 3" : language === 'ar' ? "الفصل الدراسي 3" : "Semester 3",
                        modules: [
                          language === 'fr' ? "Automatique/Informatique industrielle" :
                          language === 'ar' ? "أتمتة/معلوماتية صناعية" :
                          "Automation/Industrial Computer Science",
                          language === 'fr' ? "Procédés Industriels" :
                          language === 'ar' ? "العمليات الصناعية" :
                          "Industrial Processes",
                          language === 'fr' ? "Efficacité Énergétique" :
                          language === 'ar' ? "كفاءة الطاقة" :
                          "Energy Efficiency",
                          language === 'fr' ? "Maintenance 4.0" :
                          language === 'ar' ? "صيانة 4.0" :
                          "Maintenance 4.0",
                          language === 'fr' ? "Technologies Avancées de la Maintenance (TAM)" :
                          language === 'ar' ? "تقنيات الصيانة المتقدمة (TAM)" :
                          "Advanced Maintenance Technologies (TAM)",
                          language === 'fr' ? "Langues Etrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Culture et Compétences Artistiques" :
                          language === 'ar' ? "الثقافة والمهارات الفنية" :
                          "Culture and Artistic Skills"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 4" : language === 'ar' ? "الفصل الدراسي 4" : "Semester 4",
                        modules: [
                          language === 'fr' ? "Système de Management Intégré (SMI)" :
                          language === 'ar' ? "نظام الإدارة المتكامل (SMI)" :
                          "Integrated Management System (SMI)",
                          language === 'fr' ? "Logistique Avancée" :
                          language === 'ar' ? "الخدمات اللوجستية المتقدمة" :
                          "Advanced Logistics",
                          language === 'fr' ? "Droit et Gestion des entreprises" :
                          language === 'ar' ? "قانون وإدارة الشركات" :
                          "Law and Business Management",
                          language === 'fr' ? "Langues Etrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Développement Personnel" :
                          language === 'ar' ? "التطور الشخصي" :
                          "Personal Development",
                          language === 'fr' ? "Stage technique" :
                          language === 'ar' ? "التدريب التقني" :
                          "Technical Internship",
                          language === 'fr' ? "Projet de fin d'études (PFE)" :
                          language === 'ar' ? "مشروع نهاية الدراسات (PFE)" :
                          "End of Studies Project (PFE)"
                        ]
                      }
                    ].map((sem, semIndex) => (
                      <div key={semIndex} className="bg-gradient-to-r from-gray-50 to-brown-50 rounded-lg overflow-hidden">
                        <div className="bg-brown-600 text-white p-4">
                          <h3 className="text-xl font-bold">{sem.semester}</h3>
                        </div>
                        <div className="p-6">
                          <div className="grid md:grid-cols-2 gap-3">
                            {sem.modules.map((module, modIndex) => (
                              <div key={modIndex} className="flex items-start gap-3 p-3 bg-white rounded border border-brown-200">
                                <div className="w-6 h-6 bg-brown-100 text-brown-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                  {modIndex + 1}
                                </div>
                                <span className="text-gray-700 text-sm">{module}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : majorId === 'wm' ? (
            <>
              {/* Objectifs de la formation - WM */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">1</span>
                    </div>
                    {language === 'fr' ? 'Objectifs de la formation' : 
                     language === 'ar' ? 'أهداف التكوين' : 
                     'Training Objectives'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Compréhension approfondie du marketing digital :" :
                        language === 'ar' ? "فهم عميق للتسويق الرقمي :" :
                        "Deep understanding of digital marketing :",
                        language === 'fr' ? "Acquérir une connaissance solide des concepts et des outils du marketing digital." :
                        language === 'ar' ? "اكتساب معرفة صلبة بمفاهيم وأدوات التسويق الرقمي." :
                        "Acquire solid knowledge of digital marketing concepts and tools.",
                        language === 'fr' ? "Comprendre les dynamiques et les tendances actuelles du marketing en ligne." :
                        language === 'ar' ? "فهم الديناميكيات والاتجاهات الحالية للتسويق عبر الإنترنت." :
                        "Understand the dynamics and current trends of online marketing."
                      ].map((objective, index) => (
                        <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{objective}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Maîtrise des techniques de marketing digital :" :
                        language === 'ar' ? "إتقان تقنيات التسويق الرقمي :" :
                        "Mastery of digital marketing techniques :",
                        language === 'fr' ? "Apprendre à utiliser les outils de SEO, SEM, marketing de contenu, et marketing des réseaux sociaux." :
                        language === 'ar' ? "تعلم استخدام أدوات SEO، SEM، تسويق المحتوى، وتسويق وسائل التواصل الاجتماعي." :
                        "Learn to use SEO, SEM, content marketing, and social media marketing tools.",
                        language === 'fr' ? "Développer des compétences en analyse de données et en web analytics." :
                        language === 'ar' ? "تطوير المهارات في تحليل البيانات وتحليلات الويب." :
                        "Develop skills in data analysis and web analytics."
                      ].map((objective, index) => (
                        <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{objective}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Développement de stratégies de marketing digital :" :
                        language === 'ar' ? "تطوير استراتيجيات التسويق الرقمي :" :
                        "Development of digital marketing strategies :",
                        language === 'fr' ? "Élaborer des stratégies de marketing digital efficaces et mesurables." :
                        language === 'ar' ? "وضع استراتيجيات تسويق رقمي فعالة وقابلة للقياس." :
                        "Develop effective and measurable digital marketing strategies.",
                        language === 'fr' ? "Intégrer les différents canaux digitaux dans une stratégie cohérente." :
                        language === 'ar' ? "دمج القنوات الرقمية المختلفة في استراتيجية متسقة." :
                        "Integrate different digital channels into a coherent strategy."
                      ].map((objective, index) => (
                        <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{objective}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Création de contenu et gestion de la communication digitale :" :
                        language === 'ar' ? "إنشاء المحتوى وإدارة الاتصال الرقمي :" :
                        "Content creation and digital communication management :",
                        language === 'fr' ? "Apprendre à créer et à gérer du contenu engageant pour différentes plateformes digitales." :
                        language === 'ar' ? "تعلم إنشاء وإدارة محتوى جذاب لمنصات رقمية مختلفة." :
                        "Learn to create and manage engaging content for different digital platforms.",
                        language === 'fr' ? "Maîtriser les techniques de communication digitale pour renforcer la notoriété de la marque." :
                        language === 'ar' ? "إتقان تقنيات الاتصال الرقمي لتعزيز شهرة العلامة التجارية." :
                        "Master digital communication techniques to strengthen brand awareness."
                      ].map((objective, index) => (
                        <div key={index} className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border border-orange-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{objective}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Gestion de projets digitaux :" :
                        language === 'ar' ? "إدارة المشاريع الرقمية :" :
                        "Digital project management :",
                        language === 'fr' ? "Développer des compétences en gestion de projets, spécifiques aux projets digitaux." :
                        language === 'ar' ? "تطوير المهارات في إدارة المشاريع، خاصة بالمشاريع الرقمية." :
                        "Develop project management skills specific to digital projects.",
                        language === 'fr' ? "Apprendre à coordonner et à piloter des campagnes de marketing digital." :
                        language === 'ar' ? "تعلم تنسيق وإدارة حملات التسويق الرقمي." :
                        "Learn to coordinate and manage digital marketing campaigns."
                      ].map((objective, index) => (
                        <div key={index} className="bg-gradient-to-r from-red-50 to-rose-50 p-4 rounded-lg border border-red-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{objective}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Compétences à acquérir - WM */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    {language === 'fr' ? 'Compétences à acquérir' : 
                     language === 'ar' ? 'المهارات المكتسبة' : 
                     'Skills to Acquire'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8 text-gray-700 leading-relaxed">
                    {/* Compétences Techniques */}
                    <div>
                      <h4 className="font-semibold text-green-800 mb-4">
                        {language === 'fr' ? "Compétences Techniques" :
                         language === 'ar' ? "المهارات التقنية" :
                         "Technical Skills"
                        }
                      </h4>
                      <div className="space-y-4">
                        {[
                          language === 'fr' ? "Utilisation des outils de SEO et SEM." :
                          language === 'ar' ? "استخدام أدوات SEO و SEM." :
                          "Use of SEO and SEM tools.",
                          language === 'fr' ? "Maîtrise des plateformes de gestion des réseaux sociaux." :
                          language === 'ar' ? "إتقان منصات إدارة وسائل التواصل الاجتماعي." :
                          "Mastery of social media management platforms.",
                          language === 'fr' ? "Compétences en analyse de données avec des outils comme Google Analytics." :
                          language === 'ar' ? "مهارات تحليل البيانات باستخدام أدوات مثل Google Analytics." :
                          "Data analysis skills with tools like Google Analytics.",
                          language === 'fr' ? "Connaissance des outils d'email marketing et de marketing automation." :
                          language === 'ar' ? "معرفة أدوات التسويق عبر البريد الإلكتروني وتسويق الأتمتة." :
                          "Knowledge of email marketing and marketing automation tools."
                        ].map((skill, index) => (
                          <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {index + 1}
                              </div>
                              <span className="text-gray-700">{skill}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Compétences Stratégiques */}
                    <div>
                      <h4 className="font-semibold text-blue-800 mb-4">
                        {language === 'fr' ? "Compétences Stratégiques" :
                         language === 'ar' ? "المهارات الاستراتيجية" :
                         "Strategic Skills"
                        }
                      </h4>
                      <div className="space-y-4">
                        {[
                          language === 'fr' ? "Élaboration de plans de marketing digital." :
                          language === 'ar' ? "وضع خطط التسويق الرقمي." :
                          "Development of digital marketing plans.",
                          language === 'fr' ? "Analyse de la concurrence et positionnement stratégique en ligne." :
                          language === 'ar' ? "تحليل المنافسين والتحديد الاستراتيجي عبر الإنترنت." :
                          "Competitive analysis and strategic online positioning.",
                          language === 'fr' ? "Développement de stratégies de contenu et de campagnes publicitaires." :
                          language === 'ar' ? "تطوير استراتيجيات المحتوى والحملات الإعلانية." :
                          "Development of content strategies and advertising campaigns."
                        ].map((skill, index) => (
                          <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {index + 1}
                              </div>
                              <span className="text-gray-700">{skill}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Compétences Créatives */}
                    <div>
                      <h4 className="font-semibold text-purple-800 mb-4">
                        {language === 'fr' ? "Compétences Créatives" :
                         language === 'ar' ? "المهارات الإبداعية" :
                         "Creative Skills"
                        }
                      </h4>
                      <div className="space-y-4">
                        {[
                          language === 'fr' ? "Création de contenus visuels et textuels pour le web." :
                          language === 'ar' ? "إنشاء محتوى بصري ونصي للويب." :
                          "Creation of visual and textual content for the web.",
                          language === 'fr' ? "Compétences en UX/UI design pour améliorer l'expérience utilisateur." :
                          language === 'ar' ? "مهارات في تصميم UX/UI لتحسين تجربة المستخدم." :
                          "UX/UI design skills to improve user experience.",
                          language === 'fr' ? "Gestion de la réputation en ligne et de la communication de crise." :
                          language === 'ar' ? "إدارة السمعة عبر الإنترنت والاتصال في حالات الأزمات." :
                          "Online reputation management and crisis communication."
                        ].map((skill, index) => (
                          <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {index + 1}
                              </div>
                              <span className="text-gray-700">{skill}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Compétences en Gestion de Projets */}
                    <div>
                      <h4 className="font-semibold text-orange-800 mb-4">
                        {language === 'fr' ? "Compétences en Gestion de Projets" :
                         language === 'ar' ? "مهارات إدارة المشاريع" :
                         "Project Management Skills"
                        }
                      </h4>
                      <div className="space-y-4">
                        {[
                          language === 'fr' ? "Coordination de projets digitaux." :
                          language === 'ar' ? "تنسيق المشاريع الرقمية." :
                          "Coordination of digital projects.",
                          language === 'fr' ? "Gestion de budget et des ressources pour les campagnes digitales." :
                          language === 'ar' ? "إدارة الميزانية والموارد للحملات الرقمية." :
                          "Budget and resource management for digital campaigns.",
                          language === 'fr' ? "Utilisation de méthodologies agiles pour la gestion de projets." :
                          language === 'ar' ? "استخدام منهجيات رشيقة لإدارة المشاريع." :
                          "Use of agile methodologies for project management."
                        ].map((skill, index) => (
                          <div key={index} className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg border border-orange-200">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {index + 1}
                              </div>
                              <span className="text-gray-700">{skill}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Compétences en Analyse et Mesure */}
                    <div>
                      <h4 className="font-semibold text-red-800 mb-4">
                        {language === 'fr' ? "Compétences en Analyse et Mesure" :
                         language === 'ar' ? "مهارات التحليل والقياس" :
                         "Analysis and Measurement Skills"
                        }
                      </h4>
                      <div className="space-y-4">
                        {[
                          language === 'fr' ? "Capacité à interpréter les données de performance des campagnes digitales." :
                          language === 'ar' ? "القدرة على تفسير بيانات أداء الحملات الرقمية." :
                          "Ability to interpret digital campaign performance data.",
                          language === 'fr' ? "Utilisation de KPIs (indicateurs de performance) pour mesurer le succès des initiatives marketing." :
                          language === 'ar' ? "استخدام مؤشرات الأداء الرئيسية (KPIs) لقياس نجاح مبادرات التسويق." :
                          "Use of KPIs (key performance indicators) to measure marketing initiative success.",
                          language === 'fr' ? "Aptitude à ajuster les stratégies basées sur l'analyse des résultats." :
                          language === 'ar' ? "القدرة على تعديل الاستراتيجيات بناءً على تحليل النتائج." :
                          "Ability to adjust strategies based on results analysis."
                        ].map((skill, index) => (
                          <div key={index} className="bg-gradient-to-r from-red-50 to-rose-50 p-4 rounded-lg border border-red-200">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {index + 1}
                              </div>
                              <span className="text-gray-700">{skill}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Débouchés de la formation - WM */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    {language === 'fr' ? 'Débouchés de la formation' : 
                     language === 'ar' ? 'فرص العمل' : 
                     'Career Opportunities'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <div className="space-y-6">
                      {[
                        {
                          title: language === 'fr' ? "Chargé de Marketing Digital" :
                                 language === 'ar' ? "مسؤول التسويق الرقمي" :
                                 "Digital Marketing Officer",
                          description: language === 'fr' ? "Conception et gestion des campagnes de marketing en ligne. Analyse de la performance des campagnes et optimisation des stratégies." :
                                       language === 'ar' ? "تصميم وإدارة حملات التسويق عبر الإنترنت. تحليل أداء الحملات وتحسين الاستراتيجيات." :
                                       "Design and management of online marketing campaigns. Campaign performance analysis and strategy optimization."
                        },
                        {
                          title: language === 'fr' ? "Community Manager" :
                                 language === 'ar' ? "مدير المجتمع" :
                                 "Community Manager",
                          description: language === 'fr' ? "Gestion des réseaux sociaux et de la communauté en ligne d'une marque. Création de contenu et engagement avec les followers." :
                                       language === 'ar' ? "إدارة وسائل التواصل الاجتماعي والمجتمع عبر الإنترنت للعلامة التجارية. إنشاء المحتوى والتواصل مع المتابعين." :
                                       "Management of a brand's social media and online community. Content creation and engagement with followers."
                        },
                        {
                          title: language === 'fr' ? "SEO/SEM Specialist" :
                                 language === 'ar' ? "خبير SEO/SEM" :
                                 "SEO/SEM Specialist",
                          description: language === 'fr' ? "Optimisation des sites web pour les moteurs de recherche. Gestion des campagnes publicitaires en ligne (Google Ads, etc.)." :
                                       language === 'ar' ? "تحسين المواقع لمحركات البحث. إدارة الحملات الإعلانية عبر الإنترنت (Google Ads، إلخ)." :
                                       "Website optimization for search engines. Management of online advertising campaigns (Google Ads, etc.)."
                        },
                        {
                          title: language === 'fr' ? "Content Manager" :
                                 language === 'ar' ? "مدير المحتوى" :
                                 "Content Manager",
                          description: language === 'fr' ? "Création et gestion de contenu pour les blogs, sites web, et réseaux sociaux. Développement de stratégies de contenu pour attirer et engager les audiences." :
                                       language === 'ar' ? "إنشاء وإدارة المحتوى للمدونات والمواقع ووسائل التواصل الاجتماعي. تطوير استراتيجيات المحتوى لجذب وإشراك الجماهير." :
                                       "Content creation and management for blogs, websites, and social media. Development of content strategies to attract and engage audiences."
                        },
                        {
                          title: language === 'fr' ? "Web Analyst" :
                                 language === 'ar' ? "محلل الويب" :
                                 "Web Analyst",
                          description: language === 'fr' ? "Analyse des données de performance des sites web et des campagnes digitales. Reporting et recommandations pour l'optimisation des performances." :
                                       language === 'ar' ? "تحليل بيانات أداء المواقع والحملات الرقمية. إعداد التقارير والتوصيات لتحسين الأداء." :
                                       "Analysis of website and digital campaign performance data. Reporting and recommendations for performance optimization."
                        },
                        {
                          title: language === 'fr' ? "Chef de Projet Digital" :
                                 language === 'ar' ? "مدير المشروع الرقمي" :
                                 "Digital Project Manager",
                          description: language === 'fr' ? "Coordination et gestion de projets digitaux de bout en bout. Collaboration avec les différentes équipes (développement, design, marketing) pour la réalisation des projets." :
                                       language === 'ar' ? "تنسيق وإدارة المشاريع الرقمية من البداية إلى النهاية. التعاون مع فرق مختلفة (التطوير، التصميم، التسويق) لإنجاز المشاريع." :
                                       "Coordination and management of digital projects from start to finish. Collaboration with different teams (development, design, marketing) for project completion."
                        },
                        {
                          title: language === 'fr' ? "E-commerce Manager" :
                                 language === 'ar' ? "مدير التجارة الإلكترونية" :
                                 "E-commerce Manager",
                          description: language === 'fr' ? "Gestion des sites de vente en ligne. Développement de stratégies pour augmenter les ventes en ligne et améliorer l'expérience utilisateur." :
                                       language === 'ar' ? "إدارة مواقع البيع عبر الإنترنت. تطوير استراتيجيات لزيادة المبيعات عبر الإنترنت وتحسين تجربة المستخدم." :
                                       "Management of online sales sites. Development of strategies to increase online sales and improve user experience."
                        },
                        {
                          title: language === 'fr' ? "Consultant en Marketing Digital" :
                                 language === 'ar' ? "مستشار التسويق الرقمي" :
                                 "Digital Marketing Consultant",
                          description: language === 'fr' ? "Conseiller les entreprises sur leurs stratégies de marketing digital. Aider à la mise en place de campagnes et à l'optimisation des performances." :
                                       language === 'ar' ? "تقديم المشورة للشركات حول استراتيجيات التسويق الرقمي. المساعدة في إعداد الحملات وتحسين الأداء." :
                                       "Advise companies on their digital marketing strategies. Help implement campaigns and optimize performance."
                        },
                        {
                          title: language === 'fr' ? "Growth Hacker" :
                                 language === 'ar' ? "خبير النمو" :
                                 "Growth Hacker",
                          description: language === 'fr' ? "Développement de stratégies innovantes pour la croissance rapide des entreprises. Utilisation des données et des techniques de marketing pour optimiser les conversions et l'acquisition de clients." :
                                       language === 'ar' ? "تطوير استراتيجيات مبتكرة للنمو السريع للشركات. استخدام البيانات وتقنيات التسويق لتحسين التحويلات واكتساب العملاء." :
                                       "Development of innovative strategies for rapid business growth. Use of data and marketing techniques to optimize conversions and customer acquisition."
                        },
                        {
                          title: language === 'fr' ? "Spécialiste en Publicité en Ligne" :
                                 language === 'ar' ? "خبير الإعلان عبر الإنترنت" :
                                 "Online Advertising Specialist",
                          description: language === 'fr' ? "Gestion et optimisation des campagnes publicitaires en ligne (Facebook Ads, Google Ads, etc.). Suivi et analyse des performances des annonces." :
                                       language === 'ar' ? "إدارة وتحسين الحملات الإعلانية عبر الإنترنت (Facebook Ads، Google Ads، إلخ). تتبع وتحليل أداء الإعلانات." :
                                       "Management and optimization of online advertising campaigns (Facebook Ads, Google Ads, etc.). Monitoring and analysis of ad performance."
                        }
                      ].map((job, index) => (
                        <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border border-green-200">
                          <div className="flex items-start gap-4">
                            <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h5 className="font-semibold text-green-800 mb-2">{job.title}</h5>
                              <p className="text-gray-700">{job.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organisation modulaire - WM */}
              <Card className="shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">4</span>
                    </div>
                    {language === 'fr' ? 'Organisation modulaire de la filière' : 
                     language === 'ar' ? 'الهيكل المعياري للتخصص' : 
                     'Modular Program Organization'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {[
                      {
                        semester: language === 'fr' ? "Semestre 1" : language === 'ar' ? "الفصل الدراسي 1" : "Semester 1",
                        modules: [
                          language === 'fr' ? "Comptabilité Générale" :
                          language === 'ar' ? "المحاسبة العامة" :
                          "General Accounting",
                          language === 'fr' ? "Fondements économiques" :
                          language === 'ar' ? "الأسس الاقتصادية" :
                          "Economic Fundamentals",
                          language === 'fr' ? "Markéting Fondamental" :
                          language === 'ar' ? "التسويق الأساسي" :
                          "Fundamental Marketing",
                          language === 'fr' ? "Introduction au Management et théories des organisations" :
                          language === 'ar' ? "مقدمة في الإدارة ونظريات المنظمات" :
                          "Introduction to Management and Organizational Theories",
                          language === 'fr' ? "Mathématiques et Informatique de base" :
                          language === 'ar' ? "الرياضيات والمعلوماتية الأساسية" :
                          "Basic Mathematics and Computer Science",
                          language === 'fr' ? "METHODOLOGIE DE TRAVAIL UNIVERSITAIRE" :
                          language === 'ar' ? "منهجية العمل الجامعي" :
                          "UNIVERSITY WORK METHODOLOGY",
                          language === 'fr' ? "Langues Etrangères (Anglais/ Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية)" :
                          "Foreign Languages (English/ French)"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 2" : language === 'ar' ? "الفصل الدراسي 2" : "Semester 2",
                        modules: [
                          language === 'fr' ? "Marketing stratégique et opérationnel" :
                          language === 'ar' ? "التسويق الاستراتيجي والتشغيلي" :
                          "Strategic and Operational Marketing",
                          language === 'fr' ? "Logiciels Web" :
                          language === 'ar' ? "البرمجيات الويب" :
                          "Web Software",
                          language === 'fr' ? "E Management" :
                          language === 'ar' ? "الإدارة الإلكترونية" :
                          "E Management",
                          language === 'fr' ? "Droit des affaires et des sociétés" :
                          language === 'ar' ? "قانون الأعمال والشركات" :
                          "Business and Company Law",
                          language === 'fr' ? "Statistique Descriptive" :
                          language === 'ar' ? "الإحصاء الوصفي" :
                          "Descriptive Statistics",
                          language === 'fr' ? "Langues Etrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Culture digitale" :
                          language === 'ar' ? "الثقافة الرقمية" :
                          "Digital Culture"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 3" : language === 'ar' ? "الفصل الدراسي 3" : "Semester 3",
                        modules: [
                          language === 'fr' ? "Marketing Digital" :
                          language === 'ar' ? "التسويق الرقمي" :
                          "Digital Marketing",
                          language === 'fr' ? "Community Management et Gestion de la Marque en Ligne" :
                          language === 'ar' ? "إدارة المجتمع وإدارة العلامة التجارية عبر الإنترنت" :
                          "Community Management and Online Brand Management",
                          language === 'fr' ? "Système d'Information et Bases de données" :
                          language === 'ar' ? "نظام المعلومات وقواعد البيانات" :
                          "Information System and Databases",
                          language === 'fr' ? "Entrepreneuriat/ Business Plan" :
                          language === 'ar' ? "ريادة الأعمال/ خطة العمل" :
                          "Entrepreneurship/ Business Plan",
                          language === 'fr' ? "Développement d'Applications Mobile et Développement web dynamique" :
                          language === 'ar' ? "تطوير تطبيقات الموبايل وتطوير الويب الديناميكي" :
                          "Mobile Application Development and Dynamic Web Development",
                          language === 'fr' ? "Langues Etrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Culture and art Skills" :
                          language === 'ar' ? "الثقافة والمهارات الفنية" :
                          "Culture and Art Skills"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 4" : language === 'ar' ? "الفصل الدراسي 4" : "Semester 4",
                        modules: [
                          language === 'fr' ? "Marketing Mobile et Démarches innovantes en marketing digital" :
                          language === 'ar' ? "التسويق عبر الموبايل والأساليب المبتكرة في التسويق الرقمي" :
                          "Mobile Marketing and Innovative Approaches in Digital Marketing",
                          language === 'fr' ? "Publicité Digitale et stratégies E-commerce" :
                          language === 'ar' ? "الإعلان الرقمي واستراتيجيات التجارة الإلكترونية" :
                          "Digital Advertising and E-commerce Strategies",
                          language === 'fr' ? "E Merchandising et E CRM" :
                          language === 'ar' ? "التسويق الإلكتروني وعلاقات العملاء الإلكترونية" :
                          "E Merchandising and E CRM",
                          language === 'fr' ? "Langues Etrangères (Anglais, Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية، الفرنسية)" :
                          "Foreign Languages (English, French)",
                          language === 'fr' ? "Développement personnel" :
                          language === 'ar' ? "التطور الشخصي" :
                          "Personal Development",
                          language === 'fr' ? "Stage technique" :
                          language === 'ar' ? "التدريب التقني" :
                          "Technical Internship",
                          language === 'fr' ? "Projet de fin d'études (PFE)" :
                          language === 'ar' ? "مشروع نهاية الدراسات (PFE)" :
                          "End of Studies Project (PFE)"
                        ]
                      }
                    ].map((sem, semIndex) => (
                      <div key={semIndex} className="bg-gradient-to-r from-gray-50 to-brown-50 rounded-lg overflow-hidden">
                        <div className="bg-brown-600 text-white p-4">
                          <h3 className="text-xl font-bold">{sem.semester}</h3>
                        </div>
                        <div className="p-6">
                          <div className="grid md:grid-cols-2 gap-3">
                            {sem.modules.map((module, modIndex) => (
                              <div key={modIndex} className="flex items-start gap-3 p-3 bg-white rounded border border-brown-200">
                                <div className="w-6 h-6 bg-brown-100 text-brown-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                  {modIndex + 1}
                                </div>
                                <span className="text-gray-700 text-sm">{module}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : majorId === 'dawm' ? (
            <>
              {/* Objectifs de la formation - DAWM */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">1</span>
                    </div>
                    {language === 'fr' ? 'Objectifs de la formation' : 
                     language === 'ar' ? 'أهداف التكوين' : 
                     'Training Objectives'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "L'objectif principal de ce DUT est la formation de techniciens spécialisés en développement d'applications Web & Mobile tout en mettant l'emphase sur :" :
                        language === 'ar' ?
                        "الهدف الرئيسي لهذه الدبلوم الجامعي للتكنولوجيا هو تكوين فنيين متخصصين في تطوير تطبيقات الويب والموبايل مع التركيز على :" :
                        "The main objective of this DUT is to train specialized technicians in Web & Mobile application development while emphasizing :"
                      }
                    </p>
                    
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Langages de programmation (C/C++, Java, PHP)" :
                        language === 'ar' ? "لغات البرمجة (C/C++, Java, PHP)" :
                        "Programming languages (C/C++, Java, PHP)",
                        language === 'fr' ? "Systèmes d'information et bases de données" :
                        language === 'ar' ? "أنظمة المعلومات وقواعد البيانات" :
                        "Information systems and databases",
                        language === 'fr' ? "Architecture des ordinateurs, Systèmes et réseaux" :
                        language === 'ar' ? "هندسة الحاسوب، الأنظمة والشبكات" :
                        "Computer architecture, Systems and networks",
                        language === 'fr' ? "Concevoir, développer et déployer des applications Web et Mobile" :
                        language === 'ar' ? "تصميم وتطوير ونشر تطبيقات الويب والموبايل" :
                        "Design, develop and deploy Web and Mobile applications"
                      ].map((focus, index) => (
                        <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{focus}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <p>
                      {language === 'fr' ? 
                        "Il est important également de signaler que cette filière répond parfaitement aux besoins en qualification." :
                        language === 'ar' ?
                        "من المهم أيضاً الإشارة إلى أن هذا التخصص يستجيب تماماً للاحتياجات في مجال التأهيل." :
                        "It is also important to note that this program perfectly meets qualification needs."
                      }
                    </p>
                    
                    <p>
                      {language === 'fr' ? 
                        "Il est également important de signaler que cette filière est en mesure de répondre sûrement en matière de qualification, aux besoins des projets de développement installés à Nador." :
                        language === 'ar' ?
                        "من المهم أيضاً الإشارة إلى أن هذا التخصص قادر على الاستجابة بثقة في مجال التأهيل، لاحتياجات مشاريع التنمية الموجودة في الناظور." :
                        "It is also important to note that this program is able to respond confidently in terms of qualification, to the needs of development projects installed in Nador."
                      }
                    </p>
                    
                    <p>
                      {language === 'fr' ? 
                        "Il s'agit de former des profils incarnant des compétences aptes à assurer un accompagnement scientifique et fructueux aux dits projets." :
                        language === 'ar' ?
                        "يتمثل الأمر في تكوين شخصيات تجسد مهارات قادرة على ضمان مرافقة علمية ومثمرة للمشاريع المذكورة." :
                        "It is about training profiles embodying skills capable of ensuring scientific and fruitful support for the said projects."
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Compétences à acquérir - DAWM */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    {language === 'fr' ? 'Compétences à acquérir' : 
                     language === 'ar' ? 'المهارات المكتسبة' : 
                     'Skills to Acquire'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "A la fin de cette formation, les lauréats devront avoir acquis les compétences suivantes :" :
                        language === 'ar' ?
                        "في نهاية هذا التكوين، يجب على الخريجين أن يكونوا قد اكتسبوا المهارات التالية :" :
                        "At the end of this training, graduates should have acquired the following skills :"
                      }
                    </p>
                    
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Maîtrise du cycle de développement d'une application informatique, de la conception au déploiement." :
                        language === 'ar' ? "إتقان دورة تطوير تطبيق كمبيوتر، من التصميم إلى النشر." :
                        "Mastery of the computer application development cycle, from design to deployment.",
                        language === 'fr' ? "Gestion de bases de données." :
                        language === 'ar' ? "إدارة قواعد البيانات." :
                        "Database management.",
                        language === 'fr' ? "Maintenance d'applications informatiques." :
                        language === 'ar' ? "صيانة تطبيقات الكمبيوتر." :
                        "Computer application maintenance.",
                        language === 'fr' ? "Programmation orientée objet." :
                        language === 'ar' ? "البرمجة كائنية التوجه." :
                        "Object-oriented programming.",
                        language === 'fr' ? "Développement WEB & Mobile." :
                        language === 'ar' ? "تطوير الويب والموبايل." :
                        "WEB & Mobile development."
                      ].map((skill, index) => (
                        <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{skill}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Débouchés de la formation - DAWM */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    {language === 'fr' ? 'Débouchés de la formation' : 
                     language === 'ar' ? 'فرص العمل' : 
                     'Career Opportunities'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "Le programme de la formation est intégralement technique, sa scénarisation a été pensée pour favoriser l'apprentissage pratique et la prise de conscience de la réalité de la vie en entreprise." :
                        language === 'ar' ?
                        "برنامج التكوين تقني بالكامل، تم تصميم سيناريوهاته لتعزيز التعلم العملي ووعي واقع الحياة المهنية." :
                        "The training program is entirely technical, its scenarization has been designed to promote practical learning and awareness of the reality of corporate life."
                      }
                    </p>
                    
                    <p>
                      {language === 'fr' ? 
                        "Les lauréats de cette filière ne devraient éprouver aucune difficulté à s'insérer dans le tissu socio-économique, puisque leur profil répond parfaitement aux besoins du marché de l'emploi d'une part et également en raison de leur préparation à l'intégration de la vie active." :
                        language === 'ar' ?
                        "خريجو هذا التخصص يجب ألا يواجهوا أي صعوبة في الاندماج في النسيج الاجتماعي والاقتصادي، حيث أن ملفهم الشخصي يستجيب تماماً لاحتياجات سوق العمل من جهة، وأيضاً بسبب إعدادهم للاندماج في الحياة النشطة." :
                        "Graduates of this program should have no difficulty integrating into the socio-economic fabric, since their profile perfectly meets the needs of the job market on the one hand and also because of their preparation for integration into active life."
                      }
                    </p>
                    
                    <p>
                      {language === 'fr' ? 
                        "Ils peuvent occuper des postes comme développeur/programmeur/analyste/designer dans les SII ou les services informatiques des sociétés ou des administrations publiques." :
                        language === 'ar' ?
                        "يمكنهم شغل مناصب مثل مطور/مبرمج/محلل/مصمم في شركات هندسة البرمجيات أو خدمات تكنولوجيا المعلومات في الشركات أو الإدارات العامة." :
                        "They can occupy positions such as developer/programmer/analyst/designer in software engineering companies or IT services in companies or public administrations."
                      }
                    </p>
                    
                    <p>
                      {language === 'fr' ? 
                        "Comme ils pourront aussi poursuivre leurs études en licence professionnelle ou en cycle d'ingénieur." :
                        language === 'ar' ?
                        "كما يمكنهم أيضاً متابعة دراساتهم في الإجازة المهنية أو في سلك المهندسين." :
                        "They can also continue their studies in professional license or engineering cycle."
                      }
                    </p>
                    
                    <div className="space-y-6">
                      {[
                        {
                          title: language === 'fr' ? "Développeur Web" :
                                 language === 'ar' ? "مطور الويب" :
                                 "Web Developer",
                          description: language === 'fr' ? "Conception et développement de sites web et d'applications web dynamiques." :
                                       language === 'ar' ? "تصميم وتطوير مواقع الويب والتطبيقات الويب الديناميكية." :
                                       "Design and development of websites and dynamic web applications."
                        },
                        {
                          title: language === 'fr' ? "Développeur Mobile" :
                                 language === 'ar' ? "مطور الموبايل" :
                                 "Mobile Developer",
                          description: language === 'fr' ? "Création d'applications natives et hybrides pour iOS et Android." :
                                       language === 'ar' ? "إنشاء تطبيقات أصلية وهجينة لنظامي iOS و Android." :
                                       "Creation of native and hybrid applications for iOS and Android."
                        },
                        {
                          title: language === 'fr' ? "Développeur Full Stack" :
                                 language === 'ar' ? "مطور Full Stack" :
                                 "Full Stack Developer",
                          description: language === 'fr' ? "Maîtrise du développement frontend et backend, gestion des bases de données." :
                                       language === 'ar' ? "إتقان تطوير الواجهة الأمامية والخلفية، إدارة قواعد البيانات." :
                                       "Mastery of frontend and backend development, database management."
                        },
                        {
                          title: language === 'fr' ? "Analyste Programmeur" :
                                 language === 'ar' ? "محلل مبرمج" :
                                 "Programmer Analyst",
                          description: language === 'fr' ? "Analyse des besoins fonctionnels et développement de solutions logicielles." :
                                       language === 'ar' ? "تحليل الاحتياجات الوظيفية وتطوير الحلول البرمجية." :
                                       "Analysis of functional needs and development of software solutions."
                        },
                        {
                          title: language === 'fr' ? "Administrateur de Bases de Données" :
                                 language === 'ar' ? "مدير قواعد البيانات" :
                                 "Database Administrator",
                          description: language === 'fr' ? "Gestion, optimisation et sécurisation des bases de données." :
                                       language === 'ar' ? "إدارة وتحسين وتأمين قواعد البيانات." :
                                       "Management, optimization and security of databases."
                        },
                        {
                          title: language === 'fr' ? "Consultant en Solutions Techniques" :
                                 language === 'ar' ? "مستشار في الحلول التقنية" :
                                 "Technical Solutions Consultant",
                          description: language === 'fr' ? "Conseil aux entreprises sur les choix technologiques et l'architecture des systèmes." :
                                       language === 'ar' ? "تقديم المشورة للشركات حول الخيارات التكنولوجية وهندسة الأنظمة." :
                                       "Advising companies on technology choices and system architecture."
                        },
                        {
                          title: language === 'fr' ? "Chef de Projet Informatique" :
                                 language === 'ar' ? "مدير مشروع تقني معلوماتي" :
                                 "IT Project Manager",
                          description: language === 'fr' ? "Coordination des équipes de développement et gestion des projets logiciels." :
                                       language === 'ar' ? "تنسيق فرق التطوير وإدارة المشاريع البرمجية." :
                                       "Coordination of development teams and management of software projects."
                        },
                        {
                          title: language === 'fr' ? "Ingénieur DevOps" :
                                 language === 'ar' ? "مهندس DevOps" :
                                 "DevOps Engineer",
                          description: language === 'fr' ? "Automatisation des déploiements et gestion des infrastructures cloud." :
                                       language === 'ar' ? "أتمتة عمليات النشر وإدارة البنى التحتية السحابية." :
                                       "Automation of deployments and management of cloud infrastructures."
                        }
                      ].map((job, index) => (
                        <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border border-green-200">
                          <div className="flex items-start gap-4">
                            <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h5 className="font-semibold text-green-800 mb-2">{job.title}</h5>
                              <p className="text-gray-700">{job.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organisation modulaire - DAWM */}
              <Card className="shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">4</span>
                    </div>
                    {language === 'fr' ? 'Organisation modulaire de la filière' : 
                     language === 'ar' ? 'الهيكل المعياري للتخصص' : 
                     'Modular Program Organization'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {[
                      {
                        semester: language === 'fr' ? "Semestre 1" : language === 'ar' ? "الفصل الدراسي 1" : "Semester 1",
                        modules: [
                          { code: "M115", name: language === 'fr' ? "Algorithmique" : language === 'ar' ? "الخوارزميات" : "Algorithms" },
                          { code: "M111", name: language === 'fr' ? "Programmation en langage C" : language === 'ar' ? "البرمجة بلغة C" : "C Language Programming" },
                          { code: "M112", name: language === 'fr' ? "Architecture des ordinateurs" : language === 'ar' ? "هندسة الحاسوب" : "Computer Architecture" },
                          { code: "M113", name: language === 'fr' ? "Circuits logiques" : language === 'ar' ? "الدوائر المنطقية" : "Logic Circuits" },
                          { code: "M114", name: language === 'fr' ? "Analyse discrète & Algèbre linéaire" : language === 'ar' ? "التحليل المنفصل والجبر الخطي" : "Discrete Analysis & Linear Algebra" },
                          { code: "M116", name: language === 'fr' ? "Langues Etrangères (Anglais/ Français)" : language === 'ar' ? "اللغات الأجنبية (الإنجليزية/ الفرنسية)" : "Foreign Languages (English/ French)" },
                          { code: "M117", name: language === 'fr' ? "Méthodologie de travail universitaire" : language === 'ar' ? "منهجية العمل الجامعي" : "University Work Methodology" }
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 2" : language === 'ar' ? "الفصل الدراسي 2" : "Semester 2",
                        modules: [
                          { code: "M127", name: language === 'fr' ? "Structures de données en C++" : language === 'ar' ? "هياكل البيانات بلغة C++" : "Data Structures in C++" },
                          { code: "M125", name: language === 'fr' ? "Système d'exploitation" : language === 'ar' ? "نظام التشغيل" : "Operating System" },
                          { code: "M121", name: language === 'fr' ? "Réseaux informatiques" : language === 'ar' ? "الشبكات المعلوماتية" : "Computer Networks" },
                          { code: "M126", name: language === 'fr' ? "Systèmes d'information et bases de données" : language === 'ar' ? "أنظمة المعلومات وقواعد البيانات" : "Information Systems and Databases" },
                          { code: "M122", name: language === 'fr' ? "Probabilités & statistiques" : language === 'ar' ? "الاحتمالات والإحصاء" : "Probabilities & Statistics" },
                          { code: "M123", name: language === 'fr' ? "Langues Etrangères (Anglais/ Français)" : language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" : "Foreign Languages (English / French)" },
                          { code: "M124", name: language === 'fr' ? "Culture digitale" : language === 'ar' ? "الثقافة الرقمية" : "Digital Culture" }
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 3" : language === 'ar' ? "الفصل الدراسي 3" : "Semester 3",
                        modules: [
                          { code: "M231", name: language === 'fr' ? "Développement Mobile" : language === 'ar' ? "تطوير الموبايل" : "Mobile Development" },
                          { code: "M236", name: language === 'fr' ? "Développement Web" : language === 'ar' ? "تطوير الويب" : "Web Development" },
                          { code: "M234", name: language === 'fr' ? "Programmation en Java et J2EE" : language === 'ar' ? "البرمجة بلغة Java و J2EE" : "Java and J2EE Programming" },
                          { code: "M232", name: language === 'fr' ? "Intelligence Artificielle" : language === 'ar' ? "الذكاء الاصطناعي" : "Artificial Intelligence" },
                          { code: "M233", name: language === 'fr' ? "Recherche opérationnelle & Analyse de données" : language === 'ar' ? "بحث العمليات وتحليل البيانات" : "Operational Research & Data Analysis" },
                          { code: "M235", name: language === 'fr' ? "Langues Etrangères (Anglais / Français)" : language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" : "Foreign Languages (English / French)" },
                          { code: "M237", name: language === 'fr' ? "Culture and art skills" : language === 'ar' ? "الثقافة والمهارات الفنية" : "Culture and Art Skills" }
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 4" : language === 'ar' ? "الفصل الدراسي 4" : "Semester 4",
                        modules: [
                          { code: "M245", name: language === 'fr' ? "Bases de données avancées" : language === 'ar' ? "قواعد البيانات المتقدمة" : "Advanced Databases" },
                          { code: "M243", name: language === 'fr' ? "Droit de l'entreprise" : language === 'ar' ? "قانون الشركات" : "Business Law" },
                          { code: "M242", name: language === 'fr' ? "Gestion de Projet et Méthodes Agiles" : language === 'ar' ? "إدارة المشاريع والمنهجيات الرشيقة" : "Project Management and Agile Methods" },
                          { code: "M244", name: language === 'fr' ? "Langues Etrangères (Anglais , Français)" : language === 'ar' ? "اللغات الأجنبية (الإنجليزية، الفرنسية)" : "Foreign Languages (English, French)" },
                          { code: "M241", name: language === 'fr' ? "Développement personnel" : language === 'ar' ? "التطور الشخصي" : "Personal Development" },
                          { code: "", name: language === 'fr' ? "Stage d'initiation" : language === 'ar' ? "تدريب تمهيدي" : "Initiation Internship" },
                          { code: "", name: language === 'fr' ? "Stage technique" : language === 'ar' ? "التدريب التقني" : "Technical Internship" },
                          { code: "", name: language === 'fr' ? "Projet de fin d'études (PFE)" : language === 'ar' ? "مشروع نهاية الدراسات (PFE)" : "End of Studies Project (PFE)" }
                        ]
                      }
                    ].map((sem, semIndex) => (
                      <div key={semIndex} className="bg-gradient-to-r from-gray-50 to-brown-50 rounded-lg overflow-hidden">
                        <div className="bg-brown-600 text-white p-4">
                          <h3 className="text-xl font-bold">{sem.semester}</h3>
                        </div>
                        <div className="p-6">
                          <div className="grid md:grid-cols-1 gap-3">
                            {sem.modules.map((module, modIndex) => (
                              <div key={modIndex} className="flex items-start gap-3 p-3 bg-white rounded border border-brown-200">
                                <div className="w-6 h-6 bg-brown-100 text-brown-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                  {modIndex + 1}
                                </div>
                                <div className="flex-1">
                                  <span className="text-gray-700 text-sm">{module.name}</span>
                                  {module.code && (
                                    <span className="ml-2 text-xs text-brown-600 font-mono bg-brown-50 px-2 py-1 rounded">
                                      {module.code}
                                    </span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : majorId === 'iaid' ? (
            <>
              {/* Objectifs de la formation - IAID */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">1</span>
                    </div>
                    {language === 'fr' ? 'Objectifs de la formation' : 
                     language === 'ar' ? 'أهداف التكوين' : 
                     'Training Objectives'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "L'objectif principal de ce DUT est la formation de techniciens spécialisés en intelligence artificielle et ingénierie des données tout en mettant l'emphase sur :" :
                        language === 'ar' ?
                        "الهدف الرئيسي لهذه الدبلوم الجامعي للتكنولوجيا هو تكوين فنيين متخصصين في الذكاء الاصطناعي وهندسة البيانات مع التركيز على :" :
                        "The main objective of this DUT is to train specialized technicians in artificial intelligence and data engineering while emphasizing :"
                      }
                    </p>
                    
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Langages de programmation (Python, Java)" :
                        language === 'ar' ? "لغات البرمجة (Python, Java)" :
                        "Programming languages (Python, Java)",
                        language === 'fr' ? "Systèmes d'information et bases de données" :
                        language === 'ar' ? "أنظمة المعلومات وقواعد البيانات" :
                        "Information systems and databases",
                        language === 'fr' ? "Algorithmes d'intelligence artificielle (Machine & Deep learning)" :
                        language === 'ar' ? "خوارزميات الذكاء الاصطناعي (التعلم الآلي والتعلم العميق)" :
                        "Artificial intelligence algorithms (Machine & Deep learning)",
                        language === 'fr' ? "Application des algorithmes de l'IA dans les domaines de TALN et Vision par ordinateur" :
                        language === 'ar' ? "تطبيق خوارزميات الذكاء الاصطناعي في مجالات معالجة اللغات الطبيعية ورؤية الكمبيوتر" :
                        "Application of AI algorithms in NLP and Computer Vision fields",
                        language === 'fr' ? "Techniques de traitement des données massives – Big Data" :
                        language === 'ar' ? "تقنيات معالجة البيانات الضخمة - البيانات الضخمة" :
                        "Massive data processing techniques – Big Data"
                      ].map((focus, index) => (
                        <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{focus}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <p>
                      {language === 'fr' ? 
                        "Il est important également de signaler que cette filière répond parfaitement aux besoins en qualification." :
                        language === 'ar' ?
                        "من المهم أيضاً الإشارة إلى أن هذا التخصص يستجيب تماماً للاحتياجات في مجال التأهيل." :
                        "It is also important to note that this program perfectly meets qualification needs."
                      }
                    </p>
                    
                    <p>
                      {language === 'fr' ? 
                        "Il est également important de signaler que cette filière est en mesure de satisfaire le besoin en formation en digitale et de répondre sereinement en matière de qualification, aux besoins des projets de développement installés à Nador." :
                        language === 'ar' ?
                        "من المهم أيضاً الإشارة إلى أن هذا التخصص قادر على تلبية احتياجات التكوين الرقمي والاستجابة بثقة في مجال التأهيل، لاحتياجات مشاريع التنمية الموجودة في الناظور." :
                        "It is also important to note that this program is able to satisfy the need for digital training and respond confidently in terms of qualification, to the needs of development projects installed in Nador."
                      }
                    </p>
                    
                    <p>
                      {language === 'fr' ? 
                        "Il s'agit de former des profils incarnant des compétences aptes à assurer un accompagnement scientifique et fructueux aux dits projets." :
                        language === 'ar' ?
                        "يتمثل الأمر في تكوين شخصيات تجسد مهارات قادرة على ضمان مرافقة علمية ومثمرة للمشاريع المذكورة." :
                        "It is about training profiles embodying skills capable of ensuring scientific and fruitful support for the said projects."
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Compétences à acquérir - IAID */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    {language === 'fr' ? 'Compétences à acquérir' : 
                     language === 'ar' ? 'المهارات المكتسبة' : 
                     'Skills to Acquire'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "A la fin de cette formation, les lauréats devront avoir acquis les compétences suivantes :" :
                        language === 'ar' ?
                        "في نهاية هذا التكوين، يجب على الخريجين أن يكونوا قد اكتسبوا المهارات التالية :" :
                        "At the end of this training, graduates should have acquired the following skills :"
                      }
                    </p>
                    
                    <div className="space-y-4">
                      {[
                        language === 'fr' ? "Programmation en Python, Java & POO" :
                        language === 'ar' ? "البرمجة بلغة Python, Java والبرمجة كائنية التوجه" :
                        "Programming in Python, Java & OOP",
                        language === 'fr' ? "Gestion de bases de données" :
                        language === 'ar' ? "إدارة قواعد البيانات" :
                        "Database management",
                        language === 'fr' ? "Maîtrise théorique et pratique des algorithmes d'intelligence artificielle" :
                        language === 'ar' ? "إتقان نظري وعملي لخوارزميات الذكاء الاصطناعي" :
                        "Theoretical and practical mastery of artificial intelligence algorithms",
                        language === 'fr' ? "Application des algorithmes de l'IA : traitement automatique des langues et vision par ordinateur" :
                        language === 'ar' ? "تطبيق خوارزميات الذكاء الاصطناعي: معالجة اللغات الطبيعية ورؤية الكمبيوتر" :
                        "Application of AI algorithms: natural language processing and computer vision",
                        language === 'fr' ? "Traitements distribués en Big Data" :
                        language === 'ar' ? "المعالجات الموزعة في البيانات الضخمة" :
                        "Distributed processing in Big Data",
                        language === 'fr' ? "Analytique et visualisation" :
                        language === 'ar' ? "التحليلات والتصور" :
                        "Analytics and visualization",
                        language === 'fr' ? "Data mining" :
                        language === 'ar' ? "تنقيب البيانات" :
                        "Data mining",
                        language === 'fr' ? "Maîtrise du cycle de développement d'une application informatique basée sur les technologies du machine et deep learning, de la conception au déploiement." :
                        language === 'ar' ? "إتقان دورة تطوير تطبيق كمبيوتر يعتمد على تقنيات التعلم الآلي والتعلم العميق، من التصميم إلى النشر." :
                        "Mastery of the development cycle of a computer application based on machine and deep learning technologies, from design to deployment."
                      ].map((skill, index) => (
                        <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <span className="text-gray-700">{skill}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Débouchés de la formation - IAID */}
              <Card className="mb-12 shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    {language === 'fr' ? 'Débouchés de la formation' : 
                     language === 'ar' ? 'فرص العمل' : 
                     'Career Opportunities'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-6 text-gray-700 leading-relaxed">
                    <p>
                      {language === 'fr' ? 
                        "Le programme de la formation est intégralement technique, sa scénarisation a été pensée pour favoriser l'apprentissage pratique et la prise de conscience de la réalité de la vie en entreprise." :
                        language === 'ar' ?
                        "برنامج التكوين تقني بالكامل، تم تصميم سيناريوهاته لتعزيز التعلم العملي ووعي واقع الحياة المهنية." :
                        "The training program is entirely technical, its scenarization has been designed to promote practical learning and awareness of the reality of corporate life."
                      }
                    </p>
                    
                    <p>
                      {language === 'fr' ? 
                        "Les lauréats de cette filière ne devraient éprouver aucune difficulté à s'insérer dans le tissu socio-économique, puisque leur profil répond parfaitement aux besoins du marché de l'emploi d'une part et également en raison de leur préparation à l'intégration de la vie active." :
                        language === 'ar' ?
                        "خريجو هذا التخصص يجب ألا يواجهوا أي صعوبة في الاندماج في النسيج الاجتماعي والاقتصادي، حيث أن ملفهم الشخصي يستجيب تماماً لاحتياجات سوق العمل من جهة، وأيضاً بسبب إعدادهم للاندماج في الحياة النشطة." :
                        "Graduates of this program should have no difficulty integrating into the socio-economic fabric, since their profile perfectly meets the needs of the job market on the one hand and also because of their preparation for integration into active life."
                      }
                    </p>
                    
                    <p>
                      {language === 'fr' ? 
                        "Ils peuvent occuper des postes comme technicien en IA, technicien en analyse de données et traitement de données massives développeur/programmeur Python ou Java dans les SII ou les services informatiques des sociétés ou des administrations publiques." :
                        language === 'ar' ?
                        "يمكنهم شغل مناصب مثل فني في الذكاء الاصطناعي، فني في تحليل البيانات ومعالجة البيانات الضخمة، مطور/مبرمج Python أو Java في شركات هندسة البرمجيات أو خدمات تكنولوجيا المعلومات في الشركات أو الإدارات العامة." :
                        "They can occupy positions such as AI technician, data analysis and massive data processing technician, Python or Java developer/programmer in software engineering companies or IT services in companies or public administrations."
                      }
                    </p>
                    
                    <p>
                      {language === 'fr' ? 
                        "Les Lauréats peuvent aussi poursuivre leurs études dans des cycles supérieurs, licence ou cycle d'ingénieur, proposant les spécialités suivantes : Licence en IA/Big Data, Ingénierie en IA, Ingénierie en Data sciences, Big data, IoT et cloud computing, Ingénierie en génie logiciel." :
                        language === 'ar' ?
                        "يمكن للخريجين أيضاً متابعة دراساتهم في دورات أعلى، إجازة أو دورة مهندسين، مع التخصصات التالية: إجازة في الذكاء الاصطناعي/البيانات الضخمة، هندسة الذكاء الاصطناعي، هندسة علوم البيانات، البيانات الضخمة، إنترنت الأشياء والحوسبة السحابية، هندسة البرمجيات." :
                        "Graduates can also continue their studies in higher cycles, license or engineering cycle, offering the following specializations: License in AI/Big Data, AI Engineering, Data Sciences Engineering, Big data, IoT and cloud computing, Software Engineering."
                      }
                    </p>
                    
                    <div className="space-y-6">
                      {[
                        {
                          title: language === 'fr' ? "Technicien en Intelligence Artificielle" :
                                 language === 'ar' ? "فني في الذكاء الاصطناعي" :
                                 "Artificial Intelligence Technician",
                          description: language === 'fr' ? "Développement et implémentation d'algorithmes d'IA pour résoudre des problèmes complexes." :
                                       language === 'ar' ? "تطوير وتنفيذ خوارزميات الذكاء الاصطناعي لحل المشاكل المعقدة." :
                                       "Development and implementation of AI algorithms to solve complex problems."
                        },
                        {
                          title: language === 'fr' ? "Analyste de Données" :
                                 language === 'ar' ? "محلل بيانات" :
                                 "Data Analyst",
                          description: language === 'fr' ? "Collecte, traitement et analyse de données volumineuses pour extraire des informations pertinentes." :
                                       language === 'ar' ? "جمع ومعالجة وتحليل البيانات الضخمة لاستخراج معلومات ذات صلة." :
                                       "Collection, processing and analysis of large volumes of data to extract relevant information."
                        },
                        {
                          title: language === 'fr' ? "Développeur Python/Java" :
                                 language === 'ar' ? "مطور Python/Java" :
                                 "Python/Java Developer",
                          description: language === 'fr' ? "Création d'applications et de systèmes intelligents utilisant Python et Java." :
                                       language === 'ar' ? "إنشاء تطبيقات وأنظمة ذكية باستخدام Python و Java." :
                                       "Creation of intelligent applications and systems using Python and Java."
                        },
                        {
                          title: language === 'fr' ? "Spécialiste Big Data" :
                                 language === 'ar' ? "خبير البيانات الضخمة" :
                                 "Big Data Specialist",
                          description: language === 'fr' ? "Gestion et traitement des données massives avec les technologies Big Data." :
                                       language === 'ar' ? "إدارة ومعالجة البيانات الضخمة باستخدام تقنيات البيانات الضخمة." :
                                       "Management and processing of massive data with Big Data technologies."
                        },
                        {
                          title: language === 'fr' ? "Ingénieur Machine Learning" :
                                 language === 'ar' ? "مهندس تعلم الآلة" :
                                 "Machine Learning Engineer",
                          description: language === 'fr' ? "Conception et déploiement de modèles de machine learning pour des applications pratiques." :
                                       language === 'ar' ? "تصميم ونشر نماذج التعلم الآلي للتطبيقات العملية." :
                                       "Design and deployment of machine learning models for practical applications."
                        },
                        {
                          title: language === 'fr' ? "Spécialiste Vision par Ordinateur" :
                                 language === 'ar' ? "خبير رؤية الكمبيوتر" :
                                 "Computer Vision Specialist",
                          description: language === 'fr' ? "Développement de systèmes de vision par ordinateur pour l'analyse d'images et de vidéos." :
                                       language === 'ar' ? "تطوير أنظمة رؤية الكمبيوتر لتحليل الصور والفيديوهات." :
                                       "Development of computer vision systems for image and video analysis."
                        },
                        {
                          title: language === 'fr' ? "Expert en Traitement du Langage Naturel" :
                                 language === 'ar' ? "خبير في معالجة اللغات الطبيعية" :
                                 "Natural Language Processing Expert",
                          description: language === 'fr' ? "Création de systèmes de compréhension et de génération du langage humain." :
                                       language === 'ar' ? "إنشاء أنظمة فهم وتوليد اللغة البشرية." :
                                       "Creation of human language understanding and generation systems."
                        },
                        {
                          title: language === 'fr' ? "Data Scientist" :
                                 language === 'ar' ? "عالم البيانات" :
                                 "Data Scientist",
                          description: language === 'fr' ? "Application de techniques statistiques et d'apprentissage automatique pour l'analyse de données." :
                                       language === 'ar' ? "تطبيق التقنيات الإحصائية والتعلم الآلي لتحليل البيانات." :
                                       "Application of statistical techniques and machine learning for data analysis."
                        }
                      ].map((job, index) => (
                        <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border border-green-200">
                          <div className="flex items-start gap-4">
                            <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h5 className="font-semibold text-green-800 mb-2">{job.title}</h5>
                              <p className="text-gray-700">{job.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organisation modulaire - IAID */}
              <Card className="shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-2xl font-bold text-brown-800 flex items-center gap-3">
                    <div className="w-8 h-8 bg-brown-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">4</span>
                    </div>
                    {language === 'fr' ? 'Organisation modulaire de la filière' : 
                     language === 'ar' ? 'الهيكل المعياري للتخصص' : 
                     'Modular Program Organization'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {[
                      {
                        semester: language === 'fr' ? "Semestre 1" : language === 'ar' ? "الفصل الدراسي 1" : "Semester 1",
                        modules: [
                          language === 'fr' ? "Mathématiques 1 : Analyse numérique et Algèbre linéaire" :
                          language === 'ar' ? "الرياضيات 1: التحليل العددي والجبر الخطي" :
                          "Mathematics 1: Numerical Analysis and Linear Algebra",
                          language === 'fr' ? "Mathématique 2 : Probabilité et Statistique" :
                          language === 'ar' ? "الرياضيات 2: الاحتمالات والإحصاء" :
                          "Mathematics 2: Probability and Statistics",
                          language === 'fr' ? "Architecture des ordinateurs" :
                          language === 'ar' ? "هندسة الحاسوب" :
                          "Computer Architecture",
                          language === 'fr' ? "Système d'exploitation" :
                          language === 'ar' ? "نظام التشغيل" :
                          "Operating System",
                          language === 'fr' ? "Algorithmique et Programmation en C" :
                          language === 'ar' ? "الخوارزميات والبرمجة بلغة C" :
                          "Algorithms and C Programming",
                          language === 'fr' ? "Langues Etrangères" :
                          language === 'ar' ? "اللغات الأجنبية" :
                          "Foreign Languages",
                          language === 'fr' ? "METHODOLOGIE DE TRAVAIL UNIVERSITAIRE" :
                          language === 'ar' ? "منهجية العمل الجامعي" :
                          "UNIVERSITY WORK METHODOLOGY"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 2" : language === 'ar' ? "الفصل الدراسي 2" : "Semester 2",
                        modules: [
                          language === 'fr' ? "Machine Learning" :
                          language === 'ar' ? "التعلم الآلي" :
                          "Machine Learning",
                          language === 'fr' ? "Modélisation des SI et UML" :
                          language === 'ar' ? "نمذجة أنظمة المعلومات و UML" :
                          "IS Modeling and UML",
                          language === 'fr' ? "Bases de données" :
                          language === 'ar' ? "قواعد البيانات" :
                          "Databases",
                          language === 'fr' ? "Structures de données" :
                          language === 'ar' ? "هياكل البيانات" :
                          "Data Structures",
                          language === 'fr' ? "Programmation Orienté Objet en JAVA" :
                          language === 'ar' ? "البرمجة كائنية التوجه بلغة JAVA" :
                          "Object-Oriented Programming in JAVA",
                          language === 'fr' ? "Langues Etrangères" :
                          language === 'ar' ? "اللغات الأجنبية" :
                          "Foreign Languages",
                          language === 'fr' ? "Culture digitale" :
                          language === 'ar' ? "الثقافة الرقمية" :
                          "Digital Culture"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 3" : language === 'ar' ? "الفصل الدراسي 3" : "Semester 3",
                        modules: [
                          language === 'fr' ? "Deep learning" :
                          language === 'ar' ? "التعلم العميق" :
                          "Deep Learning",
                          language === 'fr' ? "Développement Web" :
                          language === 'ar' ? "تطوير الويب" :
                          "Web Development",
                          language === 'fr' ? "Data Mining" :
                          language === 'ar' ? "تنقيب البيانات" :
                          "Data Mining",
                          language === 'fr' ? "Réseaux et sécurité informatique" :
                          language === 'ar' ? "الشبكات والأمن السيبراني" :
                          "Networks and Cybersecurity",
                          language === 'fr' ? "Introduction au Big Data" :
                          language === 'ar' ? "مقدمة في البيانات الضخمة" :
                          "Introduction to Big Data",
                          language === 'fr' ? "Langues Etrangères (Anglais / Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية / الفرنسية)" :
                          "Foreign Languages (English / French)",
                          language === 'fr' ? "Compétences culturelles et artistiques" :
                          language === 'ar' ? "المهارات الثقافية والفنية" :
                          "Cultural and Artistic Skills"
                        ]
                      },
                      {
                        semester: language === 'fr' ? "Semestre 4" : language === 'ar' ? "الفصل الدراسي 4" : "Semester 4",
                        modules: [
                          language === 'fr' ? "Les applications de l'intelligence artificielle (TALN et Vision par ordinateur)" :
                          language === 'ar' ? "تطبيقات الذكاء الاصطناعي (معالجة اللغات الطبيعية ورؤية الكمبيوتر)" :
                          "Applications of Artificial Intelligence (NLP and Computer Vision)",
                          language === 'fr' ? "Entrepreneuriat et Gestion de projets agiles" :
                          language === 'ar' ? "ريادة الأعمال وإدارة المشاريع الرشيقة" :
                          "Entrepreneurship and Agile Project Management",
                          language === 'fr' ? "Droits des entreprises" :
                          language === 'ar' ? "قانون الشركات" :
                          "Business Law",
                          language === 'fr' ? "Langues Etrangères (Anglais, Français)" :
                          language === 'ar' ? "اللغات الأجنبية (الإنجليزية، الفرنسية)" :
                          "Foreign Languages (English, French)",
                          language === 'fr' ? "Développement personnel" :
                          language === 'ar' ? "التطور الشخصي" :
                          "Personal Development",
                          language === 'fr' ? "Stage technique" :
                          language === 'ar' ? "التدريب التقني" :
                          "Technical Internship",
                          language === 'fr' ? "Projet de fin d'études (PFE)" :
                          language === 'ar' ? "مشروع نهاية الدراسات (PFE)" :
                          "End of Studies Project (PFE)"
                        ]
                      }
                    ].map((sem, semIndex) => (
                      <div key={semIndex} className="bg-gradient-to-r from-gray-50 to-brown-50 rounded-lg overflow-hidden">
                        <div className="bg-brown-600 text-white p-4">
                          <h3 className="text-xl font-bold">{sem.semester}</h3>
                        </div>
                        <div className="p-6">
                          <div className="grid md:grid-cols-1 gap-3">
                            {sem.modules.map((module, modIndex) => (
                              <div key={modIndex} className="flex items-start gap-3 p-3 bg-white rounded border border-brown-200">
                                <div className="w-6 h-6 bg-brown-100 text-brown-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                  {modIndex + 1}
                                </div>
                                <span className="text-gray-700 text-sm">{module}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : null}
        </div>
      </section>
    </div>
  );
};

export default MajorDetail;
