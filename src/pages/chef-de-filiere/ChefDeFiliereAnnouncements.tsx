import { ChefDeFiliereHeader } from "@/components/ChefDeFiliereHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Search, Download, Edit, Save, X, Plus, Send, Filter, Calendar, Clock, Users, AlertCircle, FileText, Trash2, Eye } from 'lucide-react';

interface Announcement {
  id: string;
  title: string;
  content: string;
  target: 'students' | 'professors' | 'both' | 'administration' | 'director';
  date: string;
  time: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  attachment?: string;
  attachmentSize?: string;
  published: boolean;
  readBy: number;
  totalRecipients: number;
  author: string;
}

const ChefDeFiliereAnnouncements = () => {
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTarget, setSelectedTarget] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [showPublishedOnly, setShowPublishedOnly] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<string | null>(null);
  const [creatingNew, setCreatingNew] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);

  // Sample announcements data
  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: '1',
      title: language === 'fr' ? 'Examen Final - Programmation Web' : language === 'ar' ? 'الامتحان النهائي - البرمجة الويب' : 'Final Exam - Web Programming',
      content: language === 'fr' ? 
        'Chers étudiants,\\n\\nL\'examen final du module PW101 aura lieu le 25 janvier 2024 à 14h00. La durée sera de 2 heures.\\n\\nProgramme :\\n- HTML5 & CSS3\\n- JavaScript avancé\\n- Frameworks React et Vue.js\\n\\nVeuillez vous présenter 15 minutes avant avec votre carte d\'identité.\\n\\nBon courage à tous !' :
        language === 'ar' ? 
        'الطلاب الأعزاء،\\n\\nسيقام الامتحان النهائي لوحدة PW101 في 25 يناير 2024 الساعة 14:00. المدة ساعتان.\\n\\nالبرنامج:\\n- HTML5 و CSS3\\n- JavaScript المتقدم\\n- أطر React و Vue.js\\n\\nيرجى الحضور 15 دقيقة قبل الموعد مع بطاقة الهوية.\\n\\n بالتوفيق للجميع!' :
        'Dear students,\\n\\nThe final exam for module PW101 will be held on January 25, 2024 at 2:00 PM. The duration will be 2 hours.\\n\\nProgram:\\n- HTML5 & CSS3\\n- Advanced JavaScript\\n- React and Vue.js frameworks\\n\\nPlease arrive 15 minutes early with your ID card.\\n\\nGood luck to all!',
      target: 'students',
      date: '2024-01-15',
      time: '10:30',
      priority: 'high',
      attachment: 'exam_schedule.pdf',
      attachmentSize: '1.2 MB',
      published: true,
      readBy: 45,
      totalRecipients: 48,
      author: 'Dr. Mohammed Alami'
    },
    {
      id: '2',
      title: language === 'fr' ? 'Réunion Pédagogique - Nouveaux Modules' : language === 'ar' ? 'اجتماع تربوي - وحدات جديدة' : 'Pedagogical Meeting - New Modules',
      content: language === 'fr' ? 
        'Chers collègues,\\n\\nUne réunion pédagogique est programmée le 20 janvier 2024 à 15h00 pour discuter de l\'intégration de nouveaux modules dans notre filière.\\n\\nOrdre du jour :\\n1. Validation des nouveaux programmes\\n2. Répartition des modules\\n3. Calendrier de mise en œuvre\\n\\nMerci de confirmer votre présence.' :
        language === 'ar' ? 
        'زملائي الأعزاء،\\n\\nتم التخطيط لاجتماع تربوي في 20 يناير 2024 الساعة 15:00 لمناقشة دمج وحدات جديدة في تخصصنا.\\n\\nجدول الأعمال:\\n1. المصادقة على البرامج الجديدة\\n2. توزيع الوحدات\\n3. جدول التنفيذ\\n\\nيرجى تأكيد حضوركم.' :
        'Dear colleagues,\\n\\nA pedagogical meeting is scheduled for January 20, 2024 at 3:00 PM to discuss the integration of new modules into our program.\\n\\nAgenda:\\n1. Validation of new programs\\n2. Module allocation\\n3. Implementation schedule\\n\\nPlease confirm your attendance.',
      target: 'professors',
      date: '2024-01-10',
      time: '14:00',
      priority: 'medium',
      published: true,
      readBy: 4,
      totalRecipients: 4,
      author: 'Dr. Fatima Zahra'
    },
    {
      id: '3',
      title: language === 'fr' ? 'Maintenance Système - Indisponibilité' : language === 'ar' ? 'صيانة النظام - عدم التوفر' : 'System Maintenance - Unavailability',
      content: language === 'fr' ? 
        'Attention,\\n\\nLe système de gestion sera indisponible le samedi 18 janvier 2024 de 02h00 à 06h00 pour maintenance technique.\\n\\nPendant cette période :\\n- Accès impossible à la plateforme\\n- Aucune sauvegarde possible\\n- Les services en ligne seront interrompus\\n\\nNous vous prions de nous excuser pour la gêne occasionnée.' :
        language === 'ar' ? 
        'تنبيه،\\n\\نظام الإدارة سيكون غير متاح يوم السبت 18 يناير 2024 من 02:00 إلى 06:00 للصيانة الفنية.\\n\\nخلال هذه الفترة:\\n- لا يمكن الوصول إلى المنصة\\n- لا يمكن حفظ البيانات\\n- ستتقطع الخدمات عبر الإنترنت\\n\\nنعتذر عن الإزعاج.' :
        'Attention,\\n\\nThe management system will be unavailable on Saturday, January 18, 2024 from 2:00 AM to 6:00 AM for technical maintenance.\\n\\nDuring this period:\\n- No access to the platform\\n- No saving possible\\n- Online services will be interrupted\\n\\nWe apologize for the inconvenience.',
      target: 'both',
      date: '2024-01-12',
      time: '09:00',
      priority: 'urgent',
      published: true,
      readBy: 52,
      totalRecipients: 52,
      author: 'Administration'
    },
    {
      id: '4',
      title: language === 'fr' ? 'Nouveau Support de Cours - IA401' : language === 'ar' ? 'مصدر درس جديد - IA401' : 'New Course Material - IA401',
      content: language === 'fr' ? 
        'Bonjour,\\n\\nLes nouveaux supports de cours pour le module IA401 sont maintenant disponibles.\\n\\nContenu :\\n- Notes de cours complètes\\n- Exercices corrigés\\n- Projets pratiques\\n- Ressources supplémentaires\\n\\nAccès via la plateforme de cours.' :
        language === 'ar' ? 
        'مرحباً،\\n\\nمصادر الدرس الجديدة لوحدة IA401 متاحة الآن.\\n\\nالمحتوى:\\n- ملاحظات الدرس الكاملة\\n- تمارين محلولة\\n- مشاريع عملية\\n- موارد إضافية\\n\\nالوصول عبر منصة الدروس.' :
        'Hello,\\n\\nThe new course materials for module IA401 are now available.\\n\\nContent:\\n- Complete lecture notes\\n- Corrected exercises\\n- Practical projects\\n- Additional resources\\n\\nAccess via the course platform.',
      target: 'students',
      date: '2024-01-08',
      time: '11:00',
      priority: 'low',
      published: true,
      readBy: 35,
      totalRecipients: 42,
      author: 'Dr. Sara Kamali'
    },
    {
      id: '5',
      title: language === 'fr' ? 'Rapport Mensuel - Janvier 2024' : language === 'ar' ? 'تقرير شهري - يناير 2024' : 'Monthly Report - January 2024',
      content: language === 'fr' ? 
        'Bonjour,\\n\\nLe rapport mensuel de janvier 2024 est prêt pour consultation.\\n\\nStatistiques clés :\\n- Taux de présence : 92%\\n- Taux de réussite : 85%\\n- Nombre d\'absences : 45\\n- Événements du mois : 12\\n\\nVoir le rapport complet en pièce jointe.' :
        language === 'ar' ? 
        'مرحباً،\\n\\nالتقرير الشهري ليناير 2024 جاهز للمشاهدة.\\n\\nالإحصائيات الرئيسية:\\n- معدل الحضور: 92%\\n- معدل النجاح: 85%\\n- عدد الغيابات: 45\\n- أحداث الشهر: 12\\n\\nرؤية التقرير الكامل في الملف المرفق.' :
        'Hello,\\n\\nThe January 2024 monthly report is ready for consultation.\\n\\nKey statistics:\\n- Attendance rate: 92%\\n- Success rate: 85%\\n- Number of absences: 45\\n- Events of the month: 12\\n\\nSee the complete report in the attachment.',
      target: 'administration',
      date: '2024-01-31',
      time: '16:00',
      priority: 'medium',
      published: false,
      readBy: 0,
      totalRecipients: 3,
      author: 'Dr. Youssef Amrani'
    }
  ]);

  const targets = [
    { id: 'all', name: language === 'fr' ? 'Toutes les cibles' : language === 'ar' ? 'جميع الأهداف' : 'All Targets' },
    { id: 'students', name: language === 'fr' ? 'Étudiants' : language === 'ar' ? 'الطلاب' : 'Students' },
    { id: 'professors', name: language === 'fr' ? 'Professeurs' : language === 'ar' ? 'الأساتذة' : 'Professors' },
    { id: 'both', name: language === 'fr' ? 'Étudiants + Professeurs' : language === 'ar' ? 'الطلاب + الأساتذة' : 'Students + Professors' },
    { id: 'administration', name: language === 'fr' ? 'Administration' : language === 'ar' ? 'الإدارة' : 'Administration' },
    { id: 'director', name: language === 'fr' ? 'Directeur' : language === 'ar' ? 'المدير' : 'Director' }
  ];

  const priorities = [
    { id: 'all', name: language === 'fr' ? 'Toutes les priorités' : language === 'ar' ? 'جميع الأولويات' : 'All Priorities' },
    { id: 'low', name: language === 'fr' ? 'Faible' : language === 'ar' ? 'منخفضة' : 'Low' },
    { id: 'medium', name: language === 'fr' ? 'Moyenne' : language === 'ar' ? 'متوسطة' : 'Medium' },
    { id: 'high', name: language === 'fr' ? 'Élevée' : language === 'ar' ? 'عالية' : 'High' },
    { id: 'urgent', name: language === 'fr' ? 'Urgente' : language === 'ar' ? 'عاجلة' : 'Urgent' }
  ];

  const getFilteredAnnouncements = () => {
    let filtered = announcements;

    if (selectedTarget !== 'all') {
      filtered = filtered.filter(announcement => announcement.target === selectedTarget);
    }

    if (selectedPriority !== 'all') {
      filtered = filtered.filter(announcement => announcement.priority === selectedPriority);
    }

    if (showPublishedOnly) {
      filtered = filtered.filter(announcement => announcement.published);
    }

    if (searchTerm) {
      filtered = filtered.filter(announcement =>
        announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        announcement.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        announcement.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered.sort((a, b) => new Date(b.date + ' ' + b.time).getTime() - new Date(a.date + ' ' + a.time).getTime());
  };

  const getStatistics = () => {
    const total = announcements.length;
    const published = announcements.filter(a => a.published).length;
    const draft = announcements.filter(a => !a.published).length;
    const urgent = announcements.filter(a => a.priority === 'urgent').length;
    const totalRead = announcements.reduce((sum, a) => sum + a.readBy, 0);
    const totalRecipients = announcements.reduce((sum, a) => sum + a.totalRecipients, 0);

    return { total, published, draft, urgent, totalRead, totalRecipients };
  };

  const handleEditAnnouncement = (announcementId: string) => {
    setEditingAnnouncement(announcementId);
  };

  const handleSaveAnnouncement = (announcementId: string, field: string, value: string) => {
    setAnnouncements(prev => prev.map(announcement => {
      if (announcement.id === announcementId) {
        return { ...announcement, [field]: value };
      }
      return announcement;
    }));
  };

  const handleCancelEdit = () => {
    setEditingAnnouncement(null);
    setCreatingNew(false);
  };

  const handlePublishAnnouncement = (announcementId: string) => {
    setAnnouncements(prev => prev.map(announcement => {
      if (announcement.id === announcementId) {
        return { ...announcement, published: true };
      }
      return announcement;
    }));
  };

  const handleUnpublishAnnouncement = (announcementId: string) => {
    if (confirm(language === 'fr' ? 'Retirer cette annonce? Elle ne sera plus visible.' : 
                   language === 'ar' ? 'سحب هذا الإعلان؟ لن يكون مرئياً بعد الآن.' : 
                   'Withdraw this announcement? It will no longer be visible.')) {
      setAnnouncements(prev => prev.map(announcement => {
        if (announcement.id === announcementId) {
          return { ...announcement, published: false };
        }
        return announcement;
      }));
    }
  };

  const handleDeleteAnnouncement = (announcementId: string) => {
    if (confirm(language === 'fr' ? 'Supprimer cette annonce? Cette action est irréversible.' : 
                   language === 'ar' ? 'حذف هذا الإعلان؟ هذا الإجراء لا رجعة فيه.' : 
                   'Delete this announcement? This action is irreversible.')) {
      setAnnouncements(prev => prev.filter(announcement => announcement.id !== announcementId));
    }
  };

  const handleCreateNew = () => {
    setCreatingNew(true);
    const newAnnouncement: Announcement = {
      id: Date.now().toString(),
      title: '',
      content: '',
      target: 'students',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().split(' ')[0].substring(0, 5),
      priority: 'medium',
      published: false,
      readBy: 0,
      totalRecipients: 0,
      author: 'Chef de Filiere'
    };
    setAnnouncements(prev => [newAnnouncement, ...prev]);
    setEditingAnnouncement(newAnnouncement.id);
  };

  const handlePreview = (announcement: Announcement) => {
    setSelectedAnnouncement(announcement);
    setShowPreview(true);
  };

  const handleSendAnnouncement = (announcementId: string) => {
    const announcement = announcements.find(a => a.id === announcementId);
    if (announcement) {
      alert(language === 'fr' ? `Annonce envoyée à ${announcement.totalRecipients} destinataires!` : 
            language === 'ar' ? `تم إرسال الإعلان إلى ${announcement.totalRecipients} مستلم!` : 
            `Announcement sent to ${announcement.totalRecipients} recipients!`);
      handlePublishAnnouncement(announcementId);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'text-red-600 bg-red-100 border-red-200';
      case 'high': return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'medium': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-100 border-green-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getTargetIcon = (target: string) => {
    switch (target) {
      case 'students': return <Users className="w-4 h-4" />;
      case 'professors': return <Users className="w-4 h-4" />;
      case 'both': return <Users className="w-4 h-4" />;
      case 'administration': return <AlertCircle className="w-4 h-4" />;
      case 'director': return <AlertCircle className="w-4 h-4" />;
      default: return <Users className="w-4 h-4" />;
    }
  };

  const stats = getStatistics();

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <ChefDeFiliereHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {language === 'fr' ? 'Gestion des Annonces' : language === 'ar' ? 'إدارة الإعلانات' : 'Announcement Management'}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Statistics */}
          <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
            <CardHeader className="bg-blue-50 border-b border-blue-200">
              <CardTitle className="text-xl font-bold text-blue-800">
                {language === 'fr' ? 'Statistiques des Annonces' : language === 'ar' ? 'إحصائيات الإعلانات' : 'Announcement Statistics'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Total' : language === 'ar' ? 'الإجمالي' : 'Total'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{stats.published}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Publiées' : language === 'ar' ? 'المنشورة' : 'Published'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-600">{stats.draft}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Brouillons' : language === 'ar' ? 'المسودات' : 'Drafts'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">{stats.urgent}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Urgentes' : language === 'ar' ? 'العاجلة' : 'Urgent'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{stats.totalRead}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Lues' : language === 'ar' ? 'المقروءة' : 'Read'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{stats.totalRecipients}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Destinataires' : language === 'ar' ? 'المستلمون' : 'Recipients'}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Filters and Actions */}
          <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-2xl font-bold text-brown-800">
                {language === 'fr' ? 'Filtres et Actions' : language === 'ar' ? 'الفلاتر والإجراءات' : 'Filters and Actions'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'fr' ? 'Cible' : language === 'ar' ? 'الهدف' : 'Target'}
                  </label>
                  <select
                    value={selectedTarget}
                    onChange={(e) => setSelectedTarget(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                  >
                    {targets.map(target => (
                      <option key={target.id} value={target.id}>{target.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'fr' ? 'Priorité' : language === 'ar' ? 'الأولوية' : 'Priority'}
                  </label>
                  <select
                    value={selectedPriority}
                    onChange={(e) => setSelectedPriority(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                  >
                    {priorities.map(priority => (
                      <option key={priority.id} value={priority.id}>{priority.name}</option>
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

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'fr' ? 'Affichage' : language === 'ar' ? 'العرض' : 'Display'}
                  </label>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="publishedOnly"
                      checked={showPublishedOnly}
                      onChange={(e) => setShowPublishedOnly(e.target.checked)}
                      className="mr-2"
                    />
                    <label htmlFor="publishedOnly" className="text-sm">
                      {language === 'fr' ? 'Publiées uniquement' : language === 'ar' ? 'المنشورة فقط' : 'Published only'}
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleCreateNew}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4 mr-2 flex-shrink-0" />
                  {language === 'fr' ? 'Nouvelle annonce' : language === 'ar' ? 'إعلان جديد' : 'New Announcement'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Announcements List */}
          <div className="space-y-6">
            {getFilteredAnnouncements().map(announcement => (
              <Card key={announcement.id} className="shadow-lg border-brown-200 overflow-hidden">
                <CardHeader className="bg-white border-b border-gray-200">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-brown-200 rounded-full flex items-center justify-center">
                          {getTargetIcon(announcement.target)}
                        </div>
                        <div>
                          {editingAnnouncement === announcement.id ? (
                            <input
                              type="text"
                              value={announcement.title}
                              onChange={(e) => handleSaveAnnouncement(announcement.id, 'title', e.target.value)}
                              className="w-full px-2 py-1 border border-gray-300 rounded font-bold text-xl"
                            />
                          ) : (
                            <h3 className="text-xl font-bold text-gray-800">{announcement.title}</h3>
                          )}
                          <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                            <span>{announcement.author}</span>
                            <span>•</span>
                            <span>{new Date(announcement.date).toLocaleDateString()} - {announcement.time}</span>
                            <span>•</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(announcement.priority)}`}>
                              {announcement.priority}
                            </span>
                            <span>•</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${announcement.published ? 'text-green-600 bg-green-100' : 'text-gray-600 bg-gray-100'}`}>
                              {announcement.published ? (language === 'fr' ? 'Publiée' : language === 'ar' ? 'منشورة' : 'Published') : (language === 'fr' ? 'Brouillon' : language === 'ar' ? 'مسودة' : 'Draft')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-600">{announcement.readBy}/{announcement.totalRecipients}</div>
                        <div className="text-xs text-gray-600">{language === 'fr' ? 'Lus' : language === 'ar' ? 'مقروء' : 'Read'}</div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Content */}
                    <div>
                      {editingAnnouncement === announcement.id ? (
                        <textarea
                          value={announcement.content}
                          onChange={(e) => handleSaveAnnouncement(announcement.id, 'content', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                          rows={6}
                        />
                      ) : (
                        <p className="text-gray-700 whitespace-pre-line">{announcement.content}</p>
                      )}
                    </div>

                    {/* Target and Priority */}
                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-700">
                          {language === 'fr' ? 'Cible:' : language === 'ar' ? 'الهدف:' : 'Target:'}
                        </span>
                        {editingAnnouncement === announcement.id ? (
                          <select
                            value={announcement.target}
                            onChange={(e) => handleSaveAnnouncement(announcement.id, 'target', e.target.value)}
                            className="px-3 py-1 border border-gray-300 rounded"
                          >
                            {targets.filter(t => t.id !== 'all').map(target => (
                              <option key={target.id} value={target.id}>{target.name}</option>
                            ))}
                          </select>
                        ) : (
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                            {targets.find(t => t.id === announcement.target)?.name}
                          </span>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-700">
                          {language === 'fr' ? 'Priorité:' : language === 'ar' ? 'الأولوية:' : 'Priority:'}
                        </span>
                        {editingAnnouncement === announcement.id ? (
                          <select
                            value={announcement.priority}
                            onChange={(e) => handleSaveAnnouncement(announcement.id, 'priority', e.target.value)}
                            className="px-3 py-1 border border-gray-300 rounded"
                          >
                            {priorities.filter(p => p.id !== 'all').map(priority => (
                              <option key={priority.id} value={priority.id}>{priority.name}</option>
                            ))}
                          </select>
                        ) : (
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(announcement.priority)}`}>
                            {announcement.priority}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Attachment */}
                    {announcement.attachment && (
                      <div className="flex items-center gap-2 p-3 bg-gray-50 rounded">
                        <FileText className="w-4 h-4 text-blue-500" />
                        <span className="text-sm font-medium">{announcement.attachment}</span>
                        <span className="text-xs text-gray-500">({announcement.attachmentSize})</span>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2">
                      {editingAnnouncement === announcement.id ? (
                        <>
                          <Button size="sm" onClick={() => setEditingAnnouncement(null)} className="bg-green-600 hover:bg-green-700">
                            <Save className="w-4 h-4 mr-1" />
                            {language === 'fr' ? 'Sauvegarder' : language === 'ar' ? 'حفظ' : 'Save'}
                          </Button>
                          <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                            <X className="w-4 h-4 mr-1" />
                            {language === 'fr' ? 'Annuler' : language === 'ar' ? 'إلغاء' : 'Cancel'}
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button size="sm" variant="outline" onClick={() => handlePreview(announcement)}>
                            <Eye className="w-4 h-4 mr-1" />
                            {language === 'fr' ? 'Aperçu' : language === 'ar' ? 'معاينة' : 'Preview'}
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleEditAnnouncement(announcement.id)}>
                            <Edit className="w-4 h-4 mr-1" />
                            {language === 'fr' ? 'Modifier' : language === 'ar' ? 'تعديل' : 'Edit'}
                          </Button>
                          {!announcement.published ? (
                            <Button size="sm" onClick={() => handleSendAnnouncement(announcement.id)} className="bg-green-600 hover:bg-green-700">
                              <Send className="w-4 h-4 mr-1" />
                              {language === 'fr' ? 'Publier' : language === 'ar' ? 'نشر' : 'Publish'}
                            </Button>
                          ) : (
                            <Button size="sm" variant="outline" onClick={() => handleUnpublishAnnouncement(announcement.id)}>
                              {language === 'fr' ? 'Retirer' : language === 'ar' ? 'سحب' : 'Withdraw'}
                            </Button>
                          )}
                          <Button size="sm" variant="outline" onClick={() => handleDeleteAnnouncement(announcement.id)} className="text-red-600 hover:text-red-700">
                            <Trash2 className="w-4 h-4 mr-1" />
                            {language === 'fr' ? 'Supprimer' : language === 'ar' ? 'حذف' : 'Delete'}
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {getFilteredAnnouncements().length === 0 && (
            <Card className="shadow-lg border-brown-200 overflow-hidden">
              <CardContent className="p-12 text-center">
                <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  {language === 'fr' ? 'Aucune annonce trouvée pour les filtres sélectionnés' : 
                   language === 'ar' ? 'لم يتم العثور على إعلانات للفلاتر المحددة' : 
                   'No announcements found for the selected filters'}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Preview Modal */}
          {showPreview && selectedAnnouncement && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedAnnouncement.title}</h2>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{selectedAnnouncement.author}</span>
                        <span>•</span>
                        <span>{new Date(selectedAnnouncement.date).toLocaleDateString()} - {selectedAnnouncement.time}</span>
                        <span>•</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(selectedAnnouncement.priority)}`}>
                          {selectedAnnouncement.priority}
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => setShowPreview(false)}
                    >
                      {language === 'fr' ? 'Fermer' : language === 'ar' ? 'إغلاق' : 'Close'}
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Cible:' : language === 'ar' ? 'الهدف:' : 'Target:'}
                      </h3>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                        {targets.find(t => t.id === selectedAnnouncement.target)?.name}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Contenu:' : language === 'ar' ? 'المحتوى:' : 'Content:'}
                      </h3>
                      <p className="text-gray-700 whitespace-pre-line bg-gray-50 p-4 rounded">
                        {selectedAnnouncement.content}
                      </p>
                    </div>

                    {selectedAnnouncement.attachment && (
                      <div>
                        <h3 className="font-medium text-gray-700 mb-2">
                          {language === 'fr' ? 'Pièce jointe:' : language === 'ar' ? 'الملف المرفق:' : 'Attachment:'}
                        </h3>
                        <div className="flex items-center gap-2 p-3 bg-gray-50 rounded">
                          <FileText className="w-4 h-4 text-blue-500" />
                          <span className="text-sm font-medium">{selectedAnnouncement.attachment}</span>
                          <span className="text-xs text-gray-500">({selectedAnnouncement.attachmentSize})</span>
                        </div>
                      </div>
                    )}

                    <div>
                      <h3 className="font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Statistiques:' : language === 'ar' ? 'الإحصائيات:' : 'Statistics:'}
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-gray-50 rounded">
                          <div className="text-lg font-bold text-blue-600">{selectedAnnouncement.readBy}</div>
                          <div className="text-sm text-gray-600">{language === 'fr' ? 'Lus' : language === 'ar' ? 'مقروء' : 'Read'}</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded">
                          <div className="text-lg font-bold text-green-600">{selectedAnnouncement.totalRecipients}</div>
                          <div className="text-sm text-gray-600">{language === 'fr' ? 'Destinataires' : language === 'ar' ? 'المستلمون' : 'Recipients'}</div>
                        </div>
                      </div>
                    </div>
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

export default ChefDeFiliereAnnouncements;
