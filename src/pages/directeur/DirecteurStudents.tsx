import { DirecteurHeader } from "@/components/DirecteurHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Search, User, Mail, BookOpen, Calendar, Clock, Users, Eye, Filter, Download, MapPin, Phone, Award, AlertCircle, TrendingUp, TrendingDown } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  year: '1ère' | '2ème';
  averageGrade: number;
  totalAbsences: number;
  status: 'active' | 'repeat' | 'dropped' | 'graduated';
  enrollDate: string;
  modules: string[];
  grades: { module: string; grade: number; status: string }[];
  attendance: { date: string; status: string; module: string }[];
}

const DirecteurStudents = () => {
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [filterYear, setFilterYear] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Sample data for students
  const students: Student[] = [
    {
      id: '1',
      name: 'Mohammed Alami',
      email: 'mohammed.alami@estn.ma',
      phone: '+212 612-345-678',
      department: language === 'fr' ? 'Génie Informatique' : language === 'ar' ? 'هندسة المعلوماتية' : 'Computer Engineering',
      year: '1ère',
      averageGrade: 14.5,
      totalAbsences: 3,
      status: 'active',
      enrollDate: '2023-09-01',
      modules: ['PW101', 'BD201', 'RS301'],
      grades: [
        { module: 'PW101', grade: 15, status: 'A' },
        { module: 'BD201', grade: 14, status: 'B' },
        { module: 'RS301', grade: 14.5, status: 'B' }
      ],
      attendance: [
        { date: '2024-01-15', status: 'present', module: 'PW101' },
        { date: '2024-01-16', status: 'absent', module: 'BD201' },
        { date: '2024-01-17', status: 'present', module: 'RS301' }
      ]
    },
    {
      id: '2',
      name: 'Fatima Zahra',
      email: 'fatima.zahra@estn.ma',
      phone: '+212 612-345-679',
      department: language === 'fr' ? 'Génie Électrique' : language === 'ar' ? 'هندسة كهربائية' : 'Electrical Engineering',
      year: '2ème',
      averageGrade: 16.2,
      totalAbsences: 1,
      status: 'active',
      enrollDate: '2022-09-01',
      modules: ['EE101', 'EE201', 'EE301'],
      grades: [
        { module: 'EE101', grade: 17, status: 'A' },
        { module: 'EE201', grade: 16, status: 'A' },
        { module: 'EE301', grade: 15.5, status: 'B' }
      ],
      attendance: [
        { date: '2024-01-15', status: 'present', module: 'EE101' },
        { date: '2024-01-16', status: 'present', module: 'EE201' },
        { date: '2024-01-17', status: 'present', module: 'EE301' }
      ]
    },
    {
      id: '3',
      name: 'Ahmed Benali',
      email: 'ahmed.benali@estn.ma',
      phone: '+212 612-345-680',
      department: language === 'fr' ? 'Génie Civil' : language === 'ar' ? 'هندسة مدنية' : 'Civil Engineering',
      year: '1ère',
      averageGrade: 11.8,
      totalAbsences: 8,
      status: 'repeat',
      enrollDate: '2023-09-01',
      modules: ['GC101', 'GC201', 'GC301'],
      grades: [
        { module: 'GC101', grade: 12, status: 'C' },
        { module: 'GC201', grade: 11.5, status: 'C' },
        { module: 'GC301', grade: 12, status: 'C' }
      ],
      attendance: [
        { date: '2024-01-15', status: 'absent', module: 'GC101' },
        { date: '2024-01-16', status: 'present', module: 'GC201' },
        { date: '2024-01-17', status: 'absent', module: 'GC301' }
      ]
    },
    {
      id: '4',
      name: 'Amina Rachid',
      email: 'amina.rachid@estn.ma',
      phone: '+212 612-345-681',
      department: language === 'fr' ? 'Gestion et Commerce' : language === 'ar' ? 'إدارة وتجارة' : 'Business Management',
      year: '2ème',
      averageGrade: 13.9,
      totalAbsences: 2,
      status: 'active',
      enrollDate: '2022-09-01',
      modules: ['MG101', 'MG201', 'MG301'],
      grades: [
        { module: 'MG101', grade: 14, status: 'B' },
        { module: 'MG201', grade: 13.5, status: 'B' },
        { module: 'MG301', grade: 14.2, status: 'B' }
      ],
      attendance: [
        { date: '2024-01-15', status: 'present', module: 'MG101' },
        { date: '2024-01-16', status: 'present', module: 'MG201' },
        { date: '2024-01-17', status: 'absent', module: 'MG301' }
      ]
    }
  ];

  const departments = [
    { id: 'all', name: language === 'fr' ? 'Tous les départements' : language === 'ar' ? 'جميع الأقسام' : 'All Departments' },
    { id: 'computer', name: language === 'fr' ? 'Génie Informatique' : language === 'ar' ? 'هندسة المعلوماتية' : 'Computer Engineering' },
    { id: 'electrical', name: language === 'fr' ? 'Génie Électrique' : language === 'ar' ? 'هندسة كهربائية' : 'Electrical Engineering' },
    { id: 'civil', name: language === 'fr' ? 'Génie Civil' : language === 'ar' ? 'هندسة مدنية' : 'Civil Engineering' },
    { id: 'business', name: language === 'fr' ? 'Gestion et Commerce' : language === 'ar' ? 'إدارة وتجارة' : 'Business Management' }
  ];

  const years = [
    { id: 'all', name: language === 'fr' ? 'Toutes les années' : language === 'ar' ? 'جميع السنوات' : 'All Years' },
    { id: '1', name: language === 'fr' ? '1ère année' : language === 'ar' ? 'السنة الأولى' : '1st Year' },
    { id: '2', name: language === 'fr' ? '2ème année' : language === 'ar' ? 'السنة الثانية' : '2nd Year' }
  ];

  const statuses = [
    { id: 'all', name: language === 'fr' ? 'Tous les statuts' : language === 'ar' ? 'جميع الحالات' : 'All Statuses' },
    { id: 'active', name: language === 'fr' ? 'Actif' : language === 'ar' ? 'نشط' : 'Active' },
    { id: 'repeat', name: language === 'fr' ? 'Redoublant' : language === 'ar' ? 'راسب' : 'Repeat' },
    { id: 'dropped', name: language === 'fr' ? 'Abandonné' : language === 'ar' ? 'منسحب' : 'Dropped' },
    { id: 'graduated', name: language === 'fr' ? 'Diplômé' : language === 'ar' ? 'خريج' : 'Graduated' }
  ];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'all' || student.department.includes(departments.find(d => d.id === filterDepartment)?.name || '');
    const matchesYear = filterYear === 'all' || student.year.includes(filterYear === '1' ? '1ère' : '2ème');
    const matchesStatus = filterStatus === 'all' || student.status === filterStatus;
    return matchesSearch && matchesDepartment && matchesYear && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'repeat': return 'text-yellow-600 bg-yellow-100';
      case 'dropped': return 'text-red-600 bg-red-100';
      case 'graduated': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return language === 'fr' ? 'Actif' : language === 'ar' ? 'نشط' : 'Active';
      case 'repeat': return language === 'fr' ? 'Redoublant' : language === 'ar' ? 'راسب' : 'Repeat';
      case 'dropped': return language === 'fr' ? 'Abandonné' : language === 'ar' ? 'منسحب' : 'Dropped';
      case 'graduated': return language === 'fr' ? 'Diplômé' : language === 'ar' ? 'خريج' : 'Graduated';
      default: return status;
    }
  };

  const getGradeColor = (grade: number) => {
    if (grade >= 16) return 'text-green-600 bg-green-100';
    if (grade >= 14) return 'text-blue-600 bg-blue-100';
    if (grade >= 12) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const exportStudents = () => {
    alert(language === 'fr' ? 'Exportation des données des étudiants...' :
          language === 'ar' ? 'تصدير بيانات الطلاب...' :
          'Exporting student data...');
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <DirecteurHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {language === 'fr' ? 'Visualisation des Étudiants' : language === 'ar' ? 'عرض الطلاب' : 'Student Visualization'}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={language === 'fr' ? 'Rechercher un étudiant...' : language === 'ar' ? 'البحث عن طالب...' : 'Search for a student...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500 ${language === 'ar' ? 'pr-10 pl-4' : ''}`}
              />
            </div>
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
            >
              {departments.map(dept => (
                <option key={dept.id} value={dept.id}>{dept.name}</option>
              ))}
            </select>
            <select
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
            >
              {years.map(year => (
                <option key={year.id} value={year.id}>{year.name}</option>
              ))}
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
            >
              {statuses.map(status => (
                <option key={status.id} value={status.id}>{status.name}</option>
              ))}
            </select>
            <Button onClick={exportStudents} className="bg-brown-600 hover:bg-brown-700">
              <Download className="w-4 h-4 mr-2" />
              {language === 'fr' ? 'Exporter' : language === 'ar' ? 'تصدير' : 'Export'}
            </Button>
          </div>

          {/* Students Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredStudents.map((student) => (
              <Card key={student.id} className="shadow-lg border-brown-200 hover:shadow-xl transition-shadow">
                <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 border-b border-brown-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl font-bold text-brown-800">{student.name}</CardTitle>
                      <Badge className={`mt-2 ${getStatusColor(student.status)}`}>
                        {getStatusText(student.status)}
                      </Badge>
                    </div>
                    <div className="w-12 h-12 bg-brown-200 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-brown-600" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  {/* Contact Info */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Mail className="w-4 h-4" />
                      <span>{student.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span>{student.phone}</span>
                    </div>
                  </div>

                  {/* Academic Info */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-2 bg-gray-50 rounded">
                      <BookOpen className="w-4 h-4 text-gray-600 mx-auto mb-1" />
                      <div className="text-sm font-bold text-gray-800">{student.department}</div>
                      <div className="text-xs text-gray-600">{student.year}</div>
                    </div>
                    <div className="text-center p-2 bg-gray-50 rounded">
                      <Calendar className="w-4 h-4 text-gray-600 mx-auto mb-1" />
                      <div className="text-sm font-bold text-gray-800">{new Date(student.enrollDate).getFullYear()}</div>
                      <div className="text-xs text-gray-600">{language === 'fr' ? 'Inscription' : language === 'ar' ? 'تسجيل' : 'Enrollment'}</div>
                    </div>
                  </div>

                  {/* Performance */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-2 bg-green-50 rounded">
                      <Award className="w-4 h-4 text-green-600 mx-auto mb-1" />
                      <div className="text-sm font-bold text-green-800">{student.averageGrade.toFixed(1)}</div>
                      <div className="text-xs text-green-600">{language === 'fr' ? 'Moyenne' : language === 'ar' ? 'المتوسط' : 'Average'}</div>
                    </div>
                    <div className="text-center p-2 bg-orange-50 rounded">
                      <AlertCircle className="w-4 h-4 text-orange-600 mx-auto mb-1" />
                      <div className="text-sm font-bold text-orange-800">{student.totalAbsences}</div>
                      <div className="text-xs text-orange-600">{language === 'fr' ? 'Absences' : language === 'ar' ? 'غيابات' : 'Absences'}</div>
                    </div>
                  </div>

                  {/* Modules Preview */}
                  <div className="mb-4">
                    <div className="text-sm font-semibold text-gray-700 mb-2">
                      {language === 'fr' ? 'Modules' : language === 'ar' ? 'الوحدات' : 'Modules'}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {student.modules.slice(0, 3).map((module, index) => (
                        <span key={index} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {module}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button 
                    onClick={() => setSelectedStudent(student)}
                    className="w-full bg-brown-600 hover:bg-brown-700"
                    variant="outline"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    {language === 'fr' ? 'Voir les détails' : language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Student Detail Modal */}
          {selectedStudent && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-brown-800">{selectedStudent.name}</h2>
                    <Button 
                      onClick={() => setSelectedStudent(null)}
                      variant="outline"
                      className="text-gray-500 hover:text-gray-700"
                    >
                      ✕
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Personal Information */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">{language === 'fr' ? 'Informations personnelles' : language === 'ar' ? 'معلومات شخصية' : 'Personal Information'}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Email' : language === 'ar' ? 'البريد الإلكتروني' : 'Email'}:</span>
                          <p className="text-gray-800">{selectedStudent.email}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Téléphone' : language === 'ar' ? 'الهاتف' : 'Phone'}:</span>
                          <p className="text-gray-800">{selectedStudent.phone}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Date d\'inscription' : language === 'ar' ? 'تاريخ التسجيل' : 'Enrollment Date'}:</span>
                          <p className="text-gray-800">{new Date(selectedStudent.enrollDate).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Statut' : language === 'ar' ? 'الحالة' : 'Status'}:</span>
                          <Badge className={getStatusColor(selectedStudent.status)}>
                            {getStatusText(selectedStudent.status)}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Academic Information */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">{language === 'fr' ? 'Informations académiques' : language === 'ar' ? 'معلومات أكاديمية' : 'Academic Information'}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Département' : language === 'ar' ? 'القسم' : 'Department'}:</span>
                          <p className="text-gray-800">{selectedStudent.department}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Année' : language === 'ar' ? 'السنة' : 'Year'}:</span>
                          <p className="text-gray-800">{selectedStudent.year}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Moyenne générale' : language === 'ar' ? 'المتوسط العام' : 'Average Grade'}:</span>
                          <Badge className={getGradeColor(selectedStudent.averageGrade)}>
                            {selectedStudent.averageGrade.toFixed(1)}
                          </Badge>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Total des absences' : language === 'ar' ? 'إجمالي الغيابات' : 'Total Absences'}:</span>
                          <p className="text-gray-800">{selectedStudent.totalAbsences}</p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Grades */}
                    <Card className="md:col-span-2">
                      <CardHeader>
                        <CardTitle className="text-lg">{language === 'fr' ? 'Notes par module' : language === 'ar' ? 'الدرجات حسب الوحدة' : 'Grades by Module'}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="bg-gray-50">
                                <th className="border border-gray-200 px-4 py-2 text-left">{language === 'fr' ? 'Module' : language === 'ar' ? 'الوحدة' : 'Module'}</th>
                                <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Note' : language === 'ar' ? 'الدرجة' : 'Grade'}</th>
                                <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Statut' : language === 'ar' ? 'الحالة' : 'Status'}</th>
                              </tr>
                            </thead>
                            <tbody>
                              {selectedStudent.grades.map((grade, index) => (
                                <tr key={index} className="hover:bg-gray-50">
                                  <td className="border border-gray-200 px-4 py-2">{grade.module}</td>
                                  <td className="border border-gray-200 px-4 py-2 text-center">
                                    <Badge className={getGradeColor(grade.grade)}>
                                      {grade.grade.toFixed(1)}
                                    </Badge>
                                  </td>
                                  <td className="border border-gray-200 px-4 py-2 text-center">
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                                      grade.status === 'A' ? 'text-green-600 bg-green-100' :
                                      grade.status === 'B' ? 'text-blue-600 bg-blue-100' :
                                      grade.status === 'C' ? 'text-yellow-600 bg-yellow-100' :
                                      'text-red-600 bg-red-100'
                                    }`}>
                                      {grade.status}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Attendance */}
                    <Card className="md:col-span-2">
                      <CardHeader>
                        <CardTitle className="text-lg">{language === 'fr' ? 'Historique des absences' : language === 'ar' ? 'سجل الغيابات' : 'Attendance History'}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="bg-gray-50">
                                <th className="border border-gray-200 px-4 py-2 text-left">{language === 'fr' ? 'Date' : language === 'ar' ? 'التاريخ' : 'Date'}</th>
                                <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Module' : language === 'ar' ? 'الوحدة' : 'Module'}</th>
                                <th className="border border-gray-200 px-4 py-2 text-center">{language === 'fr' ? 'Statut' : language === 'ar' ? 'الحالة' : 'Status'}</th>
                              </tr>
                            </thead>
                            <tbody>
                              {selectedStudent.attendance.map((record, index) => (
                                <tr key={index} className="hover:bg-gray-50">
                                  <td className="border border-gray-200 px-4 py-2">{new Date(record.date).toLocaleDateString()}</td>
                                  <td className="border border-gray-200 px-4 py-2 text-center">{record.module}</td>
                                  <td className="border border-gray-200 px-4 py-2 text-center">
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                                      record.status === 'present' ? 'text-green-600 bg-green-100' :
                                      'text-red-600 bg-red-100'
                                    }`}>
                                      {record.status === 'present' ? 
                                        (language === 'fr' ? 'Présent' : language === 'ar' ? 'حاضر' : 'Present') :
                                        (language === 'fr' ? 'Absent' : language === 'ar' ? 'غائب' : 'Absent')
                                      }
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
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

export default DirecteurStudents;
