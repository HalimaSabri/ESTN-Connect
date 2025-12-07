import { ChefDeFiliereHeader } from "@/components/ChefDeFiliereHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Users, Search, Calendar, Clock, Mail, Phone, Plus, Minus, Eye, BookOpen, AlertCircle, TrendingUp } from 'lucide-react';

interface Professor {
  id: string;
  name: string;
  email: string;
  phone: string;
  modules: string[];
  schedule: Array<{ day: string; time: string; module: string; room: string }>;
  absenceRate: number;
  announcementsCount: number;
  totalStudents: number;
}

const ChefDeFiliereProfessors = () => {
  const { language, t } = useLanguage();
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProfessor, setSelectedProfessor] = useState<Professor | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [professors, setProfessors] = useState<Professor[]>([
    {
      id: '1',
      name: 'Dr. Mohammed Alami',
      email: 'm.alami@estn.ma',
      phone: '+212 6 12 34 56 78',
      modules: ['PW101', 'IA401'],
      schedule: [
        { day: 'Lundi', time: '08:00-10:00', module: 'PW101', room: 'B101' },
        { day: 'Lundi', time: '14:00-16:00', module: 'IA401', room: 'C105' },
        { day: 'Mercredi', time: '10:30-12:30', module: 'PW101', room: 'A203' },
        { day: 'Jeudi', time: '14:00-16:00', module: 'IA401', room: 'B101' }
      ],
      absenceRate: 2.5,
      announcementsCount: 8,
      totalStudents: 45
    },
    {
      id: '2',
      name: 'Dr. Fatima Zahra',
      email: 'f.zahra@estn.ma',
      phone: '+212 6 98 76 54 32',
      modules: ['BD201', 'RS301'],
      schedule: [
        { day: 'Mardi', time: '08:00-10:00', module: 'BD201', room: 'C105' },
        { day: 'Mardi', time: '14:00-16:00', module: 'RS301', room: 'A203' },
        { day: 'Jeudi', time: '08:00-10:00', module: 'BD201', room: 'B101' },
        { day: 'Vendredi', time: '10:30-12:30', module: 'RS301', room: 'C105' }
      ],
      absenceRate: 1.2,
      announcementsCount: 12,
      totalStudents: 38
    },
    {
      id: '3',
      name: 'Dr. Youssef Amrani',
      email: 'y.amrani@estn.ma',
      phone: '+212 6 45 67 89 01',
      modules: ['PW101', 'BD201'],
      schedule: [
        { day: 'Lundi', time: '10:30-12:30', module: 'BD201', room: 'A203' },
        { day: 'Mercredi', time: '08:00-10:00', module: 'PW101', room: 'C105' },
        { day: 'Jeudi', time: '10:30-12:30', module: 'BD201', room: 'B101' },
        { day: 'Vendredi', time: '14:00-16:00', module: 'PW101', room: 'A203' }
      ],
      absenceRate: 3.8,
      announcementsCount: 6,
      totalStudents: 42
    },
    {
      id: '4',
      name: 'Dr. Sara Kamali',
      email: 's.kamali@estn.ma',
      phone: '+212 6 34 56 78 90',
      modules: ['RS301', 'IA401'],
      schedule: [
        { day: 'Mardi', time: '10:30-12:30', module: 'IA401', room: 'B101' },
        { day: 'Mercredi', time: '14:00-16:00', module: 'RS301', room: 'C105' },
        { day: 'Jeudi', time: '08:00-10:00', module: 'IA401', room: 'A203' },
        { day: 'Vendredi', time: '08:00-10:00', module: 'RS301', room: 'B101' }
      ],
      absenceRate: 0.8,
      announcementsCount: 15,
      totalStudents: 35
    }
  ]);

  const availableModules = [
    { id: 'all', name: language === 'fr' ? 'Tous les modules' : language === 'ar' ? 'جميع الوحدات' : 'All Modules' },
    { id: 'PW101', name: 'PW101 - Programmation Web' },
    { id: 'BD201', name: 'BD201 - Bases de Données' },
    { id: 'RS301', name: 'RS301 - Réseaux' },
    { id: 'IA401', name: 'IA401 - Intelligence Artificielle' }
  ];

  const getFilteredProfessors = () => {
    let filtered = professors;

    if (selectedModule !== 'all') {
      filtered = filtered.filter(professor => professor.modules.includes(selectedModule));
    }

    if (searchTerm) {
      filtered = filtered.filter(professor =>
        professor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        professor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        professor.modules.some(module => module.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    return filtered.sort((a, b) => a.name.localeCompare(b.name));
  };

  const getStatistics = () => {
    const total = professors.length;
    const averageAbsenceRate = (professors.reduce((sum, p) => sum + p.absenceRate, 0) / total).toFixed(1);
    const totalAnnouncements = professors.reduce((sum, p) => sum + p.announcementsCount, 0);
    const totalStudents = professors.reduce((sum, p) => sum + p.totalStudents, 0);

    return { total, averageAbsenceRate, totalAnnouncements, totalStudents };
  };

  const handleAssignModule = (professorId: string, module: string) => {
    // In a real application, this would update the backend
    alert(language === 'fr' ? `Module ${module} assigné au professeur` : 
          language === 'ar' ? `تم تعيين الوحدة ${module} للأستاذ` : 
          `Module ${module} assigned to professor`);
  };

  const handleRemoveModule = (professorId: string, module: string) => {
    if (confirm(language === 'fr' ? `Retirer le module ${module} de ce professeur?` : 
                   language === 'ar' ? `إزالة الوحدة ${module} من هذا الأستاذ؟` : 
                   `Remove module ${module} from this professor?`)) {
      alert(language === 'fr' ? `Module ${module} retiré` : 
            language === 'ar' ? `تمت إزالة الوحدة ${module}` : 
            `Module ${module} removed`);
    }
  };

  const handleViewSchedule = (professor: Professor) => {
    setSelectedProfessor(professor);
    setShowDetails(true);
  };

  const handleViewAbsences = (professor: Professor) => {
    alert(language === 'fr' ? `Voir les absences de ${professor.name}` : 
          language === 'ar' ? `عرض غيابات ${professor.name}` : 
          `View absences of ${professor.name}`);
  };

  const stats = getStatistics();

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <ChefDeFiliereHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {language === 'fr' ? 'Gestion des Professeurs' : language === 'ar' ? 'إدارة الأساتذة' : 'Professor Management'}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Statistics */}
          <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
            <CardHeader className="bg-blue-50 border-b border-blue-200">
              <CardTitle className="text-xl font-bold text-blue-800">
                {language === 'fr' ? 'Statistiques des Professeurs' : language === 'ar' ? 'إحصائيات الأساتذة' : 'Professor Statistics'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Total' : language === 'ar' ? 'الإجمالي' : 'Total'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{stats.averageAbsenceRate}%</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Taux d\'absences' : language === 'ar' ? 'معدل الغيابات' : 'Absence Rate'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{stats.totalAnnouncements}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Annonces totales' : language === 'ar' ? 'إجمالي الإعلانات' : 'Total Announcements'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{stats.totalStudents}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Étudiants totaux' : language === 'ar' ? 'إجمالي الطلاب' : 'Total Students'}</div>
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'fr' ? 'Module' : language === 'ar' ? 'الوحدة' : 'Module'}
                  </label>
                  <select
                    value={selectedModule}
                    onChange={(e) => setSelectedModule(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                  >
                    {availableModules.map(module => (
                      <option key={module.id} value={module.id}>{module.name}</option>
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
            </CardContent>
          </Card>

          {/* Professors List */}
          <div className="space-y-6">
            {getFilteredProfessors().map(professor => (
              <Card key={professor.id} className="shadow-lg border-brown-200 overflow-hidden">
                <CardHeader className="bg-white border-b border-gray-200">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-brown-200 rounded-full flex items-center justify-center">
                          <Users className="w-6 h-6 text-brown-600" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">{professor.name}</h3>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Mail className="w-4 h-4" />
                            <span>{professor.email}</span>
                            <span>•</span>
                            <Phone className="w-4 h-4" />
                            <span>{professor.phone}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        {professor.modules.map(module => (
                          <span key={module} className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                            {module}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-lg font-bold text-orange-600">{professor.absenceRate}%</div>
                        <div className="text-xs text-gray-600">{language === 'fr' ? 'Taux absences' : language === 'ar' ? 'معدل الغيابات' : 'Absence Rate'}</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-green-600">{professor.announcementsCount}</div>
                        <div className="text-xs text-gray-600">{language === 'fr' ? 'Annonces' : language === 'ar' ? 'الإعلانات' : 'Announcements'}</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-purple-600">{professor.totalStudents}</div>
                        <div className="text-xs text-gray-600">{language === 'fr' ? 'Étudiants' : language === 'ar' ? 'الطلاب' : 'Students'}</div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleViewSchedule(professor)}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
                      {language === 'fr' ? 'Emploi du temps' : language === 'ar' ? 'الجدول الزمني' : 'Schedule'}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleViewAbsences(professor)}
                    >
                      <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
                      {language === 'fr' ? 'Voir absences' : language === 'ar' ? 'عرض الغيابات' : 'View Absences'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {getFilteredProfessors().length === 0 && (
            <Card className="shadow-lg border-brown-200 overflow-hidden">
              <CardContent className="p-12 text-center">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  {language === 'fr' ? 'Aucun professeur trouvé pour les filtres sélectionnés' : 
                   language === 'ar' ? 'لم يتم العثور على أساتذة للفلاتر المحددة' : 
                   'No professors found for the selected filters'}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Professor Details Modal */}
          {showDetails && selectedProfessor && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedProfessor.name}</h2>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{selectedProfessor.email}</span>
                        <span>{selectedProfessor.phone}</span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => setShowDetails(false)}
                    >
                      {language === 'fr' ? 'Fermer' : language === 'ar' ? 'إغلاق' : 'Close'}
                    </Button>
                  </div>

                  <div className="space-y-6">
                    {/* Schedule */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Calendar className="w-5 h-5" />
                          {language === 'fr' ? 'Emploi du temps' : language === 'ar' ? 'الجدول الزمني' : 'Schedule'}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {selectedProfessor.schedule.map((session, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                              <div className="flex items-center gap-3">
                                <Clock className="w-4 h-4 text-gray-500" />
                                <span className="font-medium">{session.day}</span>
                                <span>{session.time}</span>
                                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">{session.module}</span>
                                <span className="text-sm text-gray-600">{session.room}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Modules Management */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <BookOpen className="w-5 h-5" />
                          {language === 'fr' ? 'Gestion des modules' : language === 'ar' ? 'إدارة الوحدات' : 'Module Management'}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex flex-wrap gap-2">
                            {selectedProfessor.modules.map(module => (
                              <div key={module} className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                                <span>{module}</span>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleRemoveModule(selectedProfessor.id, module)}
                                  className="h-6 w-6 p-0 hover:bg-red-200"
                                >
                                  <Minus className="w-3 h-3" />
                                </Button>
                              </div>
                            ))}
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {language === 'fr' ? 'Ajouter un module' : language === 'ar' ? 'إضافة وحدة' : 'Add Module'}
                            </label>
                            <div className="flex gap-2">
                              <select
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                                defaultValue=""
                              >
                                <option value="" disabled>{language === 'fr' ? 'Sélectionner un module' : language === 'ar' ? 'اختيار وحدة' : 'Select a module'}</option>
                                {availableModules.filter(m => m.id !== 'all' && !selectedProfessor.modules.includes(m.id)).map(module => (
                                  <option key={module.id} value={module.id}>{module.name}</option>
                                ))}
                              </select>
                              <Button
                                onClick={() => {
                                  const select = document.querySelector('select') as HTMLSelectElement;
                                  if (select.value) {
                                    handleAssignModule(selectedProfessor.id, select.value);
                                  }
                                }}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                <Plus className="w-4 h-4 mr-2" />
                                {language === 'fr' ? 'Ajouter' : language === 'ar' ? 'إضافة' : 'Add'}
                              </Button>
                            </div>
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

export default ChefDeFiliereProfessors;
