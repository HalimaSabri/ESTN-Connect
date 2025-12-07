import { ProfesseurHeader } from "@/components/ProfesseurHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Users, Mail, Phone, BookOpen, AlertCircle, Search } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  identifier: string;
  email: string;
  phone?: string;
  absences: number;
  averageGrade: number;
  level: string;
  filiere: string;
}

interface Module {
  id: string;
  name: string;
  code: string;
  level: string;
  filiere: string;
  type: string;
  coefficient: number;
  students: Student[];
}

const ProfesseurStudents = () => {
  const { language, t } = useLanguage();
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Sample modules data
  const modulesData: Module[] = [
    {
      id: '1',
      name: language === 'fr' ? 'Programmation Web' : language === 'ar' ? 'برمجة الويب' : 'Web Programming',
      code: 'PW101',
      level: language === 'fr' ? '2ème année' : language === 'ar' ? 'السنة الثانية' : '2nd year',
      filiere: 'DAWM',
      type: language === 'fr' ? 'Cours + TP' : language === 'ar' ? 'درس + عمل تطبيقي' : 'Lecture + Lab',
      coefficient: 3,
      students: [
        {
          id: '1',
          name: 'Ahmed Bennani',
          identifier: 'DAWM2022001',
          email: 'ahmed.bennani@estn.ma',
          phone: '+212 6 12 34 56 78',
          absences: 2,
          averageGrade: 15.5,
          level: language === 'fr' ? '2ème année' : language === 'ar' ? 'السنة الثانية' : '2nd year',
          filiere: 'DAWM'
        },
        {
          id: '2',
          name: 'Fatima Zahra Alami',
          identifier: 'DAWM2022002',
          email: 'fatima.alami@estn.ma',
          phone: '+212 6 23 45 67 89',
          absences: 0,
          averageGrade: 17.2,
          level: language === 'fr' ? '2ème année' : language === 'ar' ? 'السنة الثانية' : '2nd year',
          filiere: 'DAWM'
        },
        {
          id: '3',
          name: 'Mohammed Saidi',
          identifier: 'DAWM2022003',
          email: 'mohammed.saidi@estn.ma',
          absences: 1,
          averageGrade: 14.8,
          level: language === 'fr' ? '2ème année' : language === 'ar' ? 'السنة الثانية' : '2nd year',
          filiere: 'DAWM'
        },
        {
          id: '4',
          name: 'Aicha El Fari',
          identifier: 'DAWM2022004',
          email: 'aicha.elfari@estn.ma',
          phone: '+212 6 34 56 78 90',
          absences: 3,
          averageGrade: 13.5,
          level: language === 'fr' ? '2ème année' : language === 'ar' ? 'السنة الثانية' : '2nd year',
          filiere: 'DAWM'
        }
      ]
    },
    {
      id: '2',
      name: language === 'fr' ? 'Bases de Données' : language === 'ar' ? 'قواعد البيانات' : 'Databases',
      code: 'BD201',
      level: language === 'fr' ? '1ère année' : language === 'ar' ? 'السنة الأولى' : '1st year',
      filiere: 'DAWM',
      type: language === 'fr' ? 'Cours + TP' : language === 'ar' ? 'درس + عمل تطبيقي' : 'Lecture + Lab',
      coefficient: 3,
      students: [
        {
          id: '5',
          name: 'Youssef Amrani',
          identifier: 'DAWM2021001',
          email: 'youssef.amrani@estn.ma',
          phone: '+212 6 45 67 89 01',
          absences: 1,
          averageGrade: 16.3,
          level: language === 'fr' ? '1ère année' : language === 'ar' ? 'السنة الأولى' : '1st year',
          filiere: 'DAWM'
        },
        {
          id: '6',
          name: 'Sara Kamali',
          identifier: 'DAWM2021002',
          email: 'sara.kamali@estn.ma',
          absences: 0,
          averageGrade: 18.1,
          level: language === 'fr' ? '1ère année' : language === 'ar' ? 'السنة الأولى' : '1st year',
          filiere: 'DAWM'
        },
        {
          id: '7',
          name: 'Omar Zahraoui',
          identifier: 'DAWM2021003',
          email: 'omar.zahraoui@estn.ma',
          phone: '+212 6 56 78 90 12',
          absences: 2,
          averageGrade: 15.7,
          level: language === 'fr' ? '1ère année' : language === 'ar' ? 'السنة الأولى' : '1st year',
          filiere: 'DAWM'
        }
      ]
    },
    {
      id: '3',
      name: language === 'fr' ? 'Réseaux' : language === 'ar' ? 'الشبكات' : 'Networks',
      code: 'RS301',
      level: language === 'fr' ? '3ème année' : language === 'ar' ? 'السنة الثالثة' : '3rd year',
      filiere: 'DAWM',
      type: language === 'fr' ? 'Cours' : language === 'ar' ? 'درس' : 'Lecture',
      coefficient: 2,
      students: [
        {
          id: '8',
          name: 'Hassan Bennani',
          identifier: 'DAWM2020001',
          email: 'hassan.bennani@estn.ma',
          phone: '+212 6 67 89 01 23',
          absences: 0,
          averageGrade: 17.8,
          level: language === 'fr' ? '3ème année' : language === 'ar' ? 'السنة الثالثة' : '3rd year',
          filiere: 'DAWM'
        },
        {
          id: '9',
          name: 'Noura Alami',
          identifier: 'DAWM2020002',
          email: 'noura.alami@estn.ma',
          absences: 1,
          averageGrade: 16.5,
          level: language === 'fr' ? '3ème année' : language === 'ar' ? 'السنة الثالثة' : '3rd year',
          filiere: 'DAWM'
        }
      ]
    },
    {
      id: '4',
      name: language === 'fr' ? 'Intelligence Artificielle' : language === 'ar' ? 'الذكاء الاصطناعي' : 'Artificial Intelligence',
      code: 'IA401',
      level: language === 'fr' ? '3ème année' : language === 'ar' ? 'السنة الثالثة' : '3rd year',
      filiere: 'DAWM',
      type: language === 'fr' ? 'Cours + TP' : language === 'ar' ? 'درس + عمل تطبيقي' : 'Lecture + Lab',
      coefficient: 4,
      students: [
        {
          id: '10',
          name: 'Karim El Fari',
          identifier: 'DAWM2020003',
          email: 'karim.elfari@estn.ma',
          phone: '+212 6 78 90 12 34',
          absences: 2,
          averageGrade: 15.2,
          level: language === 'fr' ? '3ème année' : language === 'ar' ? 'السنة الثالثة' : '3rd year',
          filiere: 'DAWM'
        },
        {
          id: '11',
          name: 'Leila Zahraoui',
          identifier: 'DAWM2020004',
          email: 'leila.zahraoui@estn.ma',
          absences: 0,
          averageGrade: 18.9,
          level: language === 'fr' ? '3ème année' : language === 'ar' ? 'السنة الثالثة' : '3rd year',
          filiere: 'DAWM'
        }
      ]
    }
  ];

  const getFilteredStudents = () => {
    let students: Student[] = [];
    
    if (selectedModule === 'all') {
      // Get all unique students from all modules
      const allStudents = modulesData.flatMap(module => module.students);
      const uniqueStudents = allStudents.filter((student, index, self) =>
        index === self.findIndex(s => s.id === student.id)
      );
      students = uniqueStudents;
    } else {
      const module = modulesData.find(m => m.id === selectedModule);
      if (module) {
        students = module.students;
      }
    }

    // Filter by search term
    if (searchTerm) {
      students = students.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.identifier.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return students;
  };

  const getModuleStats = (module: Module) => {
    const totalAbsences = module.students.reduce((sum, student) => sum + student.absences, 0);
    const averageGrade = module.students.reduce((sum, student) => sum + student.averageGrade, 0) / module.students.length;
    return { totalAbsences, averageGrade: averageGrade.toFixed(1) };
  };

  const handleEmailStudent = (email: string) => {
    window.location.href = `mailto:${email}`;
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <ProfesseurHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {t('students')}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Module Selection */}
          <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-2xl font-bold text-brown-800">
                {language === 'fr' ? 'Sélectionner un module' : language === 'ar' ? 'اختيار وحدة' : 'Select Module'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                <Button
                  variant={selectedModule === 'all' ? 'default' : 'outline'}
                  onClick={() => setSelectedModule('all')}
                  className="h-16 flex flex-col items-center justify-center p-3"
                >
                  <Users className="w-5 h-5 mb-1 flex-shrink-0" />
                  <span className="text-xs text-center">{language === 'fr' ? 'Tous les étudiants' : language === 'ar' ? 'جميع الطلاب' : 'All Students'}</span>
                </Button>
                {modulesData.map(module => {
                  const stats = getModuleStats(module);
                  return (
                    <Button
                      key={module.id}
                      variant={selectedModule === module.id ? 'default' : 'outline'}
                      onClick={() => setSelectedModule(module.id)}
                      className="h-16 flex flex-col items-center justify-center p-3"
                    >
                      <BookOpen className="w-5 h-5 mb-1 flex-shrink-0" />
                      <span className="text-xs font-medium text-center">{module.code}</span>
                      <span className="text-xs opacity-75 text-center">{module.students.length} {language === 'fr' ? 'étudiants' : language === 'ar' ? 'طلاب' : 'students'}</span>
                    </Button>
                  );
                })}
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder={language === 'fr' ? 'Rechercher par nom, identifiant ou email...' : language === 'ar' ? 'البحث بالاسم، المعرف أو البريد الإلكتروني...' : 'Search by name, ID or email...'}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500 ${language === 'ar' ? 'text-right' : ''}`}
                />
              </div>
            </CardContent>
          </Card>

          {/* Module Info (if specific module selected) */}
          {selectedModule !== 'all' && (() => {
            const module = modulesData.find(m => m.id === selectedModule);
            if (!module) return null;
            const stats = getModuleStats(module);
            return (
              <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
                <CardHeader className="bg-blue-50 border-b border-blue-200">
                  <CardTitle className="text-xl font-bold text-blue-800">
                    {module.name} - {module.code}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{module.students.length}</div>
                      <div className="text-sm text-gray-600">{language === 'fr' ? 'Étudiants inscrits' : language === 'ar' ? 'الطلاب المسجلون' : 'Enrolled Students'}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{stats.totalAbsences}</div>
                      <div className="text-sm text-gray-600">{language === 'fr' ? 'Total absences' : language === 'ar' ? 'إجمالي الغيابات' : 'Total Absences'}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{stats.averageGrade}</div>
                      <div className="text-sm text-gray-600">{language === 'fr' ? 'Moyenne générale' : language === 'ar' ? 'المتوسط العام' : 'Average Grade'}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-600">{module.coefficient}</div>
                      <div className="text-sm text-gray-600">{language === 'fr' ? 'Coefficient' : language === 'ar' ? 'معامل' : 'Coefficient'}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })()}

          {/* Students List */}
          <Card className="shadow-lg border-brown-200 overflow-hidden">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-2xl font-bold text-brown-800">
                {selectedModule === 'all' ? 
                  (language === 'fr' ? 'Tous les étudiants' : language === 'ar' ? 'جميع الطلاب' : 'All Students') :
                  (language === 'fr' ? 'Étudiants du module' : language === 'ar' ? 'طلاب الوحدة' : 'Module Students')
                }
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              {getFilteredStudents().length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">
                    {searchTerm ? 
                      (language === 'fr' ? 'Aucun étudiant trouvé pour cette recherche' : language === 'ar' ? 'لم يتم العثور على طلاب لهذه البحث' : 'No students found for this search') :
                      (language === 'fr' ? 'Aucun étudiant trouvé' : language === 'ar' ? 'لم يتم العثور على طلاب' : 'No students found')
                    }
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {getFilteredStudents().map(student => (
                    <div key={student.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
                        {/* Student Info */}
                        <div className="flex-1">
                          <div className="flex items-start gap-3">
                            <div className="w-12 h-12 bg-brown-200 rounded-full flex items-center justify-center flex-shrink-0">
                              <Users className="w-6 h-6 text-brown-600" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-gray-800 mb-1">{student.name}</h3>
                              <div className="space-y-1 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">{language === 'fr' ? 'Identifiant:' : language === 'ar' ? 'المعرف:' : 'ID:'}</span>
                                  <span>{student.identifier}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Mail className="w-3 h-3 flex-shrink-0" />
                                  <span className="break-all">{student.email}</span>
                                </div>
                                {student.phone && (
                                  <div className="flex items-center gap-2">
                                    <Phone className="w-3 h-3 flex-shrink-0" />
                                    <span>{student.phone}</span>
                                  </div>
                                )}
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                                    {student.level}
                                  </span>
                                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                                    {student.filiere}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Student Stats */}
                        <div className="flex flex-col sm:flex-row gap-4 lg:gap-8">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-red-600">{student.absences}</div>
                            <div className="text-sm text-gray-600">{language === 'fr' ? 'Absences' : language === 'ar' ? 'غيابات' : 'Absences'}</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">{student.averageGrade}</div>
                            <div className="text-sm text-gray-600">{language === 'fr' ? 'Moyenne' : language === 'ar' ? 'المتوسط' : 'Average'}</div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleEmailStudent(student.email)}
                            className="bg-blue-600 hover:bg-blue-700 px-3 py-2"
                          >
                            <Mail className="w-4 h-4 mr-2 flex-shrink-0" />
                            {language === 'fr' ? 'Email' : language === 'ar' ? 'بريد إلكتروني' : 'Email'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default ProfesseurStudents;
