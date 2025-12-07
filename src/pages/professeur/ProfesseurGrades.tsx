import { ProfesseurHeader } from "@/components/ProfesseurHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { BookOpen, Save, Edit, Calculator, Users, Download, AlertCircle } from 'lucide-react';

interface StudentGrade {
  id: string;
  name: string;
  identifier: string;
  cc: number | null;
  tp: number | null;
  finalExam: number | null;
  average: number | null;
  comment: string;
}

interface Module {
  id: string;
  name: string;
  code: string;
  level: string;
  filiere: string;
  coefficient: number;
  ccWeight: number;
  tpWeight: number;
  finalWeight: number;
  students: StudentGrade[];
}

const ProfesseurGrades = () => {
  const { language, t } = useLanguage();
  const [selectedModule, setSelectedModule] = useState<string>('1');
  const [editingStudent, setEditingStudent] = useState<string | null>(null);
  const [grades, setGrades] = useState<Record<string, StudentGrade>>({});

  // Sample modules data with grades
  const modulesData: Module[] = [
    {
      id: '1',
      name: language === 'fr' ? 'Programmation Web' : language === 'ar' ? 'برمجة الويب' : 'Web Programming',
      code: 'PW101',
      level: language === 'fr' ? '2ème année' : language === 'ar' ? 'السنة الثانية' : '2nd year',
      filiere: 'DAWM',
      coefficient: 3,
      ccWeight: 30,
      tpWeight: 30,
      finalWeight: 40,
      students: [
        {
          id: '1',
          name: 'Ahmed Bennani',
          identifier: 'DAWM2022001',
          cc: 15,
          tp: 16,
          finalExam: 14,
          average: 15.0,
          comment: language === 'fr' ? 'Bon travail' : language === 'ar' ? 'عمل جيد' : 'Good work'
        },
        {
          id: '2',
          name: 'Fatima Zahra Alami',
          identifier: 'DAWM2022002',
          cc: 18,
          tp: 17,
          finalExam: 16,
          average: 16.9,
          comment: language === 'fr' ? 'Excellent' : language === 'ar' ? 'ممتاز' : 'Excellent'
        },
        {
          id: '3',
          name: 'Mohammed Saidi',
          identifier: 'DAWM2022003',
          cc: 12,
          tp: 14,
          finalExam: 13,
          average: 13.1,
          comment: language === 'fr' ? 'Peut faire mieux' : language === 'ar' ? 'يمكن أن يفعل أفضل' : 'Can do better'
        },
        {
          id: '4',
          name: 'Aicha El Fari',
          identifier: 'DAWM2022004',
          cc: null,
          tp: null,
          finalExam: null,
          average: null,
          comment: ''
        }
      ]
    },
    {
      id: '2',
      name: language === 'fr' ? 'Bases de Données' : language === 'ar' ? 'قواعد البيانات' : 'Databases',
      code: 'BD201',
      level: language === 'fr' ? '1ère année' : language === 'ar' ? 'السنة الأولى' : '1st year',
      filiere: 'DAWM',
      coefficient: 3,
      ccWeight: 40,
      tpWeight: 30,
      finalWeight: 30,
      students: [
        {
          id: '5',
          name: 'Youssef Amrani',
          identifier: 'DAWM2021001',
          cc: 16,
          tp: 15,
          finalExam: 17,
          average: 16.0,
          comment: language === 'fr' ? 'Très bien' : language === 'ar' ? 'ممتاز جدا' : 'Very good'
        },
        {
          id: '6',
          name: 'Sara Kamali',
          identifier: 'DAWM2021002',
          cc: 19,
          tp: 18,
          finalExam: 18,
          average: 18.3,
          comment: language === 'fr' ? 'Exceptionnel' : language === 'ar' ? 'استثنائي' : 'Exceptional'
        },
        {
          id: '7',
          name: 'Omar Zahraoui',
          identifier: 'DAWM2021003',
          cc: 14,
          tp: 13,
          finalExam: null,
          average: null,
          comment: language === 'fr' ? 'En attente examen final' : language === 'ar' ? 'في انتظار الامتحان النهائي' : 'Waiting for final exam'
        }
      ]
    },
    {
      id: '3',
      name: language === 'fr' ? 'Réseaux' : language === 'ar' ? 'الشبكات' : 'Networks',
      code: 'RS301',
      level: language === 'fr' ? '3ème année' : language === 'ar' ? 'السنة الثالثة' : '3rd year',
      filiere: 'DAWM',
      coefficient: 2,
      ccWeight: 20,
      tpWeight: 20,
      finalWeight: 60,
      students: [
        {
          id: '8',
          name: 'Hassan Bennani',
          identifier: 'DAWM2020001',
          cc: 17,
          tp: 16,
          finalExam: 18,
          average: 17.4,
          comment: language === 'fr' ? 'Excellent travail' : language === 'ar' ? 'عمل ممتاز' : 'Excellent work'
        },
        {
          id: '9',
          name: 'Noura Alami',
          identifier: 'DAWM2020002',
          cc: null,
          tp: null,
          finalExam: null,
          average: null,
          comment: ''
        }
      ]
    }
  ];

  const currentModule = modulesData.find(m => m.id === selectedModule);

  const calculateAverage = (cc: number | null, tp: number | null, final: number | null, module: Module) => {
    if (cc === null || tp === null || final === null) return null;
    
    const weightedSum = (cc * module.ccWeight + tp * module.tpWeight + final * module.finalWeight) / 100;
    return Math.round(weightedSum * 10) / 10;
  };

  const handleGradeChange = (studentId: string, field: 'cc' | 'tp' | 'finalExam' | 'comment', value: string | number) => {
    if (!currentModule) return;

    const updatedGrades = { ...grades };
    if (!updatedGrades[studentId]) {
      const student = currentModule.students.find(s => s.id === studentId);
      if (student) {
        updatedGrades[studentId] = { ...student };
      }
    }

    if (field === 'comment') {
      updatedGrades[studentId] = { ...updatedGrades[studentId], [field]: value as string };
    } else {
      const numValue = value === '' ? null : Number(value);
      if (numValue !== null && (numValue < 0 || numValue > 20)) return;
      
      updatedGrades[studentId] = { ...updatedGrades[studentId], [field]: numValue };
      
      // Recalculate average
      const { cc, tp, finalExam } = updatedGrades[studentId];
      updatedGrades[studentId].average = calculateAverage(cc, tp, finalExam, currentModule);
    }

    setGrades(updatedGrades);
  };

  const handleSaveGrades = () => {
    // In a real application, this would save to a backend
    alert(language === 'fr' ? 'Notes enregistrées avec succès!' : 
          language === 'ar' ? 'تم حفظ الدرجات بنجاح!' : 
          'Grades saved successfully!');
    setEditingStudent(null);
  };

  const handleDownloadGrades = () => {
    if (!currentModule) return;

    let csvContent = language === 'fr' ? 
      'Nom,Identifiant,CC,TP,Examen Final,Moyenne,Commentaire\n' :
      language === 'ar' ? 
      'الاسم,المعرف,CC,TP,امتحان نهائي,متوسط,تعليق\n' :
      'Name,ID,CC,TP,Final Exam,Average,Comment\n';

    currentModule.students.forEach(student => {
      const gradeData = grades[student.id] || student;
      csvContent += `${student.name},${student.identifier},${gradeData.cc || ''},${gradeData.tp || ''},${gradeData.finalExam || ''},${gradeData.average || ''},"${gradeData.comment || ''}"\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentModule.code}_grades.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const getModuleStats = () => {
    if (!currentModule) return { completed: 0, total: currentModule?.students.length || 0, average: 0 };

    const completedStudents = currentModule.students.filter(student => {
      const gradeData = grades[student.id] || student;
      return gradeData.cc !== null && gradeData.tp !== null && gradeData.finalExam !== null;
    });

    const averages = completedStudents.map(student => {
      const gradeData = grades[student.id] || student;
      return gradeData.average;
    }).filter(avg => avg !== null) as number[];

    const overallAverage = averages.length > 0 ? 
      (averages.reduce((sum, avg) => sum + avg, 0) / averages.length).toFixed(1) : '0';

    return { 
      completed: completedStudents.length, 
      total: currentModule.students.length, 
      average: overallAverage 
    };
  };

  if (!currentModule) return null;

  const stats = getModuleStats();

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <ProfesseurHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {t('grades')}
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {modulesData.map(module => (
                  <Button
                    key={module.id}
                    variant={selectedModule === module.id ? 'default' : 'outline'}
                    onClick={() => setSelectedModule(module.id)}
                    className="h-20 flex flex-col items-center justify-center p-3"
                  >
                    <BookOpen className="w-6 h-6 mb-1 flex-shrink-0" />
                    <span className="text-sm font-medium text-center">{module.code}</span>
                    <span className="text-xs opacity-75 text-center">{module.name}</span>
                    <span className="text-xs opacity-50 text-center">{module.students.length} {language === 'fr' ? 'étudiants' : language === 'ar' ? 'طلاب' : 'students'}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Module Info & Stats */}
          <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
            <CardHeader className="bg-blue-50 border-b border-blue-200">
              <CardTitle className="text-xl font-bold text-blue-800">
                {currentModule.name} - {currentModule.code}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.completed}/{stats.total}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Notes complètes' : language === 'ar' ? 'الدرجات الكاملة' : 'Complete Grades'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{stats.average}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Moyenne générale' : language === 'ar' ? 'المتوسط العام' : 'Overall Average'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{currentModule.ccWeight}%</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'CC' : language === 'ar' ? 'CC' : 'CC'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{currentModule.tpWeight}%</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'TP' : language === 'ar' ? 'TP' : 'TP'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">{currentModule.finalWeight}%</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Examen Final' : language === 'ar' ? 'امتحان نهائي' : 'Final Exam'}</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={handleSaveGrades}
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 text-sm"
                >
                  <Save className="w-4 h-4 mr-2 flex-shrink-0" />
                  {language === 'fr' ? 'Enregistrer les notes' : language === 'ar' ? 'حفظ الدرجات' : 'Save Grades'}
                </Button>
                <Button
                  onClick={handleDownloadGrades}
                  variant="outline"
                  className="px-4 py-2 text-sm"
                >
                  <Download className="w-4 h-4 mr-2 flex-shrink-0" />
                  {language === 'fr' ? 'Télécharger CSV' : language === 'ar' ? 'تحميل CSV' : 'Download CSV'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Grades Table */}
          <Card className="shadow-lg border-brown-200">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-2xl font-bold text-brown-800">
                {language === 'fr' ? 'Gestion des notes' : language === 'ar' ? 'إدارة الدرجات' : 'Grade Management'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-700">
                        {language === 'fr' ? 'Étudiant' : language === 'ar' ? 'الطالب' : 'Student'}
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">
                        CC ({currentModule.ccWeight}%)
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">
                        TP ({currentModule.tpWeight}%)
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">
                        {language === 'fr' ? 'Examen Final' : language === 'ar' ? 'امتحان نهائي' : 'Final Exam'} ({currentModule.finalWeight}%)
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">
                        {language === 'fr' ? 'Moyenne' : language === 'ar' ? 'المتوسط' : 'Average'}
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">
                        {language === 'fr' ? 'Commentaire' : language === 'ar' ? 'تعليق' : 'Comment'}
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">
                        {language === 'fr' ? 'Actions' : language === 'ar' ? 'إجراءات' : 'Actions'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentModule.students.map(student => {
                      const gradeData = grades[student.id] || student;
                      const isEditing = editingStudent === student.id;
                      
                      return (
                        <tr key={student.id} className="hover:bg-gray-50">
                          <td className="border border-gray-200 px-4 py-3">
                            <div>
                              <div className="font-medium text-gray-800">{student.name}</div>
                              <div className="text-sm text-gray-600">{student.identifier}</div>
                            </div>
                          </td>
                          <td className="border border-gray-200 px-4 py-3">
                            {isEditing ? (
                              <input
                                type="number"
                                min="0"
                                max="20"
                                step="0.5"
                                value={gradeData.cc || ''}
                                onChange={(e) => handleGradeChange(student.id, 'cc', e.target.value)}
                                className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
                                placeholder="0-20"
                              />
                            ) : (
                              <div className="text-center">
                                {gradeData.cc !== null ? (
                                  <span className={`font-medium ${gradeData.cc < 10 ? 'text-red-600' : gradeData.cc >= 15 ? 'text-green-600' : 'text-yellow-600'}`}>
                                    {gradeData.cc}
                                  </span>
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </div>
                            )}
                          </td>
                          <td className="border border-gray-200 px-4 py-3">
                            {isEditing ? (
                              <input
                                type="number"
                                min="0"
                                max="20"
                                step="0.5"
                                value={gradeData.tp || ''}
                                onChange={(e) => handleGradeChange(student.id, 'tp', e.target.value)}
                                className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
                                placeholder="0-20"
                              />
                            ) : (
                              <div className="text-center">
                                {gradeData.tp !== null ? (
                                  <span className={`font-medium ${gradeData.tp < 10 ? 'text-red-600' : gradeData.tp >= 15 ? 'text-green-600' : 'text-yellow-600'}`}>
                                    {gradeData.tp}
                                  </span>
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </div>
                            )}
                          </td>
                          <td className="border border-gray-200 px-4 py-3">
                            {isEditing ? (
                              <input
                                type="number"
                                min="0"
                                max="20"
                                step="0.5"
                                value={gradeData.finalExam || ''}
                                onChange={(e) => handleGradeChange(student.id, 'finalExam', e.target.value)}
                                className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
                                placeholder="0-20"
                              />
                            ) : (
                              <div className="text-center">
                                {gradeData.finalExam !== null ? (
                                  <span className={`font-medium ${gradeData.finalExam < 10 ? 'text-red-600' : gradeData.finalExam >= 15 ? 'text-green-600' : 'text-yellow-600'}`}>
                                    {gradeData.finalExam}
                                  </span>
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </div>
                            )}
                          </td>
                          <td className="border border-gray-200 px-4 py-3">
                            <div className="text-center">
                              {gradeData.average !== null ? (
                                <div className="flex items-center justify-center gap-2">
                                  <span className={`font-bold text-lg ${gradeData.average < 10 ? 'text-red-600' : gradeData.average >= 15 ? 'text-green-600' : 'text-yellow-600'}`}>
                                    {gradeData.average}
                                  </span>
                                  {gradeData.average < 10 && <AlertCircle className="w-4 h-4 text-red-600" />}
                                </div>
                              ) : (
                                <span className="text-gray-400">-</span>
                              )}
                            </div>
                          </td>
                          <td className="border border-gray-200 px-4 py-3">
                            {isEditing ? (
                              <input
                                type="text"
                                value={gradeData.comment || ''}
                                onChange={(e) => handleGradeChange(student.id, 'comment', e.target.value)}
                                className="w-full px-2 py-1 border border-gray-300 rounded"
                                placeholder={language === 'fr' ? 'Ajouter un commentaire...' : language === 'ar' ? 'إضافة تعليق...' : 'Add a comment...'}
                              />
                            ) : (
                              <div className="text-sm text-gray-600 italic">
                                {gradeData.comment || '-'}
                              </div>
                            )}
                          </td>
                          <td className="border border-gray-200 px-4 py-3">
                            <div className="flex justify-center gap-2">
                              {isEditing ? (
                                <Button
                                  size="sm"
                                  onClick={() => setEditingStudent(null)}
                                  className="bg-gray-600 hover:bg-gray-700"
                                >
                                  {language === 'fr' ? 'Annuler' : language === 'ar' ? 'إلغاء' : 'Cancel'}
                                </Button>
                              ) : (
                                <Button
                                  size="sm"
                                  onClick={() => setEditingStudent(student.id)}
                                  className="bg-blue-600 hover:bg-blue-700"
                                >
                                  <Edit className="w-3 h-3 mr-1" />
                                  {language === 'fr' ? 'Modifier' : language === 'ar' ? 'تعديل' : 'Edit'}
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default ProfesseurGrades;
