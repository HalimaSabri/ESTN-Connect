import { ChefDeFiliereHeader } from "@/components/ChefDeFiliereHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Users, Search, Download, Eye, Mail, Phone, Calendar, AlertCircle, TrendingUp, TrendingDown, FileText, Filter } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  email: string;
  cin: string;
  identifier: string;
  year: '1ère' | '2ème' | '3ème';
  totalAbsences: number;
  averageGrade: number;
  status: 'actif' | 'redoublant' | 'exclu' | 'diplômé';
  phone?: string;
  modules: string[];
  grades: Record<string, { cc: number; tp: number; final: number; average: number }>;
  absences: Array<{ date: string; module: string; reason?: string; justified: boolean }>;
}

const ChefDeFiliereStudents = () => {
  const { language, t } = useLanguage();
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  // Sample students data
  const studentsData: Student[] = [
    {
      id: '1',
      name: 'Ahmed Bennani',
      email: 'ahmed.bennani@estn.ma',
      cin: 'AB123456',
      identifier: 'DAWM2022001',
      year: '2ème',
      totalAbsences: 5,
      averageGrade: 15.2,
      status: 'actif',
      phone: '+212 6 12 34 56 78',
      modules: ['PW101', 'BD201', 'RS301', 'IA401'],
      grades: {
        'PW101': { cc: 16, tp: 15, final: 14, average: 15.0 },
        'BD201': { cc: 14, tp: 16, final: 15, average: 15.0 },
        'RS301': { cc: 15, tp: 14, final: 16, average: 15.0 },
        'IA401': { cc: 17, tp: 16, final: 15, average: 16.0 }
      },
      absences: [
        { date: '2025-11-20', module: 'PW101', reason: 'Maladie', justified: true },
        { date: '2025-11-15', module: 'BD201', justified: false },
        { date: '2025-11-10', module: 'RS301', reason: 'Raison familiale', justified: true },
        { date: '2025-11-05', module: 'IA401', justified: false },
        { date: '2025-10-28', module: 'PW101', justified: false }
      ]
    },
    {
      id: '2',
      name: 'Fatima Zahra Alami',
      email: 'fatima.alami@estn.ma',
      cin: 'FA789012',
      identifier: 'DAWM2022002',
      year: '2ème',
      totalAbsences: 2,
      averageGrade: 17.8,
      status: 'actif',
      phone: '+212 6 98 76 54 32',
      modules: ['PW101', 'BD201', 'RS301', 'IA401'],
      grades: {
        'PW101': { cc: 18, tp: 17, final: 16, average: 16.9 },
        'BD201': { cc: 19, tp: 18, final: 18, average: 18.3 },
        'RS301': { cc: 17, tp: 18, final: 17, average: 17.3 },
        'IA401': { cc: 18, tp: 19, final: 18, average: 18.3 }
      },
      absences: [
        { date: '2025-11-12', module: 'RS301', reason: 'Maladie', justified: true },
        { date: '2025-10-30', module: 'BD201', justified: false }
      ]
    },
    {
      id: '3',
      name: 'Mohammed Saidi',
      email: 'mohammed.saidi@estn.ma',
      cin: 'MS345678',
      identifier: 'DAWM2022003',
      year: '2ème',
      totalAbsences: 12,
      averageGrade: 10.5,
      status: 'redoublant',
      phone: '+212 6 45 67 89 01',
      modules: ['PW101', 'BD201', 'RS301', 'IA401'],
      grades: {
        'PW101': { cc: 12, tp: 14, final: 13, average: 13.1 },
        'BD201': { cc: 10, tp: 11, final: 10, average: 10.3 },
        'RS301': { cc: 11, tp: 10, final: 10, average: 10.3 },
        'IA401': { cc: 9, tp: 10, final: 8, average: 9.0 }
      },
      absences: [
        { date: '2025-11-22', module: 'IA401', justified: false },
        { date: '2025-11-18', module: 'PW101', justified: false },
        { date: '2025-11-14', module: 'BD201', justified: false },
        { date: '2025-11-08', module: 'RS301', reason: 'Maladie', justified: true },
        { date: '2025-11-01', module: 'IA401', justified: false },
        { date: '2025-10-25', module: 'PW101', justified: false },
        { date: '2025-10-20', module: 'BD201', justified: false },
        { date: '2025-10-15', module: 'RS301', justified: false },
        { date: '2025-10-10', module: 'IA401', reason: 'Raison familiale', justified: true },
        { date: '2025-10-05', module: 'PW101', justified: false },
        { date: '2025-09-28', module: 'BD201', justified: false },
        { date: '2025-09-20', module: 'RS301', justified: false }
      ]
    },
    {
      id: '4',
      name: 'Aicha El Fari',
      email: 'aicha.elfari@estn.ma',
      cin: 'EF901234',
      identifier: 'DAWM2021001',
      year: '1ère',
      totalAbsences: 3,
      averageGrade: 14.7,
      status: 'actif',
      phone: '+212 6 23 45 67 89',
      modules: ['PW101', 'BD201', 'RS301'],
      grades: {
        'PW101': { cc: 15, tp: 14, final: 15, average: 14.7 },
        'BD201': { cc: 16, tp: 15, final: 14, average: 15.0 },
        'RS301': { cc: 14, tp: 15, final: 14, average: 14.3 }
      },
      absences: [
        { date: '2025-11-19', module: 'BD201', reason: 'Maladie', justified: true },
        { date: '2025-11-06', module: 'PW101', justified: false },
        { date: '2025-10-22', module: 'RS301', justified: false }
      ]
    },
    {
      id: '5',
      name: 'Youssef Amrani',
      email: 'youssef.amrani@estn.ma',
      cin: 'YA567890',
      identifier: 'DAWM2023001',
      year: '3ème',
      totalAbsences: 1,
      averageGrade: 16.3,
      status: 'actif',
      phone: '+212 6 34 56 78 90',
      modules: ['PW101', 'BD201', 'RS301', 'IA401'],
      grades: {
        'PW101': { cc: 16, tp: 15, final: 17, average: 16.0 },
        'BD201': { cc: 17, tp: 16, final: 16, average: 16.3 },
        'RS301': { cc: 15, tp: 16, final: 17, average: 16.0 },
        'IA401': { cc: 17, tp: 18, final: 16, average: 17.0 }
      },
      absences: [
        { date: '2025-11-13', module: 'IA401', reason: 'Maladie', justified: true }
      ]
    },
    {
      id: '6',
      name: 'Sara Kamali',
      email: 'sara.kamali@estn.ma',
      cin: 'SK234567',
      identifier: 'DAWM2023002',
      year: '3ème',
      totalAbsences: 8,
      averageGrade: 11.2,
      status: 'exclu',
      phone: '+212 6 56 78 90 12',
      modules: ['PW101', 'BD201', 'RS301', 'IA401'],
      grades: {
        'PW101': { cc: 10, tp: 11, final: 10, average: 10.3 },
        'BD201': { cc: 11, tp: 10, final: 9, average: 10.0 },
        'RS301': { cc: 12, tp: 11, final: 10, average: 11.0 },
        'IA401': { cc: 10, tp: 11, final: 9, average: 10.0 }
      },
      absences: [
        { date: '2025-11-21', module: 'PW101', justified: false },
        { date: '2025-11-17', module: 'BD201', justified: false },
        { date: '2025-11-11', module: 'RS301', justified: false },
        { date: '2025-11-07', module: 'IA401', reason: 'Maladie', justified: true },
        { date: '2025-10-29', module: 'PW101', justified: false },
        { date: '2025-10-24', module: 'BD201', justified: false },
        { date: '2025-10-18', module: 'RS301', justified: false },
        { date: '2025-10-12', module: 'IA401', justified: false }
      ]
    }
  ];

  const years = [
    { id: 'all', name: language === 'fr' ? 'Toutes les années' : language === 'ar' ? 'جميع السنوات' : 'All Years' },
    { id: '1ère', name: language === 'fr' ? '1ère année' : language === 'ar' ? 'السنة الأولى' : '1st Year' },
    { id: '2ème', name: language === 'fr' ? '2ème année' : language === 'ar' ? 'السنة الثانية' : '2nd Year' },
    { id: '3ème', name: language === 'fr' ? '3ème année' : language === 'ar' ? 'السنة الثالثة' : '3rd Year' }
  ];

  const statuses = [
    { id: 'all', name: language === 'fr' ? 'Tous les statuts' : language === 'ar' ? 'جميع الحالات' : 'All Statuses' },
    { id: 'actif', name: language === 'fr' ? 'Actif' : language === 'ar' ? 'نشط' : 'Active' },
    { id: 'redoublant', name: language === 'fr' ? 'Redoublant' : language === 'ar' ? 'معيد' : 'Repeating' },
    { id: 'exclu', name: language === 'fr' ? 'Exclu' : language === 'ar' ? 'مستبعد' : 'Excluded' },
    { id: 'diplômé', name: language === 'fr' ? 'Diplômé' : language === 'ar' ? 'خريج' : 'Graduated' }
  ];

  const getFilteredStudents = () => {
    let filtered = studentsData;

    if (selectedYear !== 'all') {
      filtered = filtered.filter(student => student.year === selectedYear);
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(student => student.status === selectedStatus);
    }

    if (searchTerm) {
      filtered = filtered.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.cin.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.identifier.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered.sort((a, b) => a.name.localeCompare(b.name));
  };

  const getStatistics = () => {
    const total = studentsData.length;
    const active = studentsData.filter(s => s.status === 'actif').length;
    const repeating = studentsData.filter(s => s.status === 'redoublant').length;
    const excluded = studentsData.filter(s => s.status === 'exclu').length;
    const averageAbsences = (studentsData.reduce((sum, s) => sum + s.totalAbsences, 0) / total).toFixed(1);
    const averageGrade = (studentsData.reduce((sum, s) => sum + s.averageGrade, 0) / total).toFixed(1);

    return { total, active, repeating, excluded, averageAbsences, averageGrade };
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'actif': return 'text-green-600 bg-green-100';
      case 'redoublant': return 'text-orange-600 bg-orange-100';
      case 'exclu': return 'text-red-600 bg-red-100';
      case 'diplômé': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'actif': return <TrendingUp className="w-4 h-4" />;
      case 'redoublant': return <AlertCircle className="w-4 h-4" />;
      case 'exclu': return <TrendingDown className="w-4 h-4" />;
      case 'diplômé': return <FileText className="w-4 h-4" />;
      default: return <Users className="w-4 h-4" />;
    }
  };

  const handleExportPDF = () => {
    // In a real application, this would generate and download a PDF
    alert(language === 'fr' ? 'Export PDF en cours de développement...' : 
          language === 'ar' ? 'تصدير PDF قيد التطوير...' : 
          'PDF export under development...');
  };

  const handleExportExcel = () => {
    let csvContent = language === 'fr' ? 
      'Nom,Email,CIN,Identifiant,Année,Absences,Moyenne,Statut\n' :
      language === 'ar' ? 
      'الاسم,البريد الإلكتروني,رقم البطاقة الوطنية,المعرف,السنة,الغيابات,المتوسط,الحالة\n' :
      'Name,Email,CIN,Identifier,Year,Absences,Average,Status\n';

    getFilteredStudents().forEach(student => {
      csvContent += `${student.name},${student.email},${student.cin},${student.identifier},${student.year},${student.totalAbsences},${student.averageGrade},${student.status}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `students_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const handleViewDetails = (student: Student) => {
    setSelectedStudent(student);
    setShowDetails(true);
  };

  const stats = getStatistics();

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <ChefDeFiliereHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {language === 'fr' ? 'Gestion des Étudiants' : language === 'ar' ? 'إدارة الطلاب' : 'Student Management'}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Statistics */}
          <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
            <CardHeader className="bg-blue-50 border-b border-blue-200">
              <CardTitle className="text-xl font-bold text-blue-800">
                {language === 'fr' ? 'Statistiques de la Filière' : language === 'ar' ? 'إحصائيات التخصص' : 'Department Statistics'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Total' : language === 'ar' ? 'الإجمالي' : 'Total'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{stats.active}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Actifs' : language === 'ar' ? 'النشطون' : 'Active'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{stats.repeating}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Redoublants' : language === 'ar' ? 'المعيدون' : 'Repeating'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">{stats.excluded}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Exclus' : language === 'ar' ? 'المستبعدون' : 'Excluded'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{stats.averageAbsences}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Absences moy.' : language === 'ar' ? 'متوسط الغيابات' : 'Avg. Absences'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">{stats.averageGrade}</div>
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

                <div className="flex items-end">
                  <div className="flex gap-2 w-full">
                    <Button
                      onClick={handleExportPDF}
                      variant="outline"
                      className="flex-1"
                    >
                      <Download className="w-4 h-4 mr-2 flex-shrink-0" />
                      PDF
                    </Button>
                    <Button
                      onClick={handleExportExcel}
                      variant="outline"
                      className="flex-1"
                    >
                      <Download className="w-4 h-4 mr-2 flex-shrink-0" />
                      Excel
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Students List */}
          <Card className="shadow-lg border-brown-200 overflow-hidden">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-2xl font-bold text-brown-800">
                {language === 'fr' ? 'Liste des Étudiants' : language === 'ar' ? 'قائمة الطلاب' : 'Students List'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              {getFilteredStudents().length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">
                    {language === 'fr' ? 'Aucun étudiant trouvé pour les filtres sélectionnés' : 
                     language === 'ar' ? 'لم يتم العثور على طلاب للفلاتر المحددة' : 
                     'No students found for the selected filters'}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-700">
                          {language === 'fr' ? 'Nom complet' : language === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                        </th>
                        <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-700">
                          {language === 'fr' ? 'Email' : language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                        </th>
                        <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-700">
                          {language === 'fr' ? 'CIN / Identifiant' : language === 'ar' ? 'بطاقة الهوية / المعرف' : 'CIN / ID'}
                        </th>
                        <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">
                          {language === 'fr' ? 'Année' : language === 'ar' ? 'السنة' : 'Year'}
                        </th>
                        <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">
                          {language === 'fr' ? 'Absences' : language === 'ar' ? 'الغيابات' : 'Absences'}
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
                      {getFilteredStudents().map(student => (
                        <tr key={student.id} className="hover:bg-gray-50">
                          <td className="border border-gray-200 px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-brown-200 rounded-full flex items-center justify-center">
                                <Users className="w-4 h-4 text-brown-600" />
                              </div>
                              <div>
                                <div className="font-medium text-gray-800">{student.name}</div>
                                {student.phone && (
                                  <div className="text-xs text-gray-600 flex items-center gap-1">
                                    <Phone className="w-3 h-3" />
                                    {student.phone}
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="border border-gray-200 px-4 py-3">
                            <div className="flex items-center gap-1">
                              <Mail className="w-4 h-4 text-gray-400" />
                              <span className="text-sm">{student.email}</span>
                            </div>
                          </td>
                          <td className="border border-gray-200 px-4 py-3">
                            <div className="text-sm">
                              <div className="font-medium">{student.cin}</div>
                              <div className="text-gray-600">{student.identifier}</div>
                            </div>
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                              {student.year}
                            </span>
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <div className={`font-medium ${student.totalAbsences > 10 ? 'text-red-600' : student.totalAbsences > 5 ? 'text-yellow-600' : 'text-green-600'}`}>
                              {student.totalAbsences}
                            </div>
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <div className={`font-medium ${student.averageGrade < 10 ? 'text-red-600' : student.averageGrade >= 15 ? 'text-green-600' : 'text-yellow-600'}`}>
                              {student.averageGrade}
                            </div>
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(student.status)}`}>
                              {getStatusIcon(student.status)}
                              {student.status}
                            </span>
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <Button
                              size="sm"
                              onClick={() => handleViewDetails(student)}
                              className="bg-blue-600 hover:bg-blue-700"
                            >
                              <Eye className="w-4 h-4 mr-1" />
                              {language === 'fr' ? 'Détails' : language === 'ar' ? 'التفاصيل' : 'Details'}
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Student Details Modal */}
          {showDetails && selectedStudent && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedStudent.name}</h2>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{selectedStudent.identifier}</span>
                        <span>{selectedStudent.email}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedStudent.status)}`}>
                          {selectedStudent.status}
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => setShowDetails(false)}
                    >
                      {language === 'fr' ? 'Fermer' : language === 'ar' ? 'إغلاق' : 'Close'}
                    </Button>
                  </div>

                  {/* Tabs for different views */}
                  <div className="space-y-6">
                    {/* General Info */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">
                          {language === 'fr' ? 'Informations générales' : language === 'ar' ? 'معلومات عامة' : 'General Information'}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="font-medium">{language === 'fr' ? 'CIN:' : language === 'ar' ? 'بطاقة الهوية:' : 'CIN:'}</span> {selectedStudent.cin}
                          </div>
                          <div>
                            <span className="font-medium">{language === 'fr' ? 'Année:' : language === 'ar' ? 'السنة:' : 'Year:'}</span> {selectedStudent.year}
                          </div>
                          <div>
                            <span className="font-medium">{language === 'fr' ? 'Téléphone:' : language === 'ar' ? 'الهاتف:' : 'Phone:'}</span> {selectedStudent.phone || 'N/A'}
                          </div>
                          <div>
                            <span className="font-medium">{language === 'fr' ? 'Total absences:' : language === 'ar' ? 'إجمالي الغيابات:' : 'Total absences:'}</span> {selectedStudent.totalAbsences}
                          </div>
                          <div>
                            <span className="font-medium">{language === 'fr' ? 'Moyenne générale:' : language === 'ar' ? 'المتوسط العام:' : 'General average:'}</span> {selectedStudent.averageGrade}
                          </div>
                          <div>
                            <span className="font-medium">{language === 'fr' ? 'Modules:' : language === 'ar' ? 'الوحدات:' : 'Modules:'}</span> {selectedStudent.modules.join(', ')}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Grades */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">
                          {language === 'fr' ? 'Notes par module' : language === 'ar' ? 'الدرجات حسب الوحدة' : 'Grades by Module'}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="bg-gray-50">
                                <th className="border border-gray-200 px-4 py-2 text-left">{language === 'fr' ? 'Module' : language === 'ar' ? 'الوحدة' : 'Module'}</th>
                                <th className="border border-gray-200 px-4 py-2 text-center">CC</th>
                                <th className="border border-gray-200 px-4 py-2 text-center">TP</th>
                                <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Final' : language === 'ar' ? 'نهائي' : 'Final'}</th>
                                <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Moyenne' : language === 'ar' ? 'المتوسط' : 'Average'}</th>
                              </tr>
                            </thead>
                            <tbody>
                              {Object.entries(selectedStudent.grades).map(([module, grades]) => (
                                <tr key={module}>
                                  <td className="border border-gray-200 px-4 py-2 font-medium">{module}</td>
                                  <td className="border border-gray-200 px-4 py-2 text-center">{grades.cc}</td>
                                  <td className="border border-gray-200 px-4 py-2 text-center">{grades.tp}</td>
                                  <td className="border border-gray-200 px-4 py-2 text-center">{grades.final}</td>
                                  <td className="border border-gray-200 px-4 py-2 text-center font-medium">{grades.average}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Absences */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">
                          {language === 'fr' ? 'Historique des absences' : language === 'ar' ? 'سجل الغيابات' : 'Absence History'}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {selectedStudent.absences.map((absence, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                              <div className="flex items-center gap-3">
                                <Calendar className="w-4 h-4 text-gray-500" />
                                <span>{absence.date}</span>
                                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">{absence.module}</span>
                                {absence.reason && (
                                  <span className="text-sm text-gray-600">{absence.reason}</span>
                                )}
                              </div>
                              <span className={`px-2 py-1 rounded text-xs ${absence.justified ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {absence.justified ? (language === 'fr' ? 'Justifiée' : language === 'ar' ? 'مبررة' : 'Justified') : (language === 'fr' ? 'Non justifiée' : language === 'ar' ? 'غير مبررة' : 'Unjustified')}
                              </span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ChefDeFiliereStudents;
