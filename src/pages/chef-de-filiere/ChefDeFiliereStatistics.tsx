import { ChefDeFiliereHeader } from "@/components/ChefDeFiliereHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { TrendingUp, TrendingDown, Users, BookOpen, Calendar, Clock, Award, AlertCircle, Download, Filter, FileText, Target, Activity } from 'lucide-react';

interface ModuleStats {
  name: string;
  code: string;
  students: number;
  averageGrade: number;
  successRate: number;
  absenceRate: number;
  professor: string;
  coefficient: number;
  totalHours: number;
}

interface YearlyStats {
  year: string;
  totalStudents: number;
  successRate: number;
  averageGrade: number;
  totalModules: number;
  totalProfessors: number;
  graduationRate: number;
  dropoutRate: number;
}

const ChefDeFiliereStatistics = () => {
  const { language, t } = useLanguage();
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [showDetails, setShowDetails] = useState(false);

  // Sample statistics data
  const moduleStats: ModuleStats[] = [
    {
      name: 'Programmation Web',
      code: 'PW101',
      students: 48,
      averageGrade: 14.2,
      successRate: 92,
      absenceRate: 8,
      professor: 'Dr. Mohammed Alami',
      coefficient: 3,
      totalHours: 60
    },
    {
      name: 'Bases de Données',
      code: 'BD201',
      students: 48,
      averageGrade: 13.8,
      successRate: 88,
      absenceRate: 12,
      professor: 'Dr. Fatima Zahra',
      coefficient: 3,
      totalHours: 60
    },
    {
      name: 'Réseaux',
      code: 'RS301',
      students: 48,
      averageGrade: 12.5,
      successRate: 85,
      absenceRate: 15,
      professor: 'Dr. Youssef Amrani',
      coefficient: 2,
      totalHours: 45
    },
    {
      name: 'Intelligence Artificielle',
      code: 'IA401',
      students: 48,
      averageGrade: 13.1,
      successRate: 87,
      absenceRate: 10,
      professor: 'Dr. Sara Kamali',
      coefficient: 2,
      totalHours: 45
    }
  ];

  const yearlyStats: YearlyStats[] = [
    {
      year: '2020-2021',
      totalStudents: 45,
      successRate: 85,
      averageGrade: 12.8,
      totalModules: 12,
      totalProfessors: 8,
      graduationRate: 82,
      dropoutRate: 5
    },
    {
      year: '2021-2022',
      totalStudents: 48,
      successRate: 88,
      averageGrade: 13.2,
      totalModules: 14,
      totalProfessors: 10,
      graduationRate: 85,
      dropoutRate: 4
    },
    {
      year: '2022-2023',
      totalStudents: 52,
      successRate: 90,
      averageGrade: 13.8,
      totalModules: 15,
      totalProfessors: 12,
      graduationRate: 88,
      dropoutRate: 3
    },
    {
      year: '2023-2024',
      totalStudents: 48,
      successRate: 92,
      averageGrade: 14.1,
      totalModules: 16,
      totalProfessors: 14,
      graduationRate: 90,
      dropoutRate: 2
    }
  ];

  const years = [
    { id: 'all', name: language === 'fr' ? 'Toutes les années' : language === 'ar' ? 'جميع السنوات' : 'All Years' },
    { id: '2023-2024', name: '2023-2024' },
    { id: '2022-2023', name: '2022-2023' },
    { id: '2021-2022', name: '2021-2022' },
    { id: '2020-2021', name: '2020-2021' }
  ];

  const modules = [
    { id: 'all', name: language === 'fr' ? 'Tous les modules' : language === 'ar' ? 'جميع الوحدات' : 'All Modules' },
    { id: 'PW101', name: 'PW101 - Programmation Web' },
    { id: 'BD201', name: 'BD201 - Bases de Données' },
    { id: 'RS301', name: 'RS301 - Réseaux' },
    { id: 'IA401', name: 'IA401 - Intelligence Artificielle' }
  ];

  const getFilteredModuleStats = () => {
    if (selectedModule === 'all') return moduleStats;
    return moduleStats.filter(module => module.code === selectedModule);
  };

  const getFilteredYearlyStats = () => {
    if (selectedYear === 'all') return yearlyStats;
    return yearlyStats.filter(year => year.year === selectedYear);
  };

  const getCurrentYearStats = () => {
    const current = yearlyStats[yearlyStats.length - 1];
    const previous = yearlyStats[yearlyStats.length - 2];
    
    return {
      totalStudents: current.totalStudents,
      successRate: current.successRate,
      averageGrade: current.averageGrade,
      totalModules: current.totalModules,
      totalProfessors: current.totalProfessors,
      graduationRate: current.graduationRate,
      dropoutRate: current.dropoutRate,
      successRateChange: current.successRate - previous.successRate,
      averageGradeChange: current.averageGrade - previous.averageGrade,
      graduationRateChange: current.graduationRate - previous.graduationRate,
      dropoutRateChange: current.dropoutRate - previous.dropoutRate
    };
  };

  const getOverallStats = () => {
    const filteredModules = getFilteredModuleStats();
    const totalStudents = filteredModules.reduce((sum, m) => sum + m.students, 0) / filteredModules.length;
    const overallAverage = filteredModules.reduce((sum, m) => sum + m.averageGrade, 0) / filteredModules.length;
    const overallSuccessRate = filteredModules.reduce((sum, m) => sum + m.successRate, 0) / filteredModules.length;
    const overallAbsenceRate = filteredModules.reduce((sum, m) => sum + m.absenceRate, 0) / filteredModules.length;
    const totalHours = filteredModules.reduce((sum, m) => sum + m.totalHours, 0);

    return {
      totalStudents: Math.round(totalStudents),
      overallAverage: overallAverage.toFixed(1),
      overallSuccessRate: Math.round(overallSuccessRate),
      overallAbsenceRate: Math.round(overallAbsenceRate),
      totalHours,
      moduleCount: filteredModules.length
    };
  };

  const handleExportStats = () => {
    let csvContent = language === 'fr' ? 
      'Module,Étudiants,Moyenne,Taux de réussite,Taux d\'absence,Professeur,Coefficient,Heures\n' :
      language === 'ar' ? 
      'الوحدة,الطلاب,المتوسط,معدل النجاح,معدل الغياب,الأستاذ,المعامل,الساعات\n' :
      'Module,Students,Average,Success Rate,Absence Rate,Professor,Coefficient,Hours\n';

    getFilteredModuleStats().forEach(module => {
      csvContent += `${module.name},${module.students},${module.averageGrade},${module.successRate}%,${module.absenceRate}%,${module.professor},${module.coefficient},${module.totalHours}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `statistics_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const currentStats = getCurrentYearStats();
  const overallStats = getOverallStats();

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <ChefDeFiliereHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {language === 'fr' ? 'Statistiques de la Filière' : language === 'ar' ? 'إحصائيات التخصص' : 'Department Statistics'}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Filters */}
          <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-2xl font-bold text-brown-800">
                {language === 'fr' ? 'Filtres' : language === 'ar' ? 'فلاتر' : 'Filters'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'fr' ? 'Année académique' : language === 'ar' ? 'السنة الأكاديمية' : 'Academic Year'}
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
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleExportStats}
                  variant="outline"
                >
                  <Download className="w-4 h-4 mr-2 flex-shrink-0" />
                  {language === 'fr' ? 'Exporter les statistiques' : language === 'ar' ? 'تصدير الإحصائيات' : 'Export Statistics'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowDetails(!showDetails)}
                >
                  <Filter className="w-4 h-4 mr-2 flex-shrink-0" />
                  {showDetails ? (language === 'fr' ? 'Vue simplifiée' : language === 'ar' ? 'عرض مبسط' : 'Simple View') : (language === 'fr' ? 'Vue détaillée' : language === 'ar' ? 'عرض مفصل' : 'Detailed View')}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="shadow-lg border-blue-200 overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Users className="w-8 h-8 text-blue-600" />
                  <span className={`text-sm font-medium ${currentStats.successRateChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {currentStats.successRateChange >= 0 ? '+' : ''}{currentStats.successRateChange}%
                  </span>
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-2">{overallStats.totalStudents}</div>
                <div className="text-sm text-gray-600">{language === 'fr' ? 'Étudiants actifs' : language === 'ar' ? 'الطلاب النشطون' : 'Active Students'}</div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-green-200 overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Award className="w-8 h-8 text-green-600" />
                  <span className={`text-sm font-medium ${currentStats.averageGradeChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {currentStats.averageGradeChange >= 0 ? '+' : ''}{currentStats.averageGradeChange}
                  </span>
                </div>
                <div className="text-3xl font-bold text-green-600 mb-2">{overallStats.overallAverage}</div>
                <div className="text-sm text-gray-600">{language === 'fr' ? 'Moyenne générale' : language === 'ar' ? 'المتوسط العام' : 'General Average'}</div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-purple-200 overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Target className="w-8 h-8 text-purple-600" />
                  <span className={`text-sm font-medium ${currentStats.graduationRateChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {currentStats.graduationRateChange >= 0 ? '+' : ''}{currentStats.graduationRateChange}%
                  </span>
                </div>
                <div className="text-3xl font-bold text-purple-600 mb-2">{currentStats.graduationRate}%</div>
                <div className="text-sm text-gray-600">{language === 'fr' ? 'Taux de réussite' : language === 'ar' ? 'معدل النجاح' : 'Success Rate'}</div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-orange-200 overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <AlertCircle className="w-8 h-8 text-orange-600" />
                  <span className={`text-sm font-medium ${currentStats.dropoutRateChange <= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {currentStats.dropoutRateChange >= 0 ? '+' : ''}{currentStats.dropoutRateChange}%
                  </span>
                </div>
                <div className="text-3xl font-bold text-orange-600 mb-2">{currentStats.dropoutRate}%</div>
                <div className="text-sm text-gray-600">{language === 'fr' ? 'Taux d\'abandon' : language === 'ar' ? 'معدل التسرب' : 'Dropout Rate'}</div>
              </CardContent>
            </Card>
          </div>

          {/* Module Statistics */}
          <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
            <CardHeader className="bg-blue-50 border-b border-blue-200">
              <CardTitle className="text-xl font-bold text-blue-800">
                {language === 'fr' ? 'Statistiques par Module' : language === 'ar' ? 'إحصائيات حسب الوحدة' : 'Module Statistics'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left">{language === 'fr' ? 'Module' : language === 'ar' ? 'الوحدة' : 'Module'}</th>
                      <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Étudiants' : language === 'ar' ? 'الطلاب' : 'Students'}</th>
                      <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Moyenne' : language === 'ar' ? 'المتوسط' : 'Average'}</th>
                      <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Réussite' : language === 'ar' ? 'النجاح' : 'Success'}</th>
                      <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Absences' : language === 'ar' ? 'الغيابات' : 'Absences'}</th>
                      <th className="border border-gray-200 px-4 py-3 text-left">{language === 'fr' ? 'Professeur' : language === 'ar' ? 'الأستاذ' : 'Professor'}</th>
                      {showDetails && (
                        <>
                          <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Coeff.' : language === 'ar' ? 'معامل' : 'Coeff.'}</th>
                          <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Heures' : language === 'ar' ? 'ساعات' : 'Hours'}</th>
                        </>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {getFilteredModuleStats().map(module => (
                      <tr key={module.code} className="hover:bg-gray-50">
                        <td className="border border-gray-200 px-4 py-3 font-medium">{module.name}</td>
                        <td className="border border-gray-200 px-4 py-3 text-center">{module.students}</td>
                        <td className="border border-gray-200 px-4 py-3 text-center">
                          <span className={`font-bold ${module.averageGrade >= 14 ? 'text-green-600' : module.averageGrade >= 12 ? 'text-blue-600' : module.averageGrade >= 10 ? 'text-yellow-600' : 'text-red-600'}`}>
                            {module.averageGrade}
                          </span>
                        </td>
                        <td className="border border-gray-200 px-4 py-3 text-center">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${module.successRate >= 90 ? 'text-green-600 bg-green-100' : module.successRate >= 80 ? 'text-blue-600 bg-blue-100' : module.successRate >= 70 ? 'text-yellow-600 bg-yellow-100' : 'text-red-600 bg-red-100'}`}>
                            {module.successRate}%
                          </span>
                        </td>
                        <td className="border border-gray-200 px-4 py-3 text-center">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${module.absenceRate <= 5 ? 'text-green-600 bg-green-100' : module.absenceRate <= 10 ? 'text-yellow-600 bg-yellow-100' : 'text-red-600 bg-red-100'}`}>
                            {module.absenceRate}%
                          </span>
                        </td>
                        <td className="border border-gray-200 px-4 py-3 text-sm">{module.professor}</td>
                        {showDetails && (
                          <>
                            <td className="border border-gray-200 px-4 py-3 text-center">{module.coefficient}</td>
                            <td className="border border-gray-200 px-4 py-3 text-center">{module.totalHours}</td>
                          </>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Yearly Trends */}
          <Card className="shadow-lg border-brown-200 overflow-hidden">
            <CardHeader className="bg-purple-50 border-b border-purple-200">
              <CardTitle className="text-xl font-bold text-purple-800">
                {language === 'fr' ? 'Évolution Annuelle' : language === 'ar' ? 'التطور السنوي' : 'Yearly Trends'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className={`w-full border-collapse ${language === 'ar' ? 'direction-rtl' : ''}`}>
                  <thead>
                    <tr className="bg-gray-50">
                      <th className={`border border-gray-200 px-4 py-3 ${language === 'ar' ? 'text-right' : 'text-left'}`}>{language === 'fr' ? 'Année' : language === 'ar' ? 'السنة' : 'Year'}</th>
                      <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Étudiants' : language === 'ar' ? 'الطلاب' : 'Students'}</th>
                      <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Réussite' : language === 'ar' ? 'النجاح' : 'Success'}</th>
                      <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Moyenne' : language === 'ar' ? 'المتوسط' : 'Average'}</th>
                      <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Diplôme' : language === 'ar' ? 'شهادة' : 'Graduation'}</th>
                      <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Abandon' : language === 'ar' ? 'تسرب' : 'Dropout'}</th>
                      {showDetails && (
                        <>
                          <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Modules' : language === 'ar' ? 'وحدات' : 'Modules'}</th>
                          <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Professeurs' : language === 'ar' ? 'أساتذة' : 'Professors'}</th>
                        </>
                      )}
                    </tr>
                  </thead>
                  <tbody className={language === 'ar' ? 'direction-rtl' : ''}>
                    {getFilteredYearlyStats().map((year, index) => {
                      const prevYear = getFilteredYearlyStats()[index - 1];
                      return (
                        <tr key={year.year} className="hover:bg-gray-50">
                          <td className={`border border-gray-200 px-4 py-3 font-medium ${language === 'ar' ? 'text-right' : 'text-left'}`}>{year.year}</td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            {year.totalStudents}
                            {prevYear && (
                              <span className={`${language === 'ar' ? 'mr-2' : 'ml-2'} text-xs ${year.totalStudents >= prevYear.totalStudents ? 'text-green-600' : 'text-red-600'}`}>
                                ({year.totalStudents >= prevYear.totalStudents ? '+' : ''}{year.totalStudents - prevYear.totalStudents})
                              </span>
                            )}
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${year.successRate >= 90 ? 'text-green-600 bg-green-100' : year.successRate >= 80 ? 'text-blue-600 bg-blue-100' : year.successRate >= 70 ? 'text-yellow-600 bg-yellow-100' : 'text-red-600 bg-red-100'}`}>
                              {year.successRate}%
                            </span>
                            {prevYear && (
                              <span className={`${language === 'ar' ? 'mr-2' : 'ml-2'} text-xs ${year.successRate >= prevYear.successRate ? 'text-green-600' : 'text-red-600'}`}>
                                ({year.successRate >= prevYear.successRate ? '+' : ''}{year.successRate - prevYear.successRate}%)
                              </span>
                            )}
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <span className={`font-bold ${year.averageGrade >= 14 ? 'text-green-600' : year.averageGrade >= 12 ? 'text-blue-600' : year.averageGrade >= 10 ? 'text-yellow-600' : 'text-red-600'}`}>
                              {year.averageGrade}
                            </span>
                            {prevYear && (
                              <span className={`${language === 'ar' ? 'mr-2' : 'ml-2'} text-xs ${year.averageGrade >= prevYear.averageGrade ? 'text-green-600' : 'text-red-600'}`}>
                                ({year.averageGrade >= prevYear.averageGrade ? '+' : ''}{(year.averageGrade - prevYear.averageGrade).toFixed(1)})
                              </span>
                            )}
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${year.graduationRate >= 90 ? 'text-green-600 bg-green-100' : year.graduationRate >= 80 ? 'text-blue-600 bg-blue-100' : year.graduationRate >= 70 ? 'text-yellow-600 bg-yellow-100' : 'text-red-600 bg-red-100'}`}>
                              {year.graduationRate}%
                            </span>
                            {prevYear && (
                              <span className={`${language === 'ar' ? 'mr-2' : 'ml-2'} text-xs ${year.graduationRate >= prevYear.graduationRate ? 'text-green-600' : 'text-red-600'}`}>
                                ({year.graduationRate >= prevYear.graduationRate ? '+' : ''}{year.graduationRate - prevYear.graduationRate}%)
                              </span>
                            )}
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${year.dropoutRate <= 3 ? 'text-green-600 bg-green-100' : year.dropoutRate <= 5 ? 'text-yellow-600 bg-yellow-100' : 'text-red-600 bg-red-100'}`}>
                              {year.dropoutRate}%
                            </span>
                            {prevYear && (
                              <span className={`${language === 'ar' ? 'mr-2' : 'ml-2'} text-xs ${year.dropoutRate <= prevYear.dropoutRate ? 'text-green-600' : 'text-red-600'}`}>
                                ({year.dropoutRate <= prevYear.dropoutRate ? '' : '+'}{(year.dropoutRate - prevYear.dropoutRate).toFixed(1)}%)
                              </span>
                            )}
                          </td>
                          {showDetails && (
                            <>
                              <td className="border border-gray-200 px-4 py-3 text-center">{year.totalModules}</td>
                              <td className="border border-gray-200 px-4 py-3 text-center">{year.totalProfessors}</td>
                            </>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Summary Statistics */}
          <Card className="shadow-lg border-brown-200 mt-8 overflow-hidden">
            <CardHeader className="bg-orange-50 border-b border-orange-200">
              <CardTitle className="text-xl font-bold text-orange-800">
                {language === 'fr' ? 'Résumé des Performances' : language === 'ar' ? 'ملخص الأداء' : 'Performance Summary'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600 mb-2">{overallStats.overallSuccessRate}%</div>
                  <div className="text-sm text-gray-600 mb-1">{language === 'fr' ? 'Taux de réussite moyen' : language === 'ar' ? 'معدل النجاح المتوسط' : 'Average Success Rate'}</div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-600 h-2 rounded-full" style={{ width: `${overallStats.overallSuccessRate}%` }}></div>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-2">{overallStats.overallAbsenceRate}%</div>
                  <div className="text-sm text-gray-600 mb-1">{language === 'fr' ? 'Taux d\'absence moyen' : language === 'ar' ? 'معدل الغياب المتوسط' : 'Average Absence Rate'}</div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${overallStats.overallAbsenceRate}%` }}></div>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 mb-2">{overallStats.totalHours}h</div>
                  <div className="text-sm text-gray-600 mb-1">{language === 'fr' ? 'Total heures enseignées' : language === 'ar' ? 'إجمالي ساعات التدريس' : 'Total Teaching Hours'}</div>
                  <div className="text-xs text-gray-500">
                    {language === 'fr' ? `Réparties sur ${overallStats.moduleCount} modules` : 
                     language === 'ar' ? `موزعة على ${overallStats.moduleCount} وحدات` : 
                     `Distributed over ${overallStats.moduleCount} modules`}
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

export default ChefDeFiliereStatistics;
