import { StudentHeader } from "@/components/StudentHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BookOpen, Download, User, Calendar, FileText, Award, Clock } from "lucide-react";

interface Module {
  id: string;
  name: string;
  description: string;
  professor: string;
  coefficient: number;
  credits: number;
  hours: {
    cours: number;
    td: number;
    tp: number;
  };
  pdfSupports: {
    title: string;
    uploadDate: string;
    size: string;
  }[];
  exams: {
    type: string;
    date: string;
    duration: string;
    room: string;
  }[];
  color: string;
}

const StudentCourses = () => {
  const { language, t } = useLanguage();
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  // Sample modules data for DAWM (Développement d'Applications Web & Mobile) major
  const modulesData: Module[] = [
    {
      id: '1',
      name: language === 'fr' ? 'Développement Web Frontend' : language === 'ar' ? 'تطوير الواجهة الأمامية' : 'Frontend Web Development',
      description: language === 'fr' 
        ? 'Maîtrise des technologies modernes de développement frontend incluant HTML5, CSS3, JavaScript ES6+, React.js et TypeScript.' 
        : language === 'ar' 
        ? 'إتقان تقنيات التطوير الحديثة للواجهة الأمامية بما في ذلك HTML5 و CSS3 و JavaScript ES6+ و React.js و TypeScript.'
        : 'Mastering modern frontend development technologies including HTML5, CSS3, JavaScript ES6+, React.js and TypeScript.',
      professor: 'Dr. Mohammed Alami',
      coefficient: 3,
      credits: 6,
      hours: { cours: 24, td: 12, tp: 24 },
      pdfSupports: [
        { title: language === 'fr' ? 'Cours HTML5 & CSS3' : language === 'ar' ? 'محاضرة HTML5 و CSS3' : 'HTML5 & CSS3 Lecture', uploadDate: '15/09/2024', size: '2.5 MB' },
        { title: language === 'fr' ? 'Exercices JavaScript' : language === 'ar' ? 'تمارين جافا سكريبت' : 'JavaScript Exercises', uploadDate: '22/09/2024', size: '1.8 MB' },
        { title: language === 'fr' ? 'React.js Guide Complet' : language === 'ar' ? 'دليل React.js الشامل' : 'Complete React.js Guide', uploadDate: '29/09/2024', size: '4.2 MB' }
      ],
      exams: [
        { type: 'CC', date: '15/10/2024', duration: '2h', room: 'Salle A101' },
        { type: language === 'fr' ? 'Examen Final' : language === 'ar' ? 'الامتحان النهائي' : 'Final Exam', date: '15/01/2025', duration: '3h', room: 'Amphi B' }
      ],
      color: 'bg-blue-50 border-blue-200'
    },
    {
      id: '2',
      name: language === 'fr' ? 'Frameworks JavaScript' : language === 'ar' ? 'أطر عمل جافا سكريبت' : 'JavaScript Frameworks',
      description: language === 'fr'
        ? 'Étude approfondie des frameworks JavaScript modernes: Vue.js, Angular, et Next.js avec focus sur les applications SPA.'
        : language === 'ar'
        ? 'دراسة معمقة لأطر عمل جافا سكريبت الحديثة: Vue.js و Angular و Next.js مع التركيز على تطبيقات SPA.'
        : 'In-depth study of modern JavaScript frameworks: Vue.js, Angular, and Next.js with focus on SPA applications.',
      professor: 'Mme. Fatima Zahra',
      coefficient: 2,
      credits: 4,
      hours: { cours: 16, td: 8, tp: 16 },
      pdfSupports: [
        { title: language === 'fr' ? 'Vue.js Documentation' : language === 'ar' ? 'توثيق Vue.js' : 'Vue.js Documentation', uploadDate: '20/09/2024', size: '3.1 MB' },
        { title: language === 'fr' ? 'Angular Tutorial' : language === 'ar' ? 'درس Angular' : 'Angular Tutorial', uploadDate: '27/09/2024', size: '2.8 MB' }
      ],
      exams: [
        { type: 'TP', date: '20/10/2024', duration: '2h', room: 'Lab B203' },
        { type: language === 'fr' ? 'Examen Final' : language === 'ar' ? 'الامتحان النهائي' : 'Final Exam', date: '20/01/2025', duration: '2h', room: 'Salle C105' }
      ],
      color: 'bg-green-50 border-green-200'
    },
    {
      id: '3',
      name: language === 'fr' ? 'Bases de Données' : language === 'ar' ? 'قواعد البيانات' : 'Databases',
      description: language === 'fr'
        ? 'Conception et administration de bases de données relationnelles et NoSQL avec MySQL, PostgreSQL et MongoDB.'
        : language === 'ar'
        ? 'تصميم وإدارة قواعد البيانات العلائقية و NoSQL مع MySQL و PostgreSQL و MongoDB.'
        : 'Design and administration of relational and NoSQL databases with MySQL, PostgreSQL and MongoDB.',
      professor: 'Dr. Youssef Amrani',
      coefficient: 3,
      credits: 6,
      hours: { cours: 24, td: 12, tp: 24 },
      pdfSupports: [
        { title: language === 'fr' ? 'Modélisation Entité-Association' : language === 'ar' ? 'نمذجة الكيان-ارتباط' : 'Entity-Relationship Modeling', uploadDate: '18/09/2024', size: '2.2 MB' },
        { title: language === 'fr' ? 'SQL Avancé' : language === 'ar' ? 'SQL المتقدم' : 'Advanced SQL', uploadDate: '25/09/2024', size: '1.9 MB' },
        { title: language === 'fr' ? 'NoSQL avec MongoDB' : language === 'ar' ? 'NoSQL مع MongoDB' : 'NoSQL with MongoDB', uploadDate: '02/10/2024', size: '2.7 MB' }
      ],
      exams: [
        { type: 'CC', date: '25/10/2024', duration: '2h', room: 'Salle D201' },
        { type: language === 'fr' ? 'Examen Final' : language === 'ar' ? 'الامتحان النهائي' : 'Final Exam', date: '25/01/2025', duration: '3h', room: 'Amphi A' }
      ],
      color: 'bg-purple-50 border-purple-200'
    },
    {
      id: '4',
      name: language === 'fr' ? 'Développement Mobile' : language === 'ar' ? 'تطوير الموبايل' : 'Mobile Development',
      description: language === 'fr'
        ? 'Développement d\'applications mobiles natives et hybrides avec React Native, Flutter et Kotlin.'
        : language === 'ar'
        ? 'تطوير تطبيقات الموبايل الأصلية والهجينة مع React Native و Flutter و Kotlin.'
        : 'Development of native and hybrid mobile applications with React Native, Flutter and Kotlin.',
      professor: 'Mr. Kamal Saidi',
      coefficient: 2,
      credits: 4,
      hours: { cours: 16, td: 8, tp: 16 },
      pdfSupports: [
        { title: language === 'fr' ? 'React Native Guide' : language === 'ar' ? 'دليل React Native' : 'React Native Guide', uploadDate: '23/09/2024', size: '3.5 MB' },
        { title: language === 'fr' ? 'Flutter Documentation' : language === 'ar' ? 'توثيق Flutter' : 'Flutter Documentation', uploadDate: '30/09/2024', size: '4.1 MB' }
      ],
      exams: [
        { type: 'TP', date: '30/10/2024', duration: '3h', room: 'Lab D202' },
        { type: language === 'fr' ? 'Examen Final' : language === 'ar' ? 'الامتحان النهائي' : 'Final Exam', date: '30/01/2025', duration: '2h', room: 'Salle E102' }
      ],
      color: 'bg-orange-50 border-orange-200'
    },
    {
      id: '5',
      name: language === 'fr' ? 'UI/UX Design' : language === 'ar' ? 'تصميم واجهة المستخدم' : 'UI/UX Design',
      description: language === 'fr'
        ? 'Principes de design d\'interface utilisateur et expérience utilisateur avec Figma, Adobe XD et prototypage.'
        : language === 'ar'
        ? 'مبادئ تصميم واجهة المستخدم وتجربة المستخدم مع Figma و Adobe XD والنمذجة الأولية.'
        : 'User interface and user experience design principles with Figma, Adobe XD and prototyping.',
      professor: 'Mme. Sara Bennani',
      coefficient: 2,
      credits: 4,
      hours: { cours: 16, td: 16, tp: 8 },
      pdfSupports: [
        { title: language === 'fr' ? 'Principes du Design' : language === 'ar' ? 'مبادئ التصميم' : 'Design Principles', uploadDate: '19/09/2024', size: '5.2 MB' },
        { title: language === 'fr' ? 'Figma Tutorial' : language === 'ar' ? 'درس Figma' : 'Figma Tutorial', uploadDate: '26/09/2024', size: '2.3 MB' }
      ],
      exams: [
        { type: 'TD', date: '05/11/2024', duration: '2h', room: 'Salle A103' },
        { type: language === 'fr' ? 'Examen Final' : language === 'ar' ? 'الامتحان النهائي' : 'Final Exam', date: '05/02/2025', duration: '2h', room: 'Amphi C' }
      ],
      color: 'bg-pink-50 border-pink-200'
    },
    {
      id: '6',
      name: language === 'fr' ? 'API et Services Web' : language === 'ar' ? 'واجهات برمجة التطبيقات والخدمات' : 'API and Web Services',
      description: language === 'fr'
        ? 'Conception et développement d\'API RESTful, GraphQL et microservices avec Node.js et Express.'
        : language === 'ar'
        ? 'تصميم وتطوير RESTful API و GraphQL والخدمات المصغرة مع Node.js و Express.'
        : 'Design and development of RESTful APIs, GraphQL and microservices with Node.js and Express.',
      professor: 'Dr. Hassan El Fari',
      coefficient: 2,
      credits: 4,
      hours: { cours: 16, td: 8, tp: 16 },
      pdfSupports: [
        { title: language === 'fr' ? 'REST API Design' : language === 'ar' ? 'تصميم REST API' : 'REST API Design', uploadDate: '21/09/2024', size: '2.8 MB' },
        { title: language === 'fr' ? 'Node.js Guide' : language === 'ar' ? 'دليل Node.js' : 'Node.js Guide', uploadDate: '28/09/2024', size: '3.3 MB' }
      ],
      exams: [
        { type: 'TP', date: '10/11/2024', duration: '2h', room: 'Lab B204' },
        { type: language === 'fr' ? 'Examen Final' : language === 'ar' ? 'الامتحان النهائي' : 'Final Exam', date: '10/02/2025', duration: '2h', room: 'Salle C106' }
      ],
      color: 'bg-teal-50 border-teal-200'
    }
  ];

  const handleDownloadPDF = (moduleTitle: string) => {
    // In a real app, this would download the specific PDF
    alert(language === 'fr' ? `Téléchargement de ${moduleTitle}...` :
          language === 'ar' ? `جاري تحميل ${moduleTitle}...` :
          `Downloading ${moduleTitle}...`);
  };

  const totalHours = modulesData.reduce((acc, module) => {
    return acc + module.hours.cours + module.hours.td + module.hours.tp;
  }, 0);

  const totalCredits = modulesData.reduce((acc, module) => acc + module.credits, 0);

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <StudentHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {t('courses')}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Summary Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-8 h-8 text-brown-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Total Modules' : language === 'ar' ? 'إجمالي الوحدات' : 'Total Modules'}</p>
                    <p className="text-2xl font-bold text-brown-800">{modulesData.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Clock className="w-8 h-8 text-brown-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Heures Totales' : language === 'ar' ? 'إجمالي الساعات' : 'Total Hours'}</p>
                    <p className="text-2xl font-bold text-brown-800">{totalHours}h</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Award className="w-8 h-8 text-brown-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Crédits Totals' : language === 'ar' ? 'إجمالي الاعتمادات' : 'Total Credits'}</p>
                    <p className="text-2xl font-bold text-brown-800">{totalCredits}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Modules Grid */}
          <div className="grid gap-6">
            {modulesData.map((module) => (
              <Card key={module.id} className={`shadow-lg border-2 ${module.color} ${selectedModule === module.id ? 'ring-2 ring-brown-400' : ''}`}>
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-2xl font-bold text-brown-800 mb-2">
                        {module.name}
                      </CardTitle>
                      <p className="text-gray-700 mb-3">{module.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>{module.professor}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className="w-4 h-4" />
                          <span>{language === 'fr' ? 'Coefficient' : language === 'ar' ? 'معامل' : 'Coefficient'}: {module.coefficient}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4" />
                          <span>{module.credits} {language === 'fr' ? 'crédits' : language === 'ar' ? 'اعتمادات' : 'credits'}</span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => setSelectedModule(selectedModule === module.id ? null : module.id)}
                      className="ml-4"
                    >
                      {selectedModule === module.id 
                        ? (language === 'fr' ? 'Moins de détails' : language === 'ar' ? 'تفاصيل أقل' : 'Less Details')
                        : (language === 'fr' ? 'Plus de détails' : language === 'ar' ? 'المزيد من التفاصيل' : 'More Details')
                      }
                    </Button>
                  </div>
                </CardHeader>
                
                {selectedModule === module.id && (
                  <CardContent className="pt-0 border-t">
                    <div className="grid md:grid-cols-2 gap-6 mt-4">
                      {/* Hours Breakdown */}
                      <div>
                        <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                          <Clock className="w-5 h-5" />
                          {language === 'fr' ? 'Répartition des heures' : language === 'ar' ? 'توزيع الساعات' : 'Hours Breakdown'}
                        </h3>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span>{language === 'fr' ? 'Cours magistraux' : language === 'ar' ? 'المحاضرات' : 'Lectures'}:</span>
                            <span className="font-semibold">{module.hours.cours}h</span>
                          </div>
                          <div className="flex justify-between">
                            <span>TD:</span>
                            <span className="font-semibold">{module.hours.td}h</span>
                          </div>
                          <div className="flex justify-between">
                            <span>TP:</span>
                            <span className="font-semibold">{module.hours.tp}h</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Exam Planning */}
                      <div>
                        <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                          <Calendar className="w-5 h-5" />
                          {language === 'fr' ? 'Planning des examens' : language === 'ar' ? 'جدولة الامتحانات' : 'Exam Planning'}
                        </h3>
                        <div className="space-y-2">
                          {module.exams.map((exam, index) => (
                            <div key={index} className="flex justify-between items-center">
                              <span className="font-medium">{exam.type}</span>
                              <span className="text-sm text-gray-600">
                                {exam.date} - {exam.duration} - {exam.room}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    {/* PDF Supports */}
                    <div className="mt-6">
                      <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        {language === 'fr' ? 'Supports PDF' : language === 'ar' ? 'ملفات PDF الداعمة' : 'PDF Supports'}
                      </h3>
                      <div className="space-y-2">
                        {module.pdfSupports.map((pdf, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <FileText className="w-5 h-5 text-gray-600" />
                              <div>
                                <p className="font-medium">{pdf.title}</p>
                                <p className="text-sm text-gray-600">
                                  {language === 'fr' ? 'Ajouté le' : language === 'ar' ? 'أضيف في' : 'Added'} {pdf.uploadDate} - {pdf.size}
                                </p>
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDownloadPDF(pdf.title)}
                              className="flex items-center gap-2"
                            >
                              <Download className="w-4 h-4" />
                              {language === 'fr' ? 'Télécharger' : language === 'ar' ? 'تحميل' : 'Download'}
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentCourses;