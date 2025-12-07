import { DirecteurHeader } from "@/components/DirecteurHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Search, User, Mail, BookOpen, Calendar, Clock, Users, Eye, Filter, Download, MapPin, Phone, Award, AlertCircle } from 'lucide-react';

interface Professor {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  modules: string[];
  schedule: {
    monday: string[];
    tuesday: string[];
    wednesday: string[];
    thursday: string[];
    friday: string[];
  };
  absences: number;
  announcements: number;
  teachingLoad: number;
  averageStudentSuccess: number;
  office: string;
  hireDate: string;
  status: 'active' | 'on-leave' | 'sabbatical';
}

const DirecteurProfessors = () => {
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProfessor, setSelectedProfessor] = useState<Professor | null>(null);
  const [filterDepartment, setFilterDepartment] = useState('all');

  // Sample data for professors
  const professors: Professor[] = [
    {
      id: '1',
      name: 'Dr. Ahmed Benali',
      email: 'ahmed.benali@estn.ma',
      phone: '+212 522-123-456',
      department: language === 'fr' ? 'Génie Informatique' : language === 'ar' ? 'هندسة المعلوماتية' : 'Computer Engineering',
      modules: ['PW101 - Programmation Web', 'BD201 - Bases de Données', 'IA401 - Intelligence Artificielle'],
      schedule: {
        monday: ['08:00-10:00 PW101', '14:00-16:00 BD201'],
        tuesday: ['10:30-12:30 IA401'],
        wednesday: ['08:00-10:00 PW101', '14:00-16:00 BD201'],
        thursday: ['10:30-12:30 IA401'],
        friday: []
      },
      absences: 2,
      announcements: 8,
      teachingLoad: 12,
      averageStudentSuccess: 87.5,
      office: 'B-203',
      hireDate: '2020-09-01',
      status: 'active'
    },
    {
      id: '2',
      name: 'Dr. Fatima Zahra',
      email: 'fatima.zahra@estn.ma',
      phone: '+212 522-123-457',
      department: language === 'fr' ? 'Génie Électrique' : language === 'ar' ? 'هندسة كهربائية' : 'Electrical Engineering',
      modules: ['EE101 - Électrotechnique', 'EE201 - Électronique', 'EE301 - Automatisme'],
      schedule: {
        monday: ['10:30-12:30 EE101', '14:00-16:00 EE201'],
        tuesday: ['08:00-10:00 EE301'],
        wednesday: ['10:30-12:30 EE101', '14:00-16:00 EE201'],
        thursday: ['08:00-10:00 EE301'],
        friday: ['10:30-12:30 EE101']
      },
      absences: 1,
      announcements: 6,
      teachingLoad: 10,
      averageStudentSuccess: 82.3,
      office: 'A-105',
      hireDate: '2020-09-01',
      status: 'active'
    },
    {
      id: '3',
      name: 'Dr. Mohammed Alami',
      email: 'mohammed.alami@estn.ma',
      phone: '+212 522-123-458',
      department: language === 'fr' ? 'Génie Civil' : language === 'ar' ? 'هندسة مدنية' : 'Civil Engineering',
      modules: ['GC101 - Résistance des Matériaux', 'GC201 - Béton Armé', 'GC301 - Construction'],
      schedule: {
        monday: ['08:00-10:00 GC101', '14:00-16:00 GC201'],
        tuesday: ['10:30-12:30 GC301'],
        wednesday: ['08:00-10:00 GC101'],
        thursday: ['14:00-16:00 GC201', '10:30-12:30 GC301'],
        friday: []
      },
      absences: 3,
      announcements: 5,
      teachingLoad: 9,
      averageStudentSuccess: 79.8,
      office: 'C-301',
      hireDate: '2021-09-01',
      status: 'active'
    },
    {
      id: '4',
      name: 'Dr. Amina Rachid',
      email: 'amina.rachid@estn.ma',
      phone: '+212 522-123-459',
      department: language === 'fr' ? 'Gestion et Commerce' : language === 'ar' ? 'إدارة وتجارة' : 'Business Management',
      modules: ['MG101 - Marketing', 'MG201 - Finance', 'MG301 - Management Stratégique'],
      schedule: {
        monday: ['10:30-12:30 MG101', '14:00-16:00 MG201'],
        tuesday: ['08:00-10:00 MG301'],
        wednesday: ['10:30-12:30 MG101'],
        thursday: ['14:00-16:00 MG201'],
        friday: ['08:00-10:00 MG301']
      },
      absences: 0,
      announcements: 12,
      teachingLoad: 11,
      averageStudentSuccess: 85.6,
      office: 'D-205',
      hireDate: '2020-09-01',
      status: 'active'
    }
  ];

  const departments = [
    { id: 'all', name: language === 'fr' ? 'Tous les départements' : language === 'ar' ? 'جميع الأقسام' : 'All Departments' },
    { id: 'computer', name: language === 'fr' ? 'Génie Informatique' : language === 'ar' ? 'هندسة المعلوماتية' : 'Computer Engineering' },
    { id: 'electrical', name: language === 'fr' ? 'Génie Électrique' : language === 'ar' ? 'هندسة كهربائية' : 'Electrical Engineering' },
    { id: 'civil', name: language === 'fr' ? 'Génie Civil' : language === 'ar' ? 'هندسة مدنية' : 'Civil Engineering' },
    { id: 'business', name: language === 'fr' ? 'Gestion et Commerce' : language === 'ar' ? 'إدارة وتجارة' : 'Business Management' }
  ];

  const filteredProfessors = professors.filter(professor => {
    const matchesSearch = professor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         professor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         professor.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'all' || professor.department.includes(departments.find(d => d.id === filterDepartment)?.name || '');
    return matchesSearch && matchesDepartment;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'on-leave': return 'text-yellow-600 bg-yellow-100';
      case 'sabbatical': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return language === 'fr' ? 'Actif' : language === 'ar' ? 'نشط' : 'Active';
      case 'on-leave': return language === 'fr' ? 'En congé' : language === 'ar' ? 'في إجازة' : 'On Leave';
      case 'sabbatical': return language === 'fr' ? 'Sabbatique' : language === 'ar' ? 'إجازة دراسية' : 'Sabbatical';
      default: return status;
    }
  };

  const exportProfessors = () => {
    alert(language === 'fr' ? 'Exportation des données des professeurs...' :
          language === 'ar' ? 'تصدير بيانات الأساتذة...' :
          'Exporting professor data...');
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <DirecteurHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {language === 'fr' ? 'Visualisation des Professeurs' : language === 'ar' ? 'عرض الأساتذة' : 'Professor Visualization'}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={language === 'fr' ? 'Rechercher un professeur...' : language === 'ar' ? 'البحث عن أستاذ...' : 'Search for a professor...'}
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
            <Button onClick={exportProfessors} className="bg-brown-600 hover:bg-brown-700">
              <Download className="w-4 h-4 mr-2" />
              {language === 'fr' ? 'Exporter' : language === 'ar' ? 'تصدير' : 'Export'}
            </Button>
          </div>

          {/* Professors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredProfessors.map((professor) => (
              <Card key={professor.id} className="shadow-lg border-brown-200 hover:shadow-xl transition-shadow">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 border-b border-brown-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl font-bold text-brown-800">{professor.name}</CardTitle>
                      <Badge className={`mt-2 ${getStatusColor(professor.status)}`}>
                        {getStatusText(professor.status)}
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
                      <span>{professor.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span>{professor.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{professor.office}</span>
                    </div>
                  </div>

                  {/* Department */}
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="text-sm font-semibold text-gray-700 mb-1">
                      {language === 'fr' ? 'Département' : language === 'ar' ? 'القسم' : 'Department'}
                    </div>
                    <div className="text-sm text-gray-800">{professor.department}</div>
                  </div>

                  {/* Modules */}
                  <div className="mb-4">
                    <div className="text-sm font-semibold text-gray-700 mb-2">
                      {language === 'fr' ? 'Modules enseignés' : language === 'ar' ? 'الوحدات المدرسة' : 'Modules Taught'}
                    </div>
                    <div className="space-y-1">
                      {professor.modules.slice(0, 2).map((module, index) => (
                        <div key={index} className="text-xs text-gray-600 bg-blue-50 px-2 py-1 rounded">
                          {module}
                        </div>
                      ))}
                      {professor.modules.length > 2 && (
                        <div className="text-xs text-gray-500">
                          +{professor.modules.length - 2} {language === 'fr' ? 'autres' : language === 'ar' ? 'أخرى' : 'more'}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Statistics */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-2 bg-green-50 rounded">
                      <Users className="w-4 h-4 text-green-600 mx-auto mb-1" />
                      <div className="text-sm font-bold text-green-800">{professor.averageStudentSuccess.toFixed(1)}%</div>
                      <div className="text-xs text-green-600">{language === 'fr' ? 'Réussite' : language === 'ar' ? 'النجاح' : 'Success'}</div>
                    </div>
                    <div className="text-center p-2 bg-blue-50 rounded">
                      <Clock className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                      <div className="text-sm font-bold text-blue-800">{professor.teachingLoad}h</div>
                      <div className="text-xs text-blue-600">{language === 'fr' ? 'Charge' : language === 'ar' ? 'عبء' : 'Load'}</div>
                    </div>
                  </div>

                  {/* Activity Indicators */}
                  <div className="flex justify-between text-xs text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 text-orange-500" />
                      <span>{professor.absences} {language === 'fr' ? 'absences' : language === 'ar' ? 'غيابات' : 'absences'}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Award className="w-3 h-3 text-purple-500" />
                      <span>{professor.announcements} {language === 'fr' ? 'annonces' : language === 'ar' ? 'إعلانات' : 'announcements'}</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button 
                    onClick={() => setSelectedProfessor(professor)}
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

          {/* Professor Detail Modal */}
          {selectedProfessor && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-brown-800">{selectedProfessor.name}</h2>
                    <Button 
                      onClick={() => setSelectedProfessor(null)}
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
                          <p className="text-gray-800">{selectedProfessor.email}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Téléphone' : language === 'ar' ? 'الهاتف' : 'Phone'}:</span>
                          <p className="text-gray-800">{selectedProfessor.phone}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Bureau' : language === 'ar' ? 'المكتب' : 'Office'}:</span>
                          <p className="text-gray-800">{selectedProfessor.office}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Date d\'embauche' : language === 'ar' ? 'تاريخ التوظيف' : 'Hire Date'}:</span>
                          <p className="text-gray-800">{new Date(selectedProfessor.hireDate).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Statut' : language === 'ar' ? 'الحالة' : 'Status'}:</span>
                          <Badge className={getStatusColor(selectedProfessor.status)}>
                            {getStatusText(selectedProfessor.status)}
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
                          <p className="text-gray-800">{selectedProfessor.department}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Charge d\'enseignement' : language === 'ar' ? 'عبء التدريس' : 'Teaching Load'}:</span>
                          <p className="text-gray-800">{selectedProfessor.teachingLoad} {language === 'fr' ? 'heures/semaine' : language === 'ar' ? 'ساعات/أسبوع' : 'hours/week'}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Réussite moyenne des étudiants' : language === 'ar' ? 'متوسط نجاح الطلاب' : 'Average Student Success'}:</span>
                          <p className="text-gray-800">{selectedProfessor.averageStudentSuccess.toFixed(1)}%</p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Schedule */}
                    <Card className="md:col-span-2">
                      <CardHeader>
                        <CardTitle className="text-lg">{language === 'fr' ? 'Emploi du temps' : language === 'ar' ? 'الجدول الزمني' : 'Schedule'}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                          <div>
                            <div className="font-semibold text-sm text-gray-700 mb-2">{language === 'fr' ? 'Lundi' : language === 'ar' ? 'الإثنين' : 'Monday'}</div>
                            {selectedProfessor.schedule.monday.map((slot, index) => (
                              <div key={index} className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded mb-1">
                                {slot}
                              </div>
                            ))}
                          </div>
                          <div>
                            <div className="font-semibold text-sm text-gray-700 mb-2">{language === 'fr' ? 'Mardi' : language === 'ar' ? 'الثلاثاء' : 'Tuesday'}</div>
                            {selectedProfessor.schedule.tuesday.map((slot, index) => (
                              <div key={index} className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded mb-1">
                                {slot}
                              </div>
                            ))}
                          </div>
                          <div>
                            <div className="font-semibold text-sm text-gray-700 mb-2">{language === 'fr' ? 'Mercredi' : language === 'ar' ? 'الأربعاء' : 'Wednesday'}</div>
                            {selectedProfessor.schedule.wednesday.map((slot, index) => (
                              <div key={index} className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded mb-1">
                                {slot}
                              </div>
                            ))}
                          </div>
                          <div>
                            <div className="font-semibold text-sm text-gray-700 mb-2">{language === 'fr' ? 'Jeudi' : language === 'ar' ? 'الخميس' : 'Thursday'}</div>
                            {selectedProfessor.schedule.thursday.map((slot, index) => (
                              <div key={index} className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded mb-1">
                                {slot}
                              </div>
                            ))}
                          </div>
                          <div>
                            <div className="font-semibold text-sm text-gray-700 mb-2">{language === 'fr' ? 'Vendredi' : language === 'ar' ? 'الجمعة' : 'Friday'}</div>
                            {selectedProfessor.schedule.friday.map((slot, index) => (
                              <div key={index} className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded mb-1">
                                {slot}
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Modules */}
                    <Card className="md:col-span-2">
                      <CardHeader>
                        <CardTitle className="text-lg">{language === 'fr' ? 'Modules enseignés' : language === 'ar' ? 'الوحدات المدرسة' : 'Modules Taught'}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          {selectedProfessor.modules.map((module, index) => (
                            <div key={index} className="bg-blue-50 p-3 rounded-lg">
                              <div className="text-sm font-medium text-blue-800">{module}</div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Activity Summary */}
                    <Card className="md:col-span-2">
                      <CardHeader>
                        <CardTitle className="text-lg">{language === 'fr' ? 'Résumé d\'activité' : language === 'ar' ? 'ملخص النشاط' : 'Activity Summary'}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="text-center p-3 bg-orange-50 rounded-lg">
                            <AlertCircle className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                            <div className="text-lg font-bold text-orange-800">{selectedProfessor.absences}</div>
                            <div className="text-xs text-orange-600">{language === 'fr' ? 'Absences' : language === 'ar' ? 'غيابات' : 'Absences'}</div>
                          </div>
                          <div className="text-center p-3 bg-purple-50 rounded-lg">
                            <Award className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                            <div className="text-lg font-bold text-purple-800">{selectedProfessor.announcements}</div>
                            <div className="text-xs text-purple-600">{language === 'fr' ? 'Annonces' : language === 'ar' ? 'إعلانات' : 'Announcements'}</div>
                          </div>
                          <div className="text-center p-3 bg-green-50 rounded-lg">
                            <Users className="w-6 h-6 text-green-600 mx-auto mb-2" />
                            <div className="text-lg font-bold text-green-800">{selectedProfessor.averageStudentSuccess.toFixed(1)}%</div>
                            <div className="text-xs text-green-600">{language === 'fr' ? 'Réussite' : language === 'ar' ? 'النجاح' : 'Success'}</div>
                          </div>
                          <div className="text-center p-3 bg-blue-50 rounded-lg">
                            <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                            <div className="text-lg font-bold text-blue-800">{selectedProfessor.teachingLoad}h</div>
                            <div className="text-xs text-blue-600">{language === 'fr' ? 'Charge' : language === 'ar' ? 'عبء' : 'Load'}</div>
                          </div>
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

export default DirecteurProfessors;
