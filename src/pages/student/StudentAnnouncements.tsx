import { StudentHeader } from "@/components/StudentHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAnnouncements, Announcement } from "@/contexts/AnnouncementsContext";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, User, AlertCircle, FileText, Bell, Megaphone, BookOpen, Award, Users, Filter } from "lucide-react";

const StudentAnnouncements = () => {
  const { language, t } = useLanguage();
  const { announcements, markAsRead, getAnnouncementsForRole } = useAnnouncements();
  const studentAnnouncements = getAnnouncementsForRole('student');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedSource, setSelectedSource] = useState('all');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const categories = [...new Set(announcements.map(announcement => announcement.category))];

  const filteredAnnouncements = announcements.filter(announcement => {
    const categoryMatch = selectedCategory === 'all' || announcement.category === selectedCategory;
    const priorityMatch = selectedPriority === 'all' || announcement.priority === selectedPriority;
    const sourceMatch = selectedSource === 'all' || announcement.authorRole === selectedSource;
    const readMatch = !showUnreadOnly || !announcement.read;
    return categoryMatch && priorityMatch && sourceMatch && readMatch;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'absence_professeur': return <User className="w-4 h-4" />;
      case 'changement_salle': return <AlertCircle className="w-4 h-4" />;
      case 'ajout_cours': return <BookOpen className="w-4 h-4" />;
      case 'changement_horaire': return <Clock className="w-4 h-4" />;
      case 'resultats': return <Award className="w-4 h-4" />;
      case 'examens': return <FileText className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'administration': return <Users className="w-4 h-4 text-blue-600" />;
      case 'professor': return <BookOpen className="w-4 h-4 text-green-600" />;
      case 'chef_filiere': return <Megaphone className="w-4 h-4 text-purple-600" />;
      default: return <Bell className="w-4 h-4 text-gray-600" />;
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'absence_professeur': return language === 'fr' ? 'Absence Professeur' : language === 'ar' ? 'غياب أستاذ' : 'Professor Absence';
      case 'changement_salle': return language === 'fr' ? 'Changement Salle' : language === 'ar' ? 'تغيير القاعة' : 'Room Change';
      case 'ajout_cours': return language === 'fr' ? 'Ajout Cours' : language === 'ar' ? 'إضافة درس' : 'Class Added';
      case 'changement_horaire': return language === 'fr' ? 'Changement Horaire' : language === 'ar' ? 'تغيير الوقت' : 'Schedule Change';
      case 'resultats': return language === 'fr' ? 'Résultats' : language === 'ar' ? 'النتائج' : 'Results';
      case 'examens': return language === 'fr' ? 'Examens' : language === 'ar' ? 'الامتحانات' : 'Exams';
      default: return language === 'fr' ? 'Général' : language === 'ar' ? 'عام' : 'General';
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'urgent': return language === 'fr' ? 'Urgent' : language === 'ar' ? 'عاجل' : 'Urgent';
      case 'high': return language === 'fr' ? 'Élevée' : language === 'ar' ? 'عالية' : 'High';
      case 'medium': return language === 'fr' ? 'Moyenne' : language === 'ar' ? 'متوسطة' : 'Medium';
      case 'low': return language === 'fr' ? 'Faible' : language === 'ar' ? 'منخفضة' : 'Low';
      default: return priority;
    }
  };

  const getSourceLabel = (source: string) => {
    switch (source) {
      case 'administration': return language === 'fr' ? 'Administration' : language === 'ar' ? 'الإدارة' : 'Administration';
      case 'professor': return language === 'fr' ? 'Professeur' : language === 'ar' ? 'أستاذ' : 'Professor';
      case 'chef_filiere': return language === 'fr' ? 'Chef de Filière' : language === 'ar' ? 'رئيس القسم' : 'Department Head';
      default: return source;
    }
  };

  const unreadCount = announcements.filter(ann => !ann.read).length;

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <StudentHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {t('announcements')}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Bell className="w-8 h-8 text-brown-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Total Annonces' : language === 'ar' ? 'إجمالي الإعلانات' : 'Total Announcements'}</p>
                    <p className="text-2xl font-bold text-brown-800">{announcements.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-8 h-8 text-red-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Non Lues' : language === 'ar' ? 'غير المقروءة' : 'Unread'}</p>
                    <p className="text-2xl font-bold text-red-600">{unreadCount}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Megaphone className="w-8 h-8 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Urgentes' : language === 'ar' ? 'عاجلة' : 'Urgent'}</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {announcements.filter(ann => ann.priority === 'urgent' || ann.priority === 'high').length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Users className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Administration' : language === 'ar' ? 'الإدارة' : 'Administration'}</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {announcements.filter(ann => ann.authorRole === 'administration').length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card className="mb-8 shadow-lg border-brown-200">
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-600" />
                  <span className="font-medium">{language === 'fr' ? 'Filtres' : language === 'ar' ? 'عوامل التصفية' : 'Filters'}:</span>
                </div>
                
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">
                      {language === 'fr' ? 'Toutes catégories' : language === 'ar' ? 'جميع الفئات' : 'All Categories'}
                    </SelectItem>
                    <SelectItem value="absence_professeur">{getCategoryLabel('absence_professeur')}</SelectItem>
                    <SelectItem value="changement_salle">{getCategoryLabel('changement_salle')}</SelectItem>
                    <SelectItem value="ajout_cours">{getCategoryLabel('ajout_cours')}</SelectItem>
                    <SelectItem value="changement_horaire">{getCategoryLabel('changement_horaire')}</SelectItem>
                    <SelectItem value="resultats">{getCategoryLabel('resultats')}</SelectItem>
                    <SelectItem value="examens">{getCategoryLabel('examens')}</SelectItem>
                    <SelectItem value="general">{getCategoryLabel('general')}</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={selectedPriority} onValueChange={setSelectedPriority}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">
                      {language === 'fr' ? 'Toutes priorités' : language === 'ar' ? 'جميع الأولويات' : 'All Priorities'}
                    </SelectItem>
                    <SelectItem value="urgent">{getPriorityLabel('urgent')}</SelectItem>
                    <SelectItem value="high">{getPriorityLabel('high')}</SelectItem>
                    <SelectItem value="medium">{getPriorityLabel('medium')}</SelectItem>
                    <SelectItem value="low">{getPriorityLabel('low')}</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={selectedSource} onValueChange={setSelectedSource}>
                  <SelectTrigger className="w-36">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">
                      {language === 'fr' ? 'Toutes sources' : language === 'ar' ? 'جميع المصادر' : 'All Sources'}
                    </SelectItem>
                    <SelectItem value="administration">{getSourceLabel('administration')}</SelectItem>
                    <SelectItem value="professor">{getSourceLabel('professor')}</SelectItem>
                    <SelectItem value="chef_filiere">{getSourceLabel('chef_filiere')}</SelectItem>
                  </SelectContent>
                </Select>
                
                <Button
                  variant={showUnreadOnly ? "default" : "outline"}
                  onClick={() => setShowUnreadOnly(!showUnreadOnly)}
                  className="flex items-center gap-2"
                >
                  {showUnreadOnly ? (
                    <>
                      <AlertCircle className="w-4 h-4" />
                      {language === 'fr' ? 'Non Lues Seulement' : language === 'ar' ? 'غير المقروءة فقط' : 'Unread Only'}
                    </>
                  ) : (
                    <>
                      <Bell className="w-4 h-4" />
                      {language === 'fr' ? 'Toutes' : language === 'ar' ? 'الكل' : 'All'}
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Announcements List */}
          <div className="space-y-4">
            {filteredAnnouncements.length === 0 ? (
              <Card className="shadow-lg border-brown-200">
                <CardContent className="p-8 text-center">
                  <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">
                    {language === 'fr' ? 'Aucune annonce trouvée pour les filtres sélectionnés.' :
                     language === 'ar' ? 'لم يتم العثور على إعلانات للفلاتر المحددة.' :
                     'No announcements found for the selected filters.'}
                  </p>
                </CardContent>
              </Card>
            ) : (
              filteredAnnouncements.map((announcement) => (
                <Card key={announcement.id} className={`shadow-lg border-brown-200 ${
                  !announcement.read ? 'bg-blue-50 border-blue-200' : ''
                }`}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-4">
                      {/* Left side - Icon and badges */}
                      <div className="md:w-24 flex flex-col items-center gap-3">
                        <div className="w-12 h-12 bg-brown-100 rounded-full flex items-center justify-center">
                          {getCategoryIcon(announcement.category)}
                        </div>
                        <div className="flex flex-col gap-2">
                          <Badge className={`text-xs ${getPriorityColor(announcement.priority)}`}>
                            {getPriorityLabel(announcement.priority)}
                          </Badge>
                          {!announcement.read && (
                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          )}
                        </div>
                      </div>
                      
                      {/* Main content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-lg font-bold text-brown-800 mb-1">
                              {announcement.title}
                            </h3>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                <span>{announcement.date}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>{announcement.time}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            {getSourceIcon(announcement.authorRole)}
                            <span className="text-sm text-gray-600">{getSourceLabel(announcement.authorRole)}</span>
                          </div>
                        </div>
                        
                        <p className="text-gray-700 mb-3 leading-relaxed">
                          {announcement.content}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-600" />
                            <span className="text-sm text-gray-600">{announcement.author}</span>
                          </div>
                          
                          {announcement.attachments && announcement.attachments.length > 0 && (
                            <div className="flex items-center gap-2">
                              <FileText className="w-4 h-4 text-gray-600" />
                              <span className="text-sm text-blue-600">
                                {announcement.attachments.map((att, index) => (
                                  <span key={index}>
                                    {att}{index < announcement.attachments!.length - 1 && ', '}
                                  </span>
                                ))}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentAnnouncements;
