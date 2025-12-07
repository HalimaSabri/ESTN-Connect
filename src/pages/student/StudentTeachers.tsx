import { StudentHeader } from "@/components/StudentHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { User, Mail, Phone, Clock, BookOpen, MapPin, Star } from "lucide-react";

interface Professor {
  id: string;
  name: string;
  email: string;
  phone?: string;
  title: string;
  department: string;
  modules: {
    name: string;
    type: string;
    coefficient: number;
  }[];
  officeHours: {
    day: string;
    time: string;
    location: string;
  }[];
  photo: string;
  rating: number;
  bio: string;
  research?: string[];
}

const StudentTeachers = () => {
  const { language, t } = useLanguage();
  const [selectedProfessor, setSelectedProfessor] = useState<string | null>(null);

  // Sample professors data for DAWM (Développement d'Applications Web & Mobile) major
  const professorsData: Professor[] = [
    {
      id: '1',
      name: 'Dr. Mohammed Alami',
      email: 'm.alami@estn.ma',
      phone: '+212 6 12 34 56 78',
      title: language === 'fr' ? 'Professeur d\'Informatique' : language === 'ar' ? 'أستاذ علوم الحاسوب' : 'Computer Science Professor',
      department: language === 'fr' ? 'Département Informatique' : language === 'ar' ? 'قسم علوم الحاسوب' : 'Computer Science Department',
      modules: [
        { name: language === 'fr' ? 'Développement Web Frontend' : language === 'ar' ? 'تطوير الواجهة الأمامية' : 'Frontend Web Development', type: 'Cours + TP', coefficient: 3 },
        { name: language === 'fr' ? 'Projet Intégré' : language === 'ar' ? 'مشروع متكامل' : 'Integrated Project', type: 'TP', coefficient: 2 }
      ],
      officeHours: [
        { day: language === 'fr' ? 'Lundi' : language === 'ar' ? 'الإثنين' : 'Monday', time: '14:00 - 16:00', location: 'Bureau A203' },
        { day: language === 'fr' ? 'Mercredi' : language === 'ar' ? 'الأربعاء' : 'Wednesday', time: '10:00 - 12:00', location: 'Bureau A203' }
      ],
      photo: '/uploads/professors/alami.jpg',
      rating: 4.8,
      bio: language === 'fr'
        ? 'Spécialiste en développement web et applications mobiles avec plus de 15 ans d\'expérience dans l\'industrie. Expert en React.js, TypeScript et architectures modernes.'
        : language === 'ar'
        ? 'خبير في تطوير الويب وتطبيقات الموبايل مع أكثر من 15 عامًا من الخبرة في الصناعة. متخصص في React.js و TypeScript والهياكل الحديثة.'
        : 'Specialist in web development and mobile applications with over 15 years of industry experience. Expert in React.js, TypeScript and modern architectures.',
      research: [
        'Web Performance Optimization',
        'Progressive Web Apps',
        'TypeScript Best Practices'
      ]
    },
    {
      id: '2',
      name: 'Mme. Fatima Zahra',
      email: 'f.zahra@estn.ma',
      phone: '+212 6 23 45 67 89',
      title: language === 'fr' ? 'Professeure Associée' : language === 'ar' ? 'أستاذة مساعدة' : 'Associate Professor',
      department: language === 'fr' ? 'Département Informatique' : language === 'ar' ? 'قسم علوم الحاسوب' : 'Computer Science Department',
      modules: [
        { name: language === 'fr' ? 'Frameworks JavaScript' : language === 'ar' ? 'أطر عمل جافا سكريبت' : 'JavaScript Frameworks', type: 'Cours + TP', coefficient: 2 },
        { name: language === 'fr' ? 'UI/UX Design' : language === 'ar' ? 'تصميم واجهة المستخدم' : 'UI/UX Design', type: 'TD', coefficient: 2 }
      ],
      officeHours: [
        { day: language === 'fr' ? 'Mardi' : language === 'ar' ? 'الثلاثاء' : 'Tuesday', time: '09:00 - 11:00', location: 'Bureau B105' },
        { day: language === 'fr' ? 'Jeudi' : language === 'ar' ? 'الخميس' : 'Thursday', time: '14:00 - 16:00', location: 'Bureau B105' }
      ],
      photo: '/uploads/professors/zahra.jpg',
      rating: 4.9,
      bio: language === 'fr'
        ? 'Expert en frameworks JavaScript modernes et design d\'interface. Passionnée par l\'expérience utilisateur et les meilleures pratiques de développement.'
        : language === 'ar'
        ? 'خبيرة في أطر عمل جافا سكريبت الحديثة وتصميم الواجهات. شغوفة بتجربة المستخدم وأفضل ممارسات التطوير.'
        : 'Expert in modern JavaScript frameworks and interface design. Passionate about user experience and development best practices.',
      research: [
        'Vue.js Performance',
        'Component Architecture',
        'User Experience Design'
      ]
    },
    {
      id: '3',
      name: 'Dr. Youssef Amrani',
      email: 'y.amrani@estn.ma',
      phone: '+212 6 34 56 78 90',
      title: language === 'fr' ? 'Professeur de Bases de Données' : language === 'ar' ? 'أستاذ قواعد البيانات' : 'Database Professor',
      department: language === 'fr' ? 'Département Informatique' : language === 'ar' ? 'قسم علوم الحاسوب' : 'Computer Science Department',
      modules: [
        { name: language === 'fr' ? 'Bases de Données' : language === 'ar' ? 'قواعد البيانات' : 'Databases', type: 'Cours + TP', coefficient: 3 },
        { name: language === 'fr' ? 'API et Services Web' : language === 'ar' ? 'واجهات برمجة التطبيقات والخدمات' : 'API and Web Services', type: 'TP', coefficient: 2 }
      ],
      officeHours: [
        { day: language === 'fr' ? 'Lundi' : language === 'ar' ? 'الإثنين' : 'Monday', time: '10:00 - 12:00', location: 'Bureau C201' },
        { day: language === 'fr' ? 'Vendredi' : language === 'ar' ? 'الجمعة' : 'Friday', time: '14:00 - 16:00', location: 'Bureau C201' }
      ],
      photo: '/uploads/professors/amrani.jpg',
      rating: 4.7,
      bio: language === 'fr'
        ? 'Spécialiste en bases de données relationnelles et NoSQL. Expert en optimisation de requêtes et conception d\'architectures de données scalables.'
        : language === 'ar'
        ? 'خبير في قواعد البيانات العلائقية و NoSQL. متخصص في تحسين الاستعلامات وتصميم هياكل البيانات القابلة للتطوير.'
        : 'Specialist in relational and NoSQL databases. Expert in query optimization and scalable data architecture design.',
      research: [
        'Database Optimization',
        'NoSQL Scalability',
        'Data Modeling'
      ]
    },
    {
      id: '4',
      name: 'Mr. Kamal Saidi',
      email: 'k.saidi@estn.ma',
      phone: '+212 6 45 67 89 01',
      title: language === 'fr' ? 'Professeur de Développement Mobile' : language === 'ar' ? 'أستاذ تطوير الموبايل' : 'Mobile Development Professor',
      department: language === 'fr' ? 'Département Informatique' : language === 'ar' ? 'قسم علوم الحاسوب' : 'Computer Science Department',
      modules: [
        { name: language === 'fr' ? 'Développement Mobile' : language === 'ar' ? 'تطوير الموبايل' : 'Mobile Development', type: 'TP', coefficient: 2 }
      ],
      officeHours: [
        { day: language === 'fr' ? 'Mardi' : language === 'ar' ? 'الثلاثاء' : 'Tuesday', time: '14:00 - 16:00', location: 'Bureau D102' },
        { day: language === 'fr' ? 'Jeudi' : language === 'ar' ? 'الخميس' : 'Thursday', time: '10:00 - 12:00', location: 'Bureau D102' }
      ],
      photo: '/uploads/professors/saidi.jpg',
      rating: 4.6,
      bio: language === 'fr'
        ? 'Développeur mobile expérimenté avec expertise en React Native et Flutter. Spécialisé dans les applications cross-platform et les performances mobiles.'
        : language === 'ar'
        ? 'مطور موبايل محترف مع خبرة في React Native و Flutter. متخصص في التطبيقات عبر المنصات وأداء الموبايل.'
        : 'Experienced mobile developer with expertise in React Native and Flutter. Specialized in cross-platform applications and mobile performance.',
      research: [
        'Mobile Performance',
        'Cross-Platform Development',
        'Mobile Security'
      ]
    },
    {
      id: '5',
      name: 'Mme. Sara Bennani',
      email: 's.bennani@estn.ma',
      phone: '+212 6 56 78 90 12',
      title: language === 'fr' ? 'Professeure de Design' : language === 'ar' ? 'أستاذة التصميم' : 'Design Professor',
      department: language === 'fr' ? 'Département Design' : language === 'ar' ? 'قسم التصميم' : 'Design Department',
      modules: [
        { name: language === 'fr' ? 'UI/UX Design' : language === 'ar' ? 'تصميم واجهة المستخدم' : 'UI/UX Design', type: 'TD + TP', coefficient: 2 }
      ],
      officeHours: [
        { day: language === 'fr' ? 'Mercredi' : language === 'ar' ? 'الأربعاء' : 'Wednesday', time: '14:00 - 16:00', location: 'Bureau E205' },
        { day: language === 'fr' ? 'Vendredi' : language === 'ar' ? 'الجمعة' : 'Friday', time: '09:00 - 11:00', location: 'Bureau E205' }
      ],
      photo: '/uploads/professors/bennani.jpg',
      rating: 4.9,
      bio: language === 'fr'
        ? 'Designer UX/UI avec une passion pour l\'ergonomie et l\'esthétique des interfaces. Experte en Figma, Adobe XD et prototypage interactif.'
        : language === 'ar'
        ? 'مصممة UX/UI مع شغف بسهولة الاستخدام وجماليات الواجهات. خبيرة في Figma و Adobe XD والنمذجة التفاعلية.'
        : 'UX/UI designer with a passion for interface ergonomics and aesthetics. Expert in Figma, Adobe XD and interactive prototyping.',
      research: [
        'User Experience Design',
        'Interface Prototyping',
        'Design Systems'
      ]
    },
    {
      id: '6',
      name: 'Dr. Hassan El Fari',
      email: 'h.elfari@estn.ma',
      phone: '+212 6 67 89 01 23',
      title: language === 'fr' ? 'Professeur d\'Architecture Logicielle' : language === 'ar' ? 'أستاذ هندسة البرمجيات' : 'Software Architecture Professor',
      department: language === 'fr' ? 'Département Informatique' : language === 'ar' ? 'قسم علوم الحاسوب' : 'Computer Science Department',
      modules: [
        { name: language === 'fr' ? 'API et Services Web' : language === 'ar' ? 'واجهات برمجة التطبيقات والخدمات' : 'API and Web Services', type: 'Cours', coefficient: 2 }
      ],
      officeHours: [
        { day: language === 'fr' ? 'Lundi' : language === 'ar' ? 'الإثنين' : 'Monday', time: '16:00 - 18:00', location: 'Bureau F103' },
        { day: language === 'fr' ? 'Mercredi' : language === 'ar' ? 'الأربعاء' : 'Wednesday', time: '08:00 - 10:00', location: 'Bureau F103' }
      ],
      photo: '/uploads/professors/elfari.jpg',
      rating: 4.5,
      bio: language === 'fr'
        ? 'Architecte logiciel spécialisé en microservices et APIs RESTful. Expert en Node.js, Express et conception de systèmes distribués.'
        : language === 'ar'
        ? 'مهندس برمجيات متخصص في الخدمات المصغرة و RESTful APIs. خبير في Node.js و Express وتصميم الأنظمة الموزعة.'
        : 'Software architect specialized in microservices and RESTful APIs. Expert in Node.js, Express and distributed systems design.',
      research: [
        'Microservices Architecture',
        'API Design Patterns',
        'Distributed Systems'
      ]
    }
  ];

  const handleEmailProfessor = (email: string) => {
    window.location.href = `mailto:${email}`;
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= Math.floor(rating)
                ? 'text-yellow-400 fill-current'
                : star <= rating
                ? 'text-yellow-400 fill-current opacity-50'
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="text-sm text-gray-600 ml-1">({rating})</span>
      </div>
    );
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <StudentHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {t('professors')}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Professors Grid */}
          <div className="grid gap-6">
            {professorsData.map((professor) => (
              <Card key={professor.id} className="shadow-lg border-brown-200 overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    {/* Professor Photo and Basic Info */}
                    <div className="md:w-1/3 bg-gradient-to-br from-brown-50 to-brown-100 p-6">
                      <div className="text-center">
                        <div className="w-32 h-32 mx-auto mb-4 bg-brown-200 rounded-full flex items-center justify-center">
                          <User className="w-16 h-16 text-brown-600" />
                        </div>
                        <h3 className="text-xl font-bold text-brown-800 mb-1">{professor.name}</h3>
                        <p className="text-sm text-gray-600 mb-3">{professor.title}</p>
                        <p className="text-sm text-gray-700 mb-4">{professor.department}</p>
                        
                        {/* Rating */}
                        <div className="flex justify-center mb-4">
                          {renderStars(professor.rating)}
                        </div>
                        
                        {/* Contact Buttons */}
                        <div className="space-y-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEmailProfessor(professor.email)}
                            className="w-full flex items-center gap-2"
                          >
                            <Mail className="w-4 h-4" />
                            {language === 'fr' ? 'Envoyer un email' : language === 'ar' ? 'إرسال بريد إلكتروني' : 'Send Email'}
                          </Button>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedProfessor(selectedProfessor === professor.id ? null : professor.id)}
                            className="w-full"
                          >
                            {selectedProfessor === professor.id
                              ? (language === 'fr' ? 'Moins de détails' : language === 'ar' ? 'تفاصيل أقل' : 'Less Details')
                              : (language === 'fr' ? 'Voir le profil' : language === 'ar' ? 'عرض الملف الشخصي' : 'View Profile')
                            }
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    {/* Professor Details */}
                    <div className="md:w-2/3 p-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Contact Information */}
                        <div>
                          <h4 className="font-semibold text-lg mb-3 text-brown-800">
                            {language === 'fr' ? 'Contact' : language === 'ar' ? 'التواصل' : 'Contact'}
                          </h4>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Mail className="w-4 h-4 text-gray-600" />
                              <span className="text-sm">{professor.email}</span>
                            </div>
                            {professor.phone && (
                              <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4 text-gray-600" />
                                <span className="text-sm">{professor.phone}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        {/* Modules Taught */}
                        <div>
                          <h4 className="font-semibold text-lg mb-3 text-brown-800">
                            {language === 'fr' ? 'Modules enseignés' : language === 'ar' ? 'الوحدات التي يتم تدريسها' : 'Modules Taught'}
                          </h4>
                          <div className="space-y-2">
                            {professor.modules.map((module, index) => (
                              <div key={index} className="flex items-center justify-between">
                                <span className="text-sm font-medium">{module.name}</span>
                                <span className="text-xs text-gray-600">
                                  {module.type} (Coef: {module.coefficient})
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      {/* Office Hours */}
                      <div className="mt-6">
                        <h4 className="font-semibold text-lg mb-3 text-brown-800 flex items-center gap-2">
                          <Clock className="w-5 h-5" />
                          {language === 'fr' ? 'Heures de réception' : language === 'ar' ? 'ساعات الاستقبال' : 'Office Hours'}
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {professor.officeHours.map((hour, index) => (
                            <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                              <Clock className="w-4 h-4 text-gray-600" />
                              <div>
                                <p className="text-sm font-medium">{hour.day}</p>
                                <p className="text-xs text-gray-600">{hour.time}</p>
                                <p className="text-xs text-gray-600 flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {hour.location}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Extended Details */}
                      {selectedProfessor === professor.id && (
                        <div className="mt-6 pt-6 border-t border-gray-200">
                          {/* Bio */}
                          <div className="mb-6">
                            <h4 className="font-semibold text-lg mb-3 text-brown-800">
                              {language === 'fr' ? 'Biographie' : language === 'ar' ? 'السيرة الذاتية' : 'Biography'}
                            </h4>
                            <p className="text-sm text-gray-700 leading-relaxed">{professor.bio}</p>
                          </div>
                          
                          {/* Research Interests */}
                          {professor.research && professor.research.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-lg mb-3 text-brown-800">
                                {language === 'fr' ? 'Centres d\'intérêt' : language === 'ar' ? 'مجالات الاهتمام' : 'Research Interests'}
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {professor.research.map((interest, index) => (
                                  <span
                                    key={index}
                                    className="px-3 py-1 bg-brown-100 text-brown-700 rounded-full text-sm"
                                  >
                                    {interest}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentTeachers;