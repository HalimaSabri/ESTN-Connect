import { ProfesseurHeader } from "@/components/ProfesseurHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Calendar, Clock, Users, CheckCircle, XCircle, AlertCircle, Download, Search } from 'lucide-react';

interface AttendanceRecord {
  id: string;
  date: string;
  time: string;
  module: string;
  moduleCode: string;
  level: string;
  filiere: string;
  room: string;
  students: StudentAttendance[];
}

interface StudentAttendance {
  id: string;
  name: string;
  identifier: string;
  status: 'present' | 'absent' | 'justified';
  reason?: string;
  email?: string;
}

const ProfesseurAbsences = () => {
  const { language, t } = useLanguage();
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingSession, setEditingSession] = useState<string | null>(null);
  const [attendanceData, setAttendanceData] = useState<Record<string, Record<string, 'present' | 'absent' | 'justified'>>>({});

  // Sample attendance data
  const attendanceRecords: AttendanceRecord[] = [
    {
      id: '1',
      date: '2025-11-23',
      time: '08:00 - 10:00',
      module: language === 'fr' ? 'Programmation Web' : language === 'ar' ? 'برمجة الويب' : 'Web Programming',
      moduleCode: 'PW101',
      level: language === 'fr' ? '2ème année' : language === 'ar' ? 'السنة الثانية' : '2nd year',
      filiere: 'DAWM',
      room: 'B101',
      students: [
        {
          id: '1',
          name: 'Ahmed Bennani',
          identifier: 'DAWM2022001',
          status: 'present',
          email: 'ahmed.bennani@estn.ma'
        },
        {
          id: '2',
          name: 'Fatima Zahra Alami',
          identifier: 'DAWM2022002',
          status: 'present',
          email: 'fatima.alami@estn.ma'
        },
        {
          id: '3',
          name: 'Mohammed Saidi',
          identifier: 'DAWM2022003',
          status: 'absent',
          email: 'mohammed.saidi@estn.ma'
        },
        {
          id: '4',
          name: 'Aicha El Fari',
          identifier: 'DAWM2022004',
          status: 'present',
          email: 'aicha.elfari@estn.ma'
        }
      ]
    },
    {
      id: '2',
      date: '2025-11-23',
      time: '10:30 - 12:30',
      module: language === 'fr' ? 'Bases de Données' : language === 'ar' ? 'قواعد البيانات' : 'Databases',
      moduleCode: 'BD201',
      level: language === 'fr' ? '1ère année' : language === 'ar' ? 'السنة الأولى' : '1st year',
      filiere: 'DAWM',
      room: 'A203',
      students: [
        {
          id: '5',
          name: 'Youssef Amrani',
          identifier: 'DAWM2021001',
          status: 'present',
          email: 'youssef.amrani@estn.ma'
        },
        {
          id: '6',
          name: 'Sara Kamali',
          identifier: 'DAWM2021002',
          status: 'justified',
          reason: language === 'fr' ? 'Certificat médical' : language === 'ar' ? 'شهادة طبية' : 'Medical certificate',
          email: 'sara.kamali@estn.ma'
        },
        {
          id: '7',
          name: 'Omar Zahraoui',
          identifier: 'DAWM2021003',
          status: 'present',
          email: 'omar.zahraoui@estn.ma'
        }
      ]
    },
    {
      id: '3',
      date: '2025-11-22',
      time: '14:00 - 16:00',
      module: language === 'fr' ? 'Réseaux' : language === 'ar' ? 'الشبكات' : 'Networks',
      moduleCode: 'RS301',
      level: language === 'fr' ? '3ème année' : language === 'ar' ? 'السنة الثالثة' : '3rd year',
      filiere: 'DAWM',
      room: 'C105',
      students: [
        {
          id: '8',
          name: 'Hassan Bennani',
          identifier: 'DAWM2020001',
          status: 'present',
          email: 'hassan.bennani@estn.ma'
        },
        {
          id: '9',
          name: 'Noura Alami',
          identifier: 'DAWM2020002',
          status: 'absent',
          email: 'noura.alami@estn.ma'
        }
      ]
    }
  ];

  const modules = [
    { id: 'all', name: language === 'fr' ? 'Tous les modules' : language === 'ar' ? 'جميع الوحدات' : 'All Modules' },
    { id: 'PW101', name: 'PW101 - Programmation Web' },
    { id: 'BD201', name: 'BD201 - Bases de Données' },
    { id: 'RS301', name: 'RS301 - Réseaux' },
    { id: 'IA401', name: 'IA401 - Intelligence Artificielle' }
  ];

  const getFilteredRecords = () => {
    let filtered = attendanceRecords;

    if (selectedModule !== 'all') {
      filtered = filtered.filter(record => record.moduleCode === selectedModule);
    }

    if (selectedDate) {
      filtered = filtered.filter(record => record.date === selectedDate);
    }

    if (searchTerm) {
      filtered = filtered.filter(record =>
        record.module.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.moduleCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.students.some(student => 
          student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.identifier.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    return filtered.sort((a, b) => {
      const dateCompare = b.date.localeCompare(a.date);
      if (dateCompare !== 0) return dateCompare;
      return b.time.localeCompare(a.time);
    });
  };

  const handleAttendanceChange = (sessionId: string, studentId: string, status: 'present' | 'absent' | 'justified') => {
    const updatedData = { ...attendanceData };
    if (!updatedData[sessionId]) {
      updatedData[sessionId] = {};
    }
    updatedData[sessionId][studentId] = status;
    setAttendanceData(updatedData);
  };

  const handleSaveAttendance = (sessionId: string) => {
    // In a real application, this would save to a backend
    alert(language === 'fr' ? 'Présence enregistrée avec succès!' : 
          language === 'ar' ? 'تم تسجيل الحضور بنجاح!' : 
          'Attendance saved successfully!');
    setEditingSession(null);
  };

  const getAttendanceStats = (record: AttendanceRecord) => {
    const present = record.students.filter(s => 
      attendanceData[record.id]?.[s.id] === 'present' || 
      (s.status === 'present' && !attendanceData[record.id]?.[s.id])
    ).length;
    
    const absent = record.students.filter(s => 
      attendanceData[record.id]?.[s.id] === 'absent' || 
      (s.status === 'absent' && !attendanceData[record.id]?.[s.id])
    ).length;
    
    const justified = record.students.filter(s => 
      attendanceData[record.id]?.[s.id] === 'justified' || 
      (s.status === 'justified' && !attendanceData[record.id]?.[s.id])
    ).length;

    return { present, absent, justified };
  };

  const handleDownloadReport = () => {
    let csvContent = language === 'fr' ? 
      'Date,Heure,Module,Nom étudiant,Identifiant,Statut,Raison\n' :
      language === 'ar' ? 
      'التاريخ,الوقت,الوحدة,اسم الطالب,المعرف,الحالة,السبب\n' :
      'Date,Time,Module,Student Name,ID,Status,Reason\n';

    getFilteredRecords().forEach(record => {
      record.students.forEach(student => {
        const currentStatus = attendanceData[record.id]?.[student.id] || student.status;
        const statusText = currentStatus === 'present' ? 
          (language === 'fr' ? 'Présent' : language === 'ar' ? 'حاضر' : 'Present') :
          currentStatus === 'absent' ? 
          (language === 'fr' ? 'Absent' : language === 'ar' ? 'غائب' : 'Absent') :
          (language === 'fr' ? 'Justifié' : language === 'ar' ? 'مبرر' : 'Justified');
        
        csvContent += `${record.date},${record.time},${record.module},${student.name},${student.identifier},${statusText},${student.reason || ''}\n`;
      });
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_report_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <ProfesseurHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {t('absences')}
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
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
                    {language === 'fr' ? 'Date' : language === 'ar' ? 'التاريخ' : 'Date'}
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                  />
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

              <Button
                onClick={handleDownloadReport}
                className="bg-green-600 hover:bg-green-700"
              >
                <Download className="w-4 h-4 mr-2 flex-shrink-0" />
                {language === 'fr' ? 'Télécharger le rapport' : language === 'ar' ? 'تحميل التقرير' : 'Download Report'}
              </Button>
            </CardContent>
          </Card>

          {/* Attendance Records */}
          <div className="space-y-6">
            {getFilteredRecords().map(record => {
              const stats = getAttendanceStats(record);
              const isEditing = editingSession === record.id;
              
              return (
                <Card key={record.id} className="shadow-lg border-brown-200 overflow-hidden">
                  <CardHeader className="bg-blue-50 border-b border-blue-200">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                      <div>
                        <CardTitle className="text-xl font-bold text-blue-800 mb-2">
                          {record.module} - {record.moduleCode}
                        </CardTitle>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {record.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {record.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {record.level} - {record.filiere}
                          </span>
                          <span>{record.room}</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-green-600">{stats.present}</div>
                          <div className="text-xs text-gray-600">{language === 'fr' ? 'Présents' : language === 'ar' ? 'الحضور' : 'Present'}</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-red-600">{stats.absent}</div>
                          <div className="text-xs text-gray-600">{language === 'fr' ? 'Absents' : language === 'ar' ? 'الغياب' : 'Absent'}</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-orange-600">{stats.justified}</div>
                          <div className="text-xs text-gray-600">{language === 'fr' ? 'Justifiés' : language === 'ar' ? 'المبرر' : 'Justified'}</div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      {record.students.map(student => {
                        const currentStatus = attendanceData[record.id]?.[student.id] || student.status;
                        
                        return (
                          <div key={student.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-brown-200 rounded-full flex items-center justify-center">
                                <Users className="w-4 h-4 text-brown-600" />
                              </div>
                              <div>
                                <div className="font-medium text-gray-800">{student.name}</div>
                                <div className="text-sm text-gray-600">{student.identifier}</div>
                                {student.reason && (
                                  <div className="text-xs text-orange-600 mt-1">{student.reason}</div>
                                )}
                              </div>
                            </div>
                            
                            {isEditing ? (
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant={currentStatus === 'present' ? 'default' : 'outline'}
                                  onClick={() => handleAttendanceChange(record.id, student.id, 'present')}
                                  className="bg-green-600 hover:bg-green-700 text-white"
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant={currentStatus === 'absent' ? 'default' : 'outline'}
                                  onClick={() => handleAttendanceChange(record.id, student.id, 'absent')}
                                  className="bg-red-600 hover:bg-red-700 text-white"
                                >
                                  <XCircle className="w-4 h-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant={currentStatus === 'justified' ? 'default' : 'outline'}
                                  onClick={() => handleAttendanceChange(record.id, student.id, 'justified')}
                                  className="bg-orange-600 hover:bg-orange-700 text-white"
                                >
                                  <AlertCircle className="w-4 h-4" />
                                </Button>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2">
                                {currentStatus === 'present' && (
                                  <span className="flex items-center gap-1 text-green-600">
                                    <CheckCircle className="w-4 h-4" />
                                    {language === 'fr' ? 'Présent' : language === 'ar' ? 'حاضر' : 'Present'}
                                  </span>
                                )}
                                {currentStatus === 'absent' && (
                                  <span className="flex items-center gap-1 text-red-600">
                                    <XCircle className="w-4 h-4" />
                                    {language === 'fr' ? 'Absent' : language === 'ar' ? 'غائب' : 'Absent'}
                                  </span>
                                )}
                                {currentStatus === 'justified' && (
                                  <span className="flex items-center gap-1 text-orange-600">
                                    <AlertCircle className="w-4 h-4" />
                                    {language === 'fr' ? 'Justifié' : language === 'ar' ? 'مبرر' : 'Justified'}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      {isEditing ? (
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleSaveAttendance(record.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            {language === 'fr' ? 'Enregistrer' : language === 'ar' ? 'حفظ' : 'Save'}
                          </Button>
                          <Button
                            onClick={() => setEditingSession(null)}
                            variant="outline"
                          >
                            {language === 'fr' ? 'Annuler' : language === 'ar' ? 'إلغاء' : 'Cancel'}
                          </Button>
                        </div>
                      ) : (
                        <Button
                          onClick={() => setEditingSession(record.id)}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          {language === 'fr' ? 'Prendre la présence' : language === 'ar' ? 'أخذ الحضور' : 'Take Attendance'}
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {getFilteredRecords().length === 0 && (
            <Card className="shadow-lg border-brown-200 overflow-hidden">
              <CardContent className="p-12 text-center">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  {language === 'fr' ? 'Aucune séance trouvée pour les filtres sélectionnés' : 
                   language === 'ar' ? 'لم يتم العثور على أي حصة للفلاتر المحددة' : 
                   'No sessions found for the selected filters'}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProfesseurAbsences;
