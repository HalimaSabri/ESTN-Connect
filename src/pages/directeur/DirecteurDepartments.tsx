import { DirecteurHeader } from "@/components/DirecteurHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Search, Users, User, BookOpen, TrendingUp, TrendingDown, Award, Clock, Mail, Eye, Filter, Download } from 'lucide-react';

interface Department {
  id: string;
  name: string;
  headOfDepartment: {
    name: string;
    email: string;
  };
  studentCount: number;
  professorCount: number;
  moduleCount: number;
  successRate: number;
  absenceRate: number;
  averageGrade: number;
  description: string;
  establishedYear: number;
  capacity: number;
}

const DirecteurDepartments = () => {
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);

  // Sample data for departments
  const departments: Department[] = [
    {
      id: '1',
      name: language === 'fr' ? 'Génie Informatique' : language === 'ar' ? 'هندسة المعلوماتية' : 'Computer Engineering',
      headOfDepartment: {
        name: 'Dr. Ahmed Benali',
        email: 'ahmed.benali@estn.ma'
      },
      studentCount: 156,
      professorCount: 12,
      moduleCount: 24,
      successRate: 87.5,
      absenceRate: 8.2,
      averageGrade: 13.4,
      description: language === 'fr' ? 'Formation complète en génie informatique et développement logiciel' :
                   language === 'ar' ? 'تكامل شامل في هندسة المعلوماتية وتطوير البرمجيات' :
                   'Complete training in computer engineering and software development',
      establishedYear: 2020,
      capacity: 200
    },
    {
      id: '2',
      name: language === 'fr' ? 'Génie Électrique' : language === 'ar' ? 'هندسة كهربائية' : 'Electrical Engineering',
      headOfDepartment: {
        name: 'Dr. Fatima Zahra',
        email: 'fatima.zahra@estn.ma'
      },
      studentCount: 142,
      professorCount: 10,
      moduleCount: 22,
      successRate: 82.3,
      absenceRate: 10.5,
      averageGrade: 12.8,
      description: language === 'fr' ? 'Spécialisation en systèmes électriques et électroniques' :
                   language === 'ar' ? 'تخصص في الأنظمة الكهربائية والإلكترونية' :
                   'Specialization in electrical and electronic systems',
      establishedYear: 2020,
      capacity: 180
    },
    {
      id: '3',
      name: language === 'fr' ? 'Génie Civil' : language === 'ar' ? 'هندسة مدنية' : 'Civil Engineering',
      headOfDepartment: {
        name: 'Dr. Mohammed Alami',
        email: 'mohammed.alami@estn.ma'
      },
      studentCount: 128,
      professorCount: 9,
      moduleCount: 20,
      successRate: 79.8,
      absenceRate: 12.1,
      averageGrade: 12.1,
      description: language === 'fr' ? 'Formation en construction et infrastructures' :
                   language === 'ar' ? 'تكوين في البناء والبنى التحتية' :
                   'Training in construction and infrastructure',
      establishedYear: 2021,
      capacity: 160
    },
    {
      id: '4',
      name: language === 'fr' ? 'Gestion et Commerce' : language === 'ar' ? 'إدارة وتجارة' : 'Business Management',
      headOfDepartment: {
        name: 'Dr. Amina Rachid',
        email: 'amina.rachid@estn.ma'
      },
      studentCount: 178,
      professorCount: 11,
      moduleCount: 21,
      successRate: 85.6,
      absenceRate: 7.8,
      averageGrade: 13.1,
      description: language === 'fr' ? 'Programme complet en management et sciences commerciales' :
                   language === 'ar' ? 'برنامج متكامل في الإدارة والعلوم التجارية' :
                   'Complete program in management and business sciences',
      establishedYear: 2020,
      capacity: 200
    }
  ];

  const filteredDepartments = departments.filter(dept =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.headOfDepartment.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getSuccessRateColor = (rate: number) => {
    if (rate >= 85) return 'text-green-600 bg-green-100';
    if (rate >= 75) return 'text-blue-600 bg-blue-100';
    if (rate >= 65) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getAbsenceRateColor = (rate: number) => {
    if (rate <= 5) return 'text-green-600 bg-green-100';
    if (rate <= 10) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const exportDepartments = () => {
    alert(language === 'fr' ? 'Exportation des données des filières...' :
          language === 'ar' ? 'تصدير بيانات التخصصات...' :
          'Exporting department data...');
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <DirecteurHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {language === 'fr' ? 'Visualisation des Filières' : language === 'ar' ? 'عرض التخصصات' : 'Department Visualization'}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Search and Export */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={language === 'fr' ? 'Rechercher une filière...' : language === 'ar' ? 'البحث عن تخصص...' : 'Search for a department...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500 ${language === 'ar' ? 'pr-10 pl-4' : ''}`}
              />
            </div>
            <Button onClick={exportDepartments} className="bg-brown-600 hover:bg-brown-700">
              <Download className="w-4 h-4 mr-2" />
              {language === 'fr' ? 'Exporter' : language === 'ar' ? 'تصدير' : 'Export'}
            </Button>
          </div>

          {/* Departments Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredDepartments.map((department) => (
              <Card key={department.id} className="shadow-lg border-brown-200 hover:shadow-xl transition-shadow">
                <CardHeader className="bg-gradient-to-r from-brown-50 to-orange-50 border-b border-brown-200">
                  <CardTitle className="text-xl font-bold text-brown-800">
                    {department.name}
                  </CardTitle>
                  <p className="text-sm text-gray-600">{department.description}</p>
                </CardHeader>
                <CardContent className="p-6">
                  {/* Department Head */}
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-4 h-4 text-brown-600" />
                      <span className="text-sm font-semibold text-gray-700">
                        {language === 'fr' ? 'Chef de filière' : language === 'ar' ? 'رئيس القسم' : 'Department Head'}
                      </span>
                    </div>
                    <div className="text-sm">
                      <div className="font-medium text-gray-800">{department.headOfDepartment.name}</div>
                      <div className="text-gray-600 flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {department.headOfDepartment.email}
                      </div>
                    </div>
                  </div>

                  {/* Statistics */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-2 bg-blue-50 rounded">
                      <Users className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                      <div className="text-lg font-bold text-blue-800">{department.studentCount}</div>
                      <div className="text-xs text-blue-600">{language === 'fr' ? 'Étudiants' : language === 'ar' ? 'طلاب' : 'Students'}</div>
                    </div>
                    <div className="text-center p-2 bg-purple-50 rounded">
                      <User className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                      <div className="text-lg font-bold text-purple-800">{department.professorCount}</div>
                      <div className="text-xs text-purple-600">{language === 'fr' ? 'Professeurs' : language === 'ar' ? 'أساتذة' : 'Professors'}</div>
                    </div>
                    <div className="text-center p-2 bg-green-50 rounded">
                      <BookOpen className="w-5 h-5 text-green-600 mx-auto mb-1" />
                      <div className="text-lg font-bold text-green-800">{department.moduleCount}</div>
                      <div className="text-xs text-green-600">{language === 'fr' ? 'Modules' : language === 'ar' ? 'وحدات' : 'Modules'}</div>
                    </div>
                    <div className="text-center p-2 bg-orange-50 rounded">
                      <Award className="w-5 h-5 text-orange-600 mx-auto mb-1" />
                      <div className="text-lg font-bold text-orange-800">{department.averageGrade.toFixed(1)}</div>
                      <div className="text-xs text-orange-600">{language === 'fr' ? 'Moyenne' : language === 'ar' ? 'المتوسط' : 'Average'}</div>
                    </div>
                  </div>

                  {/* Performance Indicators */}
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">{language === 'fr' ? 'Taux de réussite' : language === 'ar' ? 'معدل النجاح' : 'Success Rate'}</span>
                      <Badge className={`px-2 py-1 text-xs font-medium ${getSuccessRateColor(department.successRate)}`}>
                        {department.successRate}%
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">{language === 'fr' ? 'Taux d\'absences' : language === 'ar' ? 'معدل الغيابات' : 'Absence Rate'}</span>
                      <Badge className={`px-2 py-1 text-xs font-medium ${getAbsenceRateColor(department.absenceRate)}`}>
                        {department.absenceRate}%
                      </Badge>
                    </div>
                  </div>

                  {/* Capacity Info */}
                  <div className="text-xs text-gray-500 mb-4">
                    <div className="flex justify-between">
                      <span>{language === 'fr' ? 'Capacité' : language === 'ar' ? 'السعة' : 'Capacity'}: {department.capacity}</span>
                      <span>{language === 'fr' ? 'Établie en' : language === 'ar' ? 'أنشئت في' : 'Established'}: {department.establishedYear}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className="bg-brown-600 h-2 rounded-full" 
                        style={{ width: `${(department.studentCount / department.capacity) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button 
                    onClick={() => setSelectedDepartment(department)}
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

          {/* Department Detail Modal */}
          {selectedDepartment && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-brown-800">{selectedDepartment.name}</h2>
                    <Button 
                      onClick={() => setSelectedDepartment(null)}
                      variant="outline"
                      className="text-gray-500 hover:text-gray-700"
                    >
                      ✕
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Basic Info */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">{language === 'fr' ? 'Informations générales' : language === 'ar' ? 'معلومات عامة' : 'General Information'}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Description' : language === 'ar' ? 'الوصف' : 'Description'}:</span>
                          <p className="text-gray-800">{selectedDepartment.description}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Année d\'établissement' : language === 'ar' ? 'سنة التأسيس' : 'Established Year'}:</span>
                          <p className="text-gray-800">{selectedDepartment.establishedYear}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Capacité totale' : language === 'ar' ? 'السعة الإجمالية' : 'Total Capacity'}:</span>
                          <p className="text-gray-800">{selectedDepartment.capacity}</p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Department Head */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">{language === 'fr' ? 'Chef de filière' : language === 'ar' ? 'رئيس القسم' : 'Department Head'}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Nom' : language === 'ar' ? 'الاسم' : 'Name'}:</span>
                          <p className="text-gray-800">{selectedDepartment.headOfDepartment.name}</p>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Email' : language === 'ar' ? 'البريد الإلكتروني' : 'Email'}:</span>
                          <p className="text-gray-800">{selectedDepartment.headOfDepartment.email}</p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Statistics */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">{language === 'fr' ? 'Statistiques' : language === 'ar' ? 'إحصائيات' : 'Statistics'}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Nombre d\'étudiants' : language === 'ar' ? 'عدد الطلاب' : 'Student Count'}:</span>
                          <span className="font-medium">{selectedDepartment.studentCount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Nombre de professeurs' : language === 'ar' ? 'عدد الأساتذة' : 'Professor Count'}:</span>
                          <span className="font-medium">{selectedDepartment.professorCount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Modules enseignés' : language === 'ar' ? 'الوحدات المدرسة' : 'Modules Taught'}:</span>
                          <span className="font-medium">{selectedDepartment.moduleCount}</span>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Performance */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">{language === 'fr' ? 'Performance' : language === 'ar' ? 'الأداء' : 'Performance'}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Taux de réussite' : language === 'ar' ? 'معدل النجاح' : 'Success Rate'}:</span>
                          <Badge className={getSuccessRateColor(selectedDepartment.successRate)}>
                            {selectedDepartment.successRate}%
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Taux d\'absences' : language === 'ar' ? 'معدل الغيابات' : 'Absence Rate'}:</span>
                          <Badge className={getAbsenceRateColor(selectedDepartment.absenceRate)}>
                            {selectedDepartment.absenceRate}%
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">{language === 'fr' ? 'Moyenne générale' : language === 'ar' ? 'المتوسط العام' : 'Average Grade'}:</span>
                          <span className="font-medium">{selectedDepartment.averageGrade.toFixed(1)}</span>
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

export default DirecteurDepartments;
