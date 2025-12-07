import { StudentHeader } from "@/components/StudentHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Award, TrendingUp, TrendingDown, BookOpen, Download, BarChart3, Star } from "lucide-react";
import { studentApi, ModuleGrade as ApiModuleGrade, SemesterStats as ApiSemesterStats } from "@/api/student";

interface ModuleGrade {
  id: number;
  module_name: string;
  coefficient: number;
  grades: {
    cc?: number;
    tp?: number;
    final_exam: number;
  };
  average: number;
  mention: string;
  credits: number;
  status: 'passed' | 'failed' | 'pending';
  semester: string;
}

interface SemesterStats {
  total_modules: number;
  total_credits: number;
  general_average: number;
  passed_modules: number;
  failed_modules: number;
  class_rank: number;
  total_students: number;
  mention: string;
}

const StudentGrades = () => {
  const { language, t } = useLanguage();
  const [selectedSemester, setSelectedSemester] = useState('S1');
  const [selectedView, setSelectedView] = useState('detailed');
  const [gradesData, setGradesData] = useState<{ grades: ApiModuleGrade[], stats: ApiSemesterStats } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGrades = async () => {
      try {
        const data = await studentApi.getGrades();
        setGradesData(data);
      } catch (error) {
        console.error('Failed to fetch grades:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGrades();
  }, []);

  const currentGrades = gradesData?.grades || [];
  const stats = gradesData?.stats || {
    total_modules: 0,
    total_credits: 0,
    general_average: 0,
    passed_modules: 0,
    failed_modules: 0,
    class_rank: 0,
    total_students: 0,
    mention: ''
  };

  const calculateStats = (): ApiSemesterStats => {
    const totalModules = currentGrades.length;
    const totalCredits = currentGrades.reduce((sum, module) => sum + module.credits, 0);
    const weightedSum = currentGrades.reduce((sum, module) => sum + (module.average * module.coefficient), 0);
    const totalCoefficient = currentGrades.reduce((sum, module) => sum + module.coefficient, 0);
    const generalAverage = totalCoefficient > 0 ? weightedSum / totalCoefficient : 0;
    const passedModules = currentGrades.filter(module => module.status === 'passed').length;
    const failedModules = currentGrades.filter(module => module.status === 'failed').length;
    
    let mention = '';
    if (generalAverage >= 16) mention = language === 'fr' ? 'Excellent' : language === 'ar' ? 'ممتاز' : 'Excellent';
    else if (generalAverage >= 14) mention = language === 'fr' ? 'Très Bien' : language === 'ar' ? 'جيد جدا' : 'Very Good';
    else if (generalAverage >= 12) mention = language === 'fr' ? 'Bien' : language === 'ar' ? 'جيد' : 'Good';
    else if (generalAverage >= 10) mention = language === 'fr' ? 'Passable' : language === 'ar' ? 'مقبول' : 'Passable';
    else mention = language === 'fr' ? 'Insuffisant' : language === 'ar' ? 'غير كافٍ' : 'Insufficient';

    return {
      total_modules: totalModules,
      total_credits: totalCredits,
      general_average: Math.round(generalAverage * 100) / 100,
      passed_modules: passedModules,
      failed_modules: failedModules,
      class_rank: 12,
      total_students: 45,
      mention
    };
  };

  const getMentionColor = (mention: string) => {
    switch (mention) {
      case 'Excellent':
      case language === 'ar' ? 'ممتاز' : 'Excellent':
      case 'Très Bien':
      case language === 'ar' ? 'ممتاز' : 'Very Good':
        return 'text-green-600 bg-green-100';
      case 'Bien':
      case language === 'ar' ? 'جيد' : 'Good':
        return 'text-blue-600 bg-blue-100';
      case 'Assez Bien':
      case language === 'ar' ? 'جيد إلى حد ما' : 'Fairly Good':
        return 'text-yellow-600 bg-yellow-100';
      case 'Passable':
      case language === 'ar' ? 'مقبول' : 'Passable':
        return 'text-orange-600 bg-orange-100';
      default:
        return 'text-red-600 bg-red-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'failed': return <TrendingDown className="w-4 h-4 text-red-600" />;
      default: return <Award className="w-4 h-4 text-yellow-600" />;
    }
  };

  const handleDownloadPDF = async () => {
    try {
      await studentApi.downloadGradesPDF();
    } catch (error) {
      console.error('Failed to download PDF:', error);
      alert(language === 'fr' ? 'Échec du téléchargement du PDF' :
            language === 'ar' ? 'فشل تحميل ملف PDF' :
            'Failed to download PDF');
    }
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <StudentHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {t('grades')}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Filters and Export */}
          <div className="flex flex-wrap gap-4 mb-8 justify-between items-center">
            <div className="flex gap-4 items-center">
              <Select value={selectedSemester} onValueChange={setSelectedSemester}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="S1">S1</SelectItem>
                  <SelectItem value="S2">S2</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedView} onValueChange={setSelectedView}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="detailed">
                    {language === 'fr' ? 'Vue détaillée' : language === 'ar' ? 'عرض مفصل' : 'Detailed View'}
                  </SelectItem>
                  <SelectItem value="summary">
                    {language === 'fr' ? 'Résumé' : language === 'ar' ? 'ملخص' : 'Summary'}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={handleDownloadPDF} className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              {language === 'fr' ? 'Télécharger PDF' : language === 'ar' ? 'تحميل PDF' : 'Download PDF'}
            </Button>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Award className="w-8 h-8 text-brown-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Moyenne Générale' : language === 'ar' ? 'المعدل العام' : 'General Average'}</p>
                    <p className="text-2xl font-bold text-brown-800">{stats.general_average}/20</p>
                    <p className={`text-sm font-medium px-2 py-1 rounded-full inline-block mt-1 ${getMentionColor(stats.mention)}`}>
                      {stats.mention}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-8 h-8 text-brown-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Modules Validés' : language === 'ar' ? 'الوحدات المعتمدة' : 'Modules Passed'}</p>
                    <p className="text-2xl font-bold text-brown-800">{stats.passed_modules}/{stats.total_modules}</p>
                    <p className="text-sm text-gray-600">{stats.total_credits} {language === 'fr' ? 'crédits' : language === 'ar' ? 'اعتمادات' : 'credits'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-8 h-8 text-brown-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Classement' : language === 'ar' ? 'الترتيب' : 'Class Rank'}</p>
                    <p className="text-2xl font-bold text-brown-800">{stats.class_rank}/{stats.total_students}</p>
                    <p className="text-sm text-green-600">{language === 'fr' ? 'Top 30%' : language === 'ar' ? 'أعلى 30%' : 'Top 30%'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Star className="w-8 h-8 text-brown-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Mention' : language === 'ar' ? 'الدرجة' : 'Honors'}</p>
                    <p className="text-lg font-bold text-brown-800">{stats.mention}</p>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Semestre' : language === 'ar' ? 'الفصل' : 'Semester'} {selectedSemester}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Grades Table */}
          <Card className="shadow-lg border-brown-200">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-xl font-bold text-brown-800">
                {language === 'fr' ? 'Détail des Notes' : language === 'ar' ? 'تفاصيل الدرجات' : 'Grade Details'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-semibold text-brown-800">
                        {language === 'fr' ? 'Module' : language === 'ar' ? 'الوحدة' : 'Module'}
                      </th>
                      <th className="text-center p-3 font-semibold text-brown-800">CC</th>
                      <th className="text-center p-3 font-semibold text-brown-800">TP</th>
                      <th className="text-center p-3 font-semibold text-brown-800">
                        {language === 'fr' ? 'Examen Final' : language === 'ar' ? 'الامتحان النهائي' : 'Final Exam'}
                      </th>
                      <th className="text-center p-3 font-semibold text-brown-800">
                        {language === 'fr' ? 'Moyenne' : language === 'ar' ? 'المعدل' : 'Average'}
                      </th>
                      <th className="text-center p-3 font-semibold text-brown-800">
                        {language === 'fr' ? 'Mention' : language === 'ar' ? 'الدرجة' : 'Honors'}
                      </th>
                      <th className="text-center p-3 font-semibold text-brown-800">
                        {language === 'fr' ? 'Crédits' : language === 'ar' ? 'الاعتمادات' : 'Credits'}
                      </th>
                      <th className="text-center p-3 font-semibold text-brown-800">
                        {language === 'fr' ? 'Statut' : language === 'ar' ? 'الحالة' : 'Status'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentGrades.map((module) => (
                      <tr key={module.id} className="border-b hover:bg-gray-50">
                        <td className="p-3">
                          <div>
                            <p className="font-medium">{module.module_name}</p>
                            <p className="text-sm text-gray-600">{language === 'fr' ? 'Coef' : language === 'ar' ? 'معامل' : 'Coef'}: {module.coefficient}</p>
                          </div>
                        </td>
                        <td className="text-center p-3">
                          {module.grades.cc ? (
                            <span className={`font-medium ${
                              module.grades.cc >= 10 ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {module.grades.cc}/20
                            </span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="text-center p-3">
                          {module.grades.tp ? (
                            <span className={`font-medium ${
                              module.grades.tp >= 10 ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {module.grades.tp}/20
                            </span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="text-center p-3">
                          {module.grades.final_exam ? (
                            <span className={`font-medium ${
                              module.grades.final_exam >= 10 ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {module.grades.final_exam}/20
                            </span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="text-center p-3">
                          <span className={`font-bold ${
                            module.average >= 12 ? 'text-green-600' : 
                            module.average >= 10 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {module.average}/20
                          </span>
                        </td>
                        <td className="text-center p-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMentionColor(module.mention)}`}>
                            {module.mention}
                          </span>
                        </td>
                        <td className="text-center p-3">{module.credits}</td>
                        <td className="text-center p-3">
                          <div className="flex items-center justify-center gap-1">
                            {getStatusIcon(module.status)}
                            <span className={`text-sm font-medium ${
                              module.status === 'passed' ? 'text-green-600' : 
                              module.status === 'failed' ? 'text-red-600' : 'text-yellow-600'
                            }`}>
                              {module.status === 'passed' ? 
                                (language === 'fr' ? 'Validé' : language === 'ar' ? 'معتمد' : 'Passed') :
                                module.status === 'failed' ? 
                                (language === 'fr' ? 'Échoué' : language === 'ar' ? 'راسب' : 'Failed') :
                                (language === 'fr' ? 'En attente' : language === 'ar' ? 'في الانتظار' : 'Pending')
                              }
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Progress Chart */}
          {selectedView === 'detailed' && (
            <Card className="mt-8 shadow-lg border-brown-200">
              <CardHeader className="bg-brown-50 border-b border-brown-200">
                <CardTitle className="text-xl font-bold text-brown-800">
                  {language === 'fr' ? 'Graphique de Progression' : language === 'ar' ? 'مخطط التقدم' : 'Progress Chart'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {currentGrades.map((module) => (
                    <div key={module.id} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{module.module_name}</span>
                        <span className="text-sm font-bold">{module.average}/20</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            module.average >= 12 ? 'bg-green-500' :
                            module.average >= 10 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${(module.average / 20) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
};

export default StudentGrades;