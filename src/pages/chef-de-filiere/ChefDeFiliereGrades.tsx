import { ChefDeFiliereHeader } from "@/components/ChefDeFiliereHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Search, Download, Edit, Save, X, TrendingUp, TrendingDown, AlertCircle, Users, BookOpen, Filter } from 'lucide-react';

interface StudentGrade {
  id: string;
  name: string;
  identifier: string;
  cc: number;
  tp: number;
  final: number;
  average: number;
  status: 'validé' | 'rattrapage' | 'ajourné';
  module: string;
  moduleCode: string;
  year: string;
}

interface ModuleStats {
  module: string;
  moduleCode: string;
  totalStudents: number;
  averageCC: number;
  averageTP: number;
  averageFinal: number;
  averageGeneral: number;
  validatedCount: number;
  retakeCount: number;
  failedCount: number;
}

const ChefDeFiliereGrades = () => {
  const { language, t } = useLanguage();
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingGrade, setEditingGrade] = useState<string | null>(null);
  const [showModuleStats, setShowModuleStats] = useState(false);

  // Sample grades data
  const [gradesData, setGradesData] = useState<StudentGrade[]>([
    // PW101 - Programmation Web
    { id: '1', name: 'Ahmed Bennani', identifier: 'DAWM2022001', cc: 16, tp: 15, final: 14, average: 15.0, status: 'validé', module: 'Programmation Web', moduleCode: 'PW101', year: '2ème' },
    { id: '2', name: 'Fatima Zahra Alami', identifier: 'DAWM2022002', cc: 18, tp: 17, final: 16, average: 16.9, status: 'validé', module: 'Programmation Web', moduleCode: 'PW101', year: '2ème' },
    { id: '3', name: 'Mohammed Saidi', identifier: 'DAWM2022003', cc: 12, tp: 14, final: 13, average: 13.1, status: 'validé', module: 'Programmation Web', moduleCode: 'PW101', year: '2ème' },
    { id: '4', name: 'Aicha El Fari', identifier: 'DAWM2021001', cc: 15, tp: 14, final: 15, average: 14.7, status: 'validé', module: 'Programmation Web', moduleCode: 'PW101', year: '1ère' },
    
    // BD201 - Bases de Données
    { id: '5', name: 'Ahmed Bennani', identifier: 'DAWM2022001', cc: 14, tp: 16, final: 15, average: 15.0, status: 'validé', module: 'Bases de Données', moduleCode: 'BD201', year: '2ème' },
    { id: '6', name: 'Fatima Zahra Alami', identifier: 'DAWM2022002', cc: 19, tp: 18, final: 18, average: 18.3, status: 'validé', module: 'Bases de Données', moduleCode: 'BD201', year: '2ème' },
    { id: '7', name: 'Mohammed Saidi', identifier: 'DAWM2022003', cc: 10, tp: 11, final: 10, average: 10.3, status: 'rattrapage', module: 'Bases de Données', moduleCode: 'BD201', year: '2ème' },
    { id: '8', name: 'Aicha El Fari', identifier: 'DAWM2021001', cc: 16, tp: 15, final: 14, average: 15.0, status: 'validé', module: 'Bases de Données', moduleCode: 'BD201', year: '1ère' },
    
    // RS301 - Réseaux
    { id: '9', name: 'Ahmed Bennani', identifier: 'DAWM2022001', cc: 15, tp: 14, final: 16, average: 15.0, status: 'validé', module: 'Réseaux', moduleCode: 'RS301', year: '2ème' },
    { id: '10', name: 'Fatima Zahra Alami', identifier: 'DAWM2022002', cc: 17, tp: 18, final: 17, average: 17.3, status: 'validé', module: 'Réseaux', moduleCode: 'RS301', year: '2ème' },
    { id: '11', name: 'Mohammed Saidi', identifier: 'DAWM2022003', cc: 11, tp: 10, final: 10, average: 10.3, status: 'rattrapage', module: 'Réseaux', moduleCode: 'RS301', year: '2ème' },
    { id: '12', name: 'Youssef Amrani', identifier: 'DAWM2023001', cc: 15, tp: 16, final: 17, average: 16.0, status: 'validé', module: 'Réseaux', moduleCode: 'RS301', year: '3ème' },
    
    // IA401 - Intelligence Artificielle
    { id: '13', name: 'Ahmed Bennani', identifier: 'DAWM2022001', cc: 17, tp: 16, final: 15, average: 16.0, status: 'validé', module: 'Intelligence Artificielle', moduleCode: 'IA401', year: '2ème' },
    { id: '14', name: 'Fatima Zahra Alami', identifier: 'DAWM2022002', cc: 18, tp: 19, final: 18, average: 18.3, status: 'validé', module: 'Intelligence Artificielle', moduleCode: 'IA401', year: '2ème' },
    { id: '15', name: 'Mohammed Saidi', identifier: 'DAWM2022003', cc: 9, tp: 10, final: 8, average: 9.0, status: 'ajourné', module: 'Intelligence Artificielle', moduleCode: 'IA401', year: '2ème' },
    { id: '16', name: 'Youssef Amrani', identifier: 'DAWM2023001', cc: 17, tp: 18, final: 16, average: 17.0, status: 'validé', module: 'Intelligence Artificielle', moduleCode: 'IA401', year: '3ème' }
  ]);

  const modules = [
    { id: 'all', name: language === 'fr' ? 'Tous les modules' : language === 'ar' ? 'جميع الوحدات' : 'All Modules' },
    { id: 'PW101', name: 'PW101 - Programmation Web' },
    { id: 'BD201', name: 'BD201 - Bases de Données' },
    { id: 'RS301', name: 'RS301 - Réseaux' },
    { id: 'IA401', name: 'IA401 - Intelligence Artificielle' }
  ];

  const years = [
    { id: 'all', name: language === 'fr' ? 'Toutes les années' : language === 'ar' ? 'جميع السنوات' : 'All Years' },
    { id: '1ère', name: language === 'fr' ? '1ère année' : language === 'ar' ? 'السنة الأولى' : '1st Year' },
    { id: '2ème', name: language === 'fr' ? '2ème année' : language === 'ar' ? 'السنة الثانية' : '2nd Year' },
    { id: '3ème', name: language === 'fr' ? '3ème année' : language === 'ar' ? 'السنة الثالثة' : '3rd Year' }
  ];

  const statuses = [
    { id: 'all', name: language === 'fr' ? 'Tous les statuts' : language === 'ar' ? 'جميع الحالات' : 'All Statuses' },
    { id: 'validé', name: language === 'fr' ? 'Validé' : language === 'ar' ? 'معتمد' : 'Validated' },
    { id: 'rattrapage', name: language === 'fr' ? 'Rattrapage' : language === 'ar' ? 'دورة تعويضية' : 'Retake' },
    { id: 'ajourné', name: language === 'fr' ? 'Ajourné' : language === 'ar' ? 'مؤجل' : 'Failed' }
  ];

  const getFilteredGrades = () => {
    let filtered = gradesData;

    if (selectedModule !== 'all') {
      filtered = filtered.filter(grade => grade.moduleCode === selectedModule);
    }

    if (selectedYear !== 'all') {
      filtered = filtered.filter(grade => grade.year === selectedYear);
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(grade => grade.status === selectedStatus);
    }

    if (searchTerm) {
      filtered = filtered.filter(grade =>
        grade.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        grade.identifier.toLowerCase().includes(searchTerm.toLowerCase()) ||
        grade.module.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered.sort((a, b) => a.name.localeCompare(b.name));
  };

  const getModuleStats = (): ModuleStats[] => {
    const stats: Record<string, ModuleStats> = {};
    
    gradesData.forEach(grade => {
      if (!stats[grade.moduleCode]) {
        stats[grade.moduleCode] = {
          module: grade.module,
          moduleCode: grade.moduleCode,
          totalStudents: 0,
          averageCC: 0,
          averageTP: 0,
          averageFinal: 0,
          averageGeneral: 0,
          validatedCount: 0,
          retakeCount: 0,
          failedCount: 0
        };
      }
      
      const stat = stats[grade.moduleCode];
      stat.totalStudents++;
      stat.averageCC += grade.cc;
      stat.averageTP += grade.tp;
      stat.averageFinal += grade.final;
      stat.averageGeneral += grade.average;
      
      if (grade.status === 'validé') stat.validatedCount++;
      else if (grade.status === 'rattrapage') stat.retakeCount++;
      else stat.failedCount++;
    });
    
    // Calculate averages
    Object.values(stats).forEach(stat => {
      stat.averageCC = Number((stat.averageCC / stat.totalStudents).toFixed(1));
      stat.averageTP = Number((stat.averageTP / stat.totalStudents).toFixed(1));
      stat.averageFinal = Number((stat.averageFinal / stat.totalStudents).toFixed(1));
      stat.averageGeneral = Number((stat.averageGeneral / stat.totalStudents).toFixed(1));
    });
    
    return Object.values(stats);
  };

  const getGlobalStats = () => {
    const total = gradesData.length;
    const validated = gradesData.filter(g => g.status === 'validé').length;
    const retake = gradesData.filter(g => g.status === 'rattrapage').length;
    const failed = gradesData.filter(g => g.status === 'ajourné').length;
    const averageGeneral = (gradesData.reduce((sum, g) => sum + g.average, 0) / total).toFixed(1);

    return { total, validated, retake, failed, averageGeneral };
  };

  const handleEditGrade = (gradeId: string) => {
    setEditingGrade(gradeId);
  };

  const handleSaveGrade = (gradeId: string, field: string, value: number) => {
    setGradesData(prev => prev.map(grade => {
      if (grade.id === gradeId) {
        const updatedGrade = { ...grade, [field]: value };
        // Recalculate average
        if (field === 'cc' || field === 'tp' || field === 'final') {
          updatedGrade.average = Number(((updatedGrade.cc + updatedGrade.tp + updatedGrade.final * 2) / 4).toFixed(1));
          // Update status based on average
          if (updatedGrade.average >= 10) {
            updatedGrade.status = 'validé';
          } else if (updatedGrade.average >= 8) {
            updatedGrade.status = 'rattrapage';
          } else {
            updatedGrade.status = 'ajourné';
          }
        }
        return updatedGrade;
      }
      return grade;
    }));
  };

  const handleCancelEdit = () => {
    setEditingGrade(null);
  };

  const handleFinalizeSession = () => {
    if (confirm(language === 'fr' ? 'Confirmer la finalisation de cette session? Cette action est irréversible.' : 
                   language === 'ar' ? 'تأكيد إنهاء هذه الجلسة؟ هذا الإجراء لا رجعة فيه.' : 
                   'Confirm finalizing this session? This action is irreversible.')) {
      alert(language === 'fr' ? 'Session finalisée avec succès!' : 
            language === 'ar' ? 'تم إنهاء الجلسة بنجاح!' : 
            'Session finalized successfully!');
    }
  };

  const handleExportGrades = () => {
    let csvContent = language === 'fr' ? 
      'Étudiant,Identifiant,Module,CC,TP,Final,Moyenne,Statut\n' :
      language === 'ar' ? 
      'الطالب,المعرف,الوحدة,CC,TP,نهائي,المتوسط,الحالة\n' :
      'Student,Identifier,Module,CC,TP,Final,Average,Status\n';

    getFilteredGrades().forEach(grade => {
      csvContent += `${grade.name},${grade.identifier},${grade.module},${grade.cc},${grade.tp},${grade.final},${grade.average},${grade.status}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grades_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'validé': return 'text-green-600 bg-green-100';
      case 'rattrapage': return 'text-orange-600 bg-orange-100';
      case 'ajourné': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getGradeColor = (grade: number) => {
    if (grade >= 15) return 'text-green-600 font-bold';
    if (grade >= 12) return 'text-blue-600';
    if (grade >= 10) return 'text-yellow-600';
    if (grade >= 8) return 'text-orange-600';
    return 'text-red-600 font-bold';
  };

  const globalStats = getGlobalStats();
  const moduleStats = getModuleStats();

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <ChefDeFiliereHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {language === 'fr' ? 'Gestion des Notes' : language === 'ar' ? 'إدارة الدرجات' : 'Grade Management'}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Global Statistics */}
          <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
            <CardHeader className="bg-blue-50 border-b border-blue-200">
              <CardTitle className="text-xl font-bold text-blue-800">
                {language === 'fr' ? 'Statistiques Globales' : language === 'ar' ? 'الإحصائيات العامة' : 'Global Statistics'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{globalStats.total}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Total notes' : language === 'ar' ? 'إجمالي الدرجات' : 'Total Grades'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{globalStats.validated}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Validés' : language === 'ar' ? 'المعتمدون' : 'Validated'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{globalStats.retake}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Rattrapages' : language === 'ar' ? 'دورات تعويضية' : 'Retakes'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">{globalStats.failed}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Ajournés' : language === 'ar' ? 'المؤجلون' : 'Failed'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{globalStats.averageGeneral}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Moyenne générale' : language === 'ar' ? 'المتوسط العام' : 'General Average'}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Filters */}
          <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-2xl font-bold text-brown-800">
                {language === 'fr' ? 'Filtres' : language === 'ar' ? 'فلاتر' : 'Filters'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'fr' ? 'Module' : language === 'ar' ? 'الوحدة' : 'Module'}
                  </label>
                  <select
                    value={selectedModule}
                    onChange={(e) => setSelectedModule(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                  >
                    {modules.map(module => (
                      <option key={module.id} value={module.id}>{module.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'fr' ? 'Année' : language === 'ar' ? 'السنة' : 'Year'}
                  </label>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                  >
                    {years.map(year => (
                      <option key={year.id} value={year.id}>{year.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'fr' ? 'Statut' : language === 'ar' ? 'الحالة' : 'Status'}
                  </label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                  >
                    {statuses.map(status => (
                      <option key={status.id} value={status.id}>{status.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'fr' ? 'Recherche' : language === 'ar' ? 'بحث' : 'Search'}
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder={language === 'fr' ? 'Rechercher...' : language === 'ar' ? 'بحث...' : 'Search...'}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className={`w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500 ${language === 'ar' ? 'text-right' : ''}`}
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleExportGrades}
                  variant="outline"
                >
                  <Download className="w-4 h-4 mr-2 flex-shrink-0" />
                  {language === 'fr' ? 'Exporter les notes' : language === 'ar' ? 'تصدير الدرجات' : 'Export Grades'}
                </Button>
                <Button
                  onClick={handleFinalizeSession}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Save className="w-4 h-4 mr-2 flex-shrink-0" />
                  {language === 'fr' ? 'Finaliser la session' : language === 'ar' ? 'إنهاء الجلسة' : 'Finalize Session'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowModuleStats(!showModuleStats)}
                >
                  <Filter className="w-4 h-4 mr-2 flex-shrink-0" />
                  {showModuleStats ? (language === 'fr' ? 'Cacher stats' : language === 'ar' ? 'إخفاء الإحصائيات' : 'Hide Stats') : (language === 'fr' ? 'Voir stats modules' : language === 'ar' ? 'عرض إحصائيات الوحدات' : 'Show Module Stats')}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Module Statistics */}
          {showModuleStats && (
            <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
              <CardHeader className="bg-purple-50 border-b border-purple-200">
                <CardTitle className="text-xl font-bold text-purple-800">
                  {language === 'fr' ? 'Statistiques par Module' : language === 'ar' ? 'إحصائيات حسب الوحدة' : 'Statistics by Module'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="border border-gray-200 px-4 py-2 text-left">{language === 'fr' ? 'Module' : language === 'ar' ? 'الوحدة' : 'Module'}</th>
                        <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Étudiants' : language === 'ar' ? 'الطلاب' : 'Students'}</th>
                        <th className="border border-gray-200 px-4 py-2 text-center">CC</th>
                        <th className="border border-gray-200 px-4 py-2 text-center">TP</th>
                        <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Final' : language === 'ar' ? 'نهائي' : 'Final'}</th>
                        <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Moyenne' : language === 'ar' ? 'المتوسط' : 'Average'}</th>
                        <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Validés' : language === 'ar' ? 'المعتمدون' : 'Validated'}</th>
                        <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Rattrapages' : language === 'ar' ? 'دورات تعويضية' : 'Retakes'}</th>
                        <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Ajournés' : language === 'ar' ? 'المؤجلون' : 'Failed'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {moduleStats.map(stat => (
                        <tr key={stat.moduleCode} className="hover:bg-gray-50">
                          <td className="border border-gray-200 px-4 py-2 font-medium">{stat.module}</td>
                          <td className="border border-gray-200 px-4 py-2 text-center">{stat.totalStudents}</td>
                          <td className="border border-gray-200 px-4 py-2 text-center">{stat.averageCC}</td>
                          <td className="border border-gray-200 px-4 py-2 text-center">{stat.averageTP}</td>
                          <td className="border border-gray-200 px-4 py-2 text-center">{stat.averageFinal}</td>
                          <td className="border border-gray-200 px-4 py-2 text-center font-bold">{stat.averageGeneral}</td>
                          <td className="border border-gray-200 px-4 py-2 text-center text-green-600">{stat.validatedCount}</td>
                          <td className="border border-gray-200 px-4 py-2 text-center text-orange-600">{stat.retakeCount}</td>
                          <td className="border border-gray-200 px-4 py-2 text-center text-red-600">{stat.failedCount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Grades Table */}
          <Card className="shadow-lg border-brown-200 overflow-hidden">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-2xl font-bold text-brown-800">
                {language === 'fr' ? 'Liste des Notes' : language === 'ar' ? 'قائمة الدرجات' : 'Grades List'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              {getFilteredGrades().length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">
                    {language === 'fr' ? 'Aucune note trouvée pour les filtres sélectionnés' : 
                     language === 'ar' ? 'لم يتم العثور على درجات للفلاتر المحددة' : 
                     'No grades found for the selected filters'}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-700">
                          {language === 'fr' ? 'Étudiant' : language === 'ar' ? 'الطالب' : 'Student'}
                        </th>
                        <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-700">
                          {language === 'fr' ? 'Module' : language === 'ar' ? 'الوحدة' : 'Module'}
                        </th>
                        <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">CC</th>
                        <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">TP</th>
                        <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">
                          {language === 'fr' ? 'Final' : language === 'ar' ? 'نهائي' : 'Final'}
                        </th>
                        <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">
                          {language === 'fr' ? 'Moyenne' : language === 'ar' ? 'المتوسط' : 'Average'}
                        </th>
                        <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">
                          {language === 'fr' ? 'Statut' : language === 'ar' ? 'الحالة' : 'Status'}
                        </th>
                        <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">
                          {language === 'fr' ? 'Actions' : language === 'ar' ? 'إجراءات' : 'Actions'}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {getFilteredGrades().map(grade => (
                        <tr key={grade.id} className="hover:bg-gray-50">
                          <td className="border border-gray-200 px-4 py-3">
                            <div>
                              <div className="font-medium text-gray-800">{grade.name}</div>
                              <div className="text-sm text-gray-600">{grade.identifier}</div>
                            </div>
                          </td>
                          <td className="border border-gray-200 px-4 py-3">
                            <div>
                              <div className="font-medium">{grade.module}</div>
                              <div className="text-sm text-gray-600">{grade.year}</div>
                            </div>
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            {editingGrade === grade.id ? (
                              <input
                                type="number"
                                min="0"
                                max="20"
                                value={grade.cc}
                                onChange={(e) => handleSaveGrade(grade.id, 'cc', Number(e.target.value))}
                                className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                              />
                            ) : (
                              <span className={getGradeColor(grade.cc)}>{grade.cc}</span>
                            )}
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            {editingGrade === grade.id ? (
                              <input
                                type="number"
                                min="0"
                                max="20"
                                value={grade.tp}
                                onChange={(e) => handleSaveGrade(grade.id, 'tp', Number(e.target.value))}
                                className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                              />
                            ) : (
                              <span className={getGradeColor(grade.tp)}>{grade.tp}</span>
                            )}
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            {editingGrade === grade.id ? (
                              <input
                                type="number"
                                min="0"
                                max="20"
                                value={grade.final}
                                onChange={(e) => handleSaveGrade(grade.id, 'final', Number(e.target.value))}
                                className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                              />
                            ) : (
                              <span className={getGradeColor(grade.final)}>{grade.final}</span>
                            )}
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <span className={`font-bold ${getGradeColor(grade.average)}`}>{grade.average}</span>
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(grade.status)}`}>
                              {grade.status}
                            </span>
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            {editingGrade === grade.id ? (
                              <div className="flex gap-1 justify-center">
                                <Button size="sm" onClick={() => setEditingGrade(null)} className="bg-green-600 hover:bg-green-700">
                                  <Save className="w-3 h-3" />
                                </Button>
                                <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                                  <X className="w-3 h-3" />
                                </Button>
                              </div>
                            ) : (
                              <Button size="sm" variant="outline" onClick={() => handleEditGrade(grade.id)}>
                                <Edit className="w-3 h-3 mr-1" />
                                {language === 'fr' ? 'Modifier' : language === 'ar' ? 'تعديل' : 'Edit'}
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default ChefDeFiliereGrades;
