import { ChefDeFiliereHeader } from "@/components/ChefDeFiliereHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Search, Download, Edit, Save, X, AlertCircle, Users, Calendar, Clock, Filter, FileText, CheckCircle, XCircle } from 'lucide-react';

interface AbsenceRecord {
  id: string;
  studentName: string;
  studentIdentifier: string;
  module: string;
  moduleCode: string;
  date: string;
  time: string;
  duration: number;
  reason: string;
  status: 'justified' | 'unjustified' | 'pending';
  justificationDocument?: string;
  professor: string;
  year: string;
}

interface ModuleAbsenceStats {
  module: string;
  moduleCode: string;
  totalAbsences: number;
  justifiedCount: number;
  unjustifiedCount: number;
  pendingCount: number;
  attendanceRate: number;
  totalStudents: number;
}

const ChefDeFiliereAbsences = () => {
  const { language, t } = useLanguage();
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingAbsence, setEditingAbsence] = useState<string | null>(null);
  const [showModuleStats, setShowModuleStats] = useState(false);
  const [showStudentHistory, setShowStudentHistory] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  // Sample absence data
  const [absencesData, setAbsencesData] = useState<AbsenceRecord[]>([
    // PW101 - Programmation Web
    { id: '1', studentName: 'Ahmed Bennani', studentIdentifier: 'DAWM2022001', module: 'Programmation Web', moduleCode: 'PW101', date: '2024-01-15', time: '08:00', duration: 2, reason: 'Medical appointment', status: 'justified', justificationDocument: 'medical_cert.pdf', professor: 'Dr. Mohammed Alami', year: '2ème' },
    { id: '2', studentName: 'Fatima Zahra Alami', studentIdentifier: 'DAWM2022002', module: 'Programmation Web', moduleCode: 'PW101', date: '2024-01-18', time: '14:00', duration: 1, reason: 'Family emergency', status: 'unjustified', professor: 'Dr. Mohammed Alami', year: '2ème' },
    { id: '3', studentName: 'Mohammed Saidi', studentIdentifier: 'DAWM2022003', module: 'Programmation Web', moduleCode: 'PW101', date: '2024-01-20', time: '10:30', duration: 2, reason: 'Transport issue', status: 'pending', professor: 'Dr. Mohammed Alami', year: '2ème' },
    
    // BD201 - Bases de Données
    { id: '4', studentName: 'Ahmed Bennani', studentIdentifier: 'DAWM2022001', module: 'Bases de Données', moduleCode: 'BD201', date: '2024-01-22', time: '08:00', duration: 1, reason: 'Medical appointment', status: 'justified', justificationDocument: 'medical_cert2.pdf', professor: 'Dr. Fatima Zahra', year: '2ème' },
    { id: '5', studentName: 'Fatima Zahra Alami', studentIdentifier: 'DAWM2022002', module: 'Bases de Données', moduleCode: 'BD201', date: '2024-01-25', time: '14:00', duration: 2, reason: 'Sick leave', status: 'justified', justificationDocument: 'sick_leave.pdf', professor: 'Dr. Fatima Zahra', year: '2ème' },
    { id: '6', studentName: 'Mohammed Saidi', studentIdentifier: 'DAWM2022003', module: 'Bases de Données', moduleCode: 'BD201', date: '2024-01-28', time: '10:30', duration: 1, reason: 'Personal reasons', status: 'unjustified', professor: 'Dr. Fatima Zahra', year: '2ème' },
    
    // RS301 - Réseaux
    { id: '7', studentName: 'Ahmed Bennani', studentIdentifier: 'DAWM2022001', module: 'Réseaux', moduleCode: 'RS301', date: '2024-02-01', time: '08:00', duration: 2, reason: 'Family emergency', status: 'justified', justificationDocument: 'family_emergency.pdf', professor: 'Dr. Youssef Amrani', year: '2ème' },
    { id: '8', studentName: 'Youssef Amrani', studentIdentifier: 'DAWM2023001', module: 'Réseaux', moduleCode: 'RS301', date: '2024-02-05', time: '14:00', duration: 1, reason: 'Transport issue', status: 'pending', professor: 'Dr. Youssef Amrani', year: '3ème' },
    
    // IA401 - Intelligence Artificielle
    { id: '9', studentName: 'Fatima Zahra Alami', studentIdentifier: 'DAWM2022002', module: 'Intelligence Artificielle', moduleCode: 'IA401', date: '2024-02-08', time: '10:30', duration: 2, reason: 'Medical appointment', status: 'justified', justificationDocument: 'medical_cert3.pdf', professor: 'Dr. Sara Kamali', year: '2ème' },
    { id: '10', studentName: 'Mohammed Saidi', studentIdentifier: 'DAWM2022003', module: 'Intelligence Artificielle', moduleCode: 'IA401', date: '2024-02-12', time: '08:00', duration: 1, reason: 'Sick leave', status: 'justified', justificationDocument: 'sick_leave2.pdf', professor: 'Dr. Sara Kamali', year: '2ème' },
    { id: '11', studentName: 'Youssef Amrani', studentIdentifier: 'DAWM2023001', module: 'Intelligence Artificielle', moduleCode: 'IA401', date: '2024-02-15', time: '14:00', duration: 2, reason: 'Personal reasons', status: 'unjustified', professor: 'Dr. Sara Kamali', year: '3ème' }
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
    { id: 'justified', name: language === 'fr' ? 'Justifié' : language === 'ar' ? 'مبرر' : 'Justified' },
    { id: 'unjustified', name: language === 'fr' ? 'Non justifié' : language === 'ar' ? 'غير مبرر' : 'Unjustified' },
    { id: 'pending', name: language === 'fr' ? 'En attente' : language === 'ar' ? 'في انتظار' : 'Pending' }
  ];

  const getFilteredAbsences = () => {
    let filtered = absencesData;

    if (selectedModule !== 'all') {
      filtered = filtered.filter(absence => absence.moduleCode === selectedModule);
    }

    if (selectedYear !== 'all') {
      filtered = filtered.filter(absence => absence.year === selectedYear);
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(absence => absence.status === selectedStatus);
    }

    if (searchTerm) {
      filtered = filtered.filter(absence =>
        absence.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        absence.studentIdentifier.toLowerCase().includes(searchTerm.toLowerCase()) ||
        absence.module.toLowerCase().includes(searchTerm.toLowerCase()) ||
        absence.reason.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const getModuleStats = (): ModuleAbsenceStats[] => {
    const stats: Record<string, ModuleAbsenceStats> = {};
    
    absencesData.forEach(absence => {
      if (!stats[absence.moduleCode]) {
        stats[absence.moduleCode] = {
          module: absence.module,
          moduleCode: absence.moduleCode,
          totalAbsences: 0,
          justifiedCount: 0,
          unjustifiedCount: 0,
          pendingCount: 0,
          attendanceRate: 0,
          totalStudents: 0
        };
      }
      
      const stat = stats[absence.moduleCode];
      stat.totalAbsences++;
      
      if (absence.status === 'justified') stat.justifiedCount++;
      else if (absence.status === 'unjustified') stat.unjustifiedCount++;
      else stat.pendingCount++;
    });
    
    // Calculate attendance rates (mock data for total students)
    Object.values(stats).forEach(stat => {
      stat.totalStudents = Math.floor(Math.random() * 20) + 30; // Random between 30-50
      const totalPossibleHours = stat.totalStudents * 60; // Assuming 60 hours per module
      const totalAbsentHours = stat.totalAbsences * 1.5; // Average 1.5 hours per absence
      stat.attendanceRate = Number(((totalPossibleHours - totalAbsentHours) / totalPossibleHours * 100).toFixed(1));
    });
    
    return Object.values(stats);
  };

  const getGlobalStats = () => {
    const total = absencesData.length;
    const justified = absencesData.filter(a => a.status === 'justified').length;
    const unjustified = absencesData.filter(a => a.status === 'unjustified').length;
    const pending = absencesData.filter(a => a.status === 'pending').length;
    const totalHours = absencesData.reduce((sum, a) => sum + a.duration, 0);

    return { total, justified, unjustified, pending, totalHours };
  };

  const handleEditAbsence = (absenceId: string) => {
    setEditingAbsence(absenceId);
  };

  const handleSaveAbsence = (absenceId: string, field: string, value: string) => {
    setAbsencesData(prev => prev.map(absence => {
      if (absence.id === absenceId) {
        return { ...absence, [field]: value };
      }
      return absence;
    }));
  };

  const handleCancelEdit = () => {
    setEditingAbsence(null);
  };

  const handleJustifyAbsence = (absenceId: string) => {
    setAbsencesData(prev => prev.map(absence => {
      if (absence.id === absenceId) {
        return { ...absence, status: 'justified', justificationDocument: 'justified_manually.pdf' };
      }
      return absence;
    }));
    setEditingAbsence(null);
  };

  const handleViewStudentHistory = (studentIdentifier: string) => {
    setSelectedStudent(studentIdentifier);
    setShowStudentHistory(true);
  };

  const handleExportAbsences = () => {
    let csvContent = language === 'fr' ? 
      'Étudiant,Identifiant,Module,Date,Heure,Durée,Raison,Statut,Professeur\n' :
      language === 'ar' ? 
      'الطالب,المعرف,الوحدة,التاريخ,الوقت,المدة,السبب,الحالة,الأستاذ\n' :
      'Student,Identifier,Module,Date,Time,Duration,Reason,Status,Professor\n';

    getFilteredAbsences().forEach(absence => {
      csvContent += `${absence.studentName},${absence.studentIdentifier},${absence.module},${absence.date},${absence.time},${absence.duration}h,${absence.reason},${absence.status},${absence.professor}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `absences_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'justified': return 'text-green-600 bg-green-100';
      case 'unjustified': return 'text-red-600 bg-red-100';
      case 'pending': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'justified': return <CheckCircle className="w-4 h-4" />;
      case 'unjustified': return <XCircle className="w-4 h-4" />;
      case 'pending': return <AlertCircle className="w-4 h-4" />;
      default: return null;
    }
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
              {language === 'fr' ? 'Gestion des Absences' : language === 'ar' ? 'إدارة الغيابات' : 'Absence Management'}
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
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Total absences' : language === 'ar' ? 'إجمالي الغيابات' : 'Total Absences'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{globalStats.justified}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Justifiées' : language === 'ar' ? 'المبررة' : 'Justified'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">{globalStats.unjustified}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Non justifiées' : language === 'ar' ? 'غير المبررة' : 'Unjustified'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{globalStats.pending}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'En attente' : language === 'ar' ? 'في الانتظار' : 'Pending'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{globalStats.totalHours}h</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Total heures' : language === 'ar' ? 'إجمالي الساعات' : 'Total Hours'}</div>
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
                  onClick={handleExportAbsences}
                  variant="outline"
                >
                  <Download className="w-4 h-4 mr-2 flex-shrink-0" />
                  {language === 'fr' ? 'Exporter les absences' : language === 'ar' ? 'تصدير الغيابات' : 'Export Absences'}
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
                        <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Total absences' : language === 'ar' ? 'إجمالي الغيابات' : 'Total Absences'}</th>
                        <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Justifiées' : language === 'ar' ? 'المبررة' : 'Justified'}</th>
                        <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Non justifiées' : language === 'ar' ? 'غير المبررة' : 'Unjustified'}</th>
                        <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'En attente' : language === 'ar' ? 'في الانتظار' : 'Pending'}</th>
                        <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Taux assiduité' : language === 'ar' ? 'معدل الانتظام' : 'Attendance Rate'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {moduleStats.map(stat => (
                        <tr key={stat.moduleCode} className="hover:bg-gray-50">
                          <td className="border border-gray-200 px-4 py-2 font-medium">{stat.module}</td>
                          <td className="border border-gray-200 px-4 py-2 text-center">{stat.totalAbsences}</td>
                          <td className="border border-gray-200 px-4 py-2 text-center text-green-600">{stat.justifiedCount}</td>
                          <td className="border border-gray-200 px-4 py-2 text-center text-red-600">{stat.unjustifiedCount}</td>
                          <td className="border border-gray-200 px-4 py-2 text-center text-orange-600">{stat.pendingCount}</td>
                          <td className="border border-gray-200 px-4 py-2 text-center font-bold">
                            <span className={stat.attendanceRate >= 90 ? 'text-green-600' : stat.attendanceRate >= 80 ? 'text-yellow-600' : 'text-red-600'}>
                              {stat.attendanceRate}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Absences Table */}
          <Card className="shadow-lg border-brown-200 overflow-hidden">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-2xl font-bold text-brown-800">
                {language === 'fr' ? 'Liste des Absences' : language === 'ar' ? 'قائمة الغيابات' : 'Absences List'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              {getFilteredAbsences().length === 0 ? (
                <div className="text-center py-12">
                  <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">
                    {language === 'fr' ? 'Aucune absence trouvée pour les filtres sélectionnés' : 
                     language === 'ar' ? 'لم يتم العثور على غيابات للفلاتر المحددة' : 
                     'No absences found for the selected filters'}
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
                        <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">
                          {language === 'fr' ? 'Date' : language === 'ar' ? 'التاريخ' : 'Date'}
                        </th>
                        <th className="border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700">
                          {language === 'fr' ? 'Durée' : language === 'ar' ? 'المدة' : 'Duration'}
                        </th>
                        <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-700">
                          {language === 'fr' ? 'Raison' : language === 'ar' ? 'السبب' : 'Reason'}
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
                      {getFilteredAbsences().map(absence => (
                        <tr key={absence.id} className="hover:bg-gray-50">
                          <td className="border border-gray-200 px-4 py-3">
                            <div>
                              <div className="font-medium text-gray-800">{absence.studentName}</div>
                              <div className="text-sm text-gray-600">{absence.studentIdentifier}</div>
                              <div className="text-sm text-gray-600">{absence.year}</div>
                            </div>
                          </td>
                          <td className="border border-gray-200 px-4 py-3">
                            <div>
                              <div className="font-medium">{absence.module}</div>
                              <div className="text-sm text-gray-600">{absence.professor}</div>
                            </div>
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <div>
                              <div>{new Date(absence.date).toLocaleDateString()}</div>
                              <div className="text-sm text-gray-600">{absence.time}</div>
                            </div>
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            {absence.duration}h
                          </td>
                          <td className="border border-gray-200 px-4 py-3">
                            {editingAbsence === absence.id ? (
                              <input
                                type="text"
                                value={absence.reason}
                                onChange={(e) => handleSaveAbsence(absence.id, 'reason', e.target.value)}
                                className="w-full px-2 py-1 border border-gray-300 rounded"
                              />
                            ) : (
                              <span>{absence.reason}</span>
                            )}
                            {absence.justificationDocument && (
                              <div className="mt-1">
                                <FileText className="w-3 h-3 inline text-blue-500 mr-1" />
                                <span className="text-xs text-blue-600">{absence.justificationDocument}</span>
                              </div>
                            )}
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(absence.status)}`}>
                              {getStatusIcon(absence.status)}
                              {absence.status}
                            </span>
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <div className="flex gap-1 justify-center">
                              <Button size="sm" variant="outline" onClick={() => handleViewStudentHistory(absence.studentIdentifier)}>
                                {language === 'fr' ? 'Historique' : language === 'ar' ? 'السجل' : 'History'}
                              </Button>
                              {editingAbsence === absence.id ? (
                                <>
                                  <Button size="sm" onClick={() => setEditingAbsence(null)} className="bg-green-600 hover:bg-green-700">
                                    <Save className="w-3 h-3" />
                                  </Button>
                                  <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                                    <X className="w-3 h-3" />
                                  </Button>
                                </>
                              ) : (
                                <>
                                  <Button size="sm" variant="outline" onClick={() => handleEditAbsence(absence.id)}>
                                    <Edit className="w-3 h-3 mr-1" />
                                    {language === 'fr' ? 'Modifier' : language === 'ar' ? 'تعديل' : 'Edit'}
                                  </Button>
                                  {absence.status !== 'justified' && (
                                    <Button size="sm" onClick={() => handleJustifyAbsence(absence.id)} className="bg-green-600 hover:bg-green-700">
                                      <CheckCircle className="w-3 h-3 mr-1" />
                                      {language === 'fr' ? 'Justifier' : language === 'ar' ? 'تبرير' : 'Justify'}
                                    </Button>
                                  )}
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Student History Modal */}
          {showStudentHistory && selectedStudent && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">
                        {language === 'fr' ? 'Historique des absences' : language === 'ar' ? 'سجل الغيابات' : 'Absence History'}
                      </h2>
                      <p className="text-gray-600">
                        {absencesData.find(a => a.studentIdentifier === selectedStudent)?.studentName} - {selectedStudent}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => setShowStudentHistory(false)}
                    >
                      {language === 'fr' ? 'Fermer' : language === 'ar' ? 'إغلاق' : 'Close'}
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {absencesData
                      .filter(absence => absence.studentIdentifier === selectedStudent)
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .map(absence => (
                        <Card key={absence.id}>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="font-medium">{absence.module}</div>
                                <div className="text-sm text-gray-600">
                                  {new Date(absence.date).toLocaleDateString()} - {absence.time} - {absence.duration}h
                                </div>
                                <div className="text-sm text-gray-600">{absence.reason}</div>
                              </div>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(absence.status)}`}>
                                {absence.status}
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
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

export default ChefDeFiliereAbsences;
