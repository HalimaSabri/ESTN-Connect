import { ProfesseurHeader } from "@/components/ProfesseurHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAnnouncements, Announcement } from "@/contexts/AnnouncementsContext";
import { useState } from "react";
import { Bell, Calendar, Clock, Plus, Edit, Trash2, Send, AlertCircle, Filter, Search, Users } from 'lucide-react';

const ProfesseurAnnouncements = () => {
  const { language, t } = useLanguage();
  const { announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement } = useAnnouncements();
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<Partial<Announcement>>({});
  const [newAnnouncement, setNewAnnouncement] = useState<{
    title: string;
    content: string;
    module: string;
    moduleCode: string;
    priority: 'low' | 'medium' | 'high';
    category: 'general' | 'exam' | 'assignment' | 'reminder';
    targetAudience: 'all' | 'module' | 'level' | 'filiere';
    status: 'draft' | 'published' | 'scheduled';
  }>({
    title: '',
    content: '',
    module: '',
    moduleCode: '',
    priority: 'medium',
    category: 'general',
    targetAudience: 'module',
    status: 'draft'
  });

  const modules = [
    { id: 'all', name: language === 'fr' ? 'Tous les modules' : language === 'ar' ? 'جميع الوحدات' : 'All Modules' },
    { id: 'PW101', name: 'PW101 - Programmation Web' },
    { id: 'BD201', name: 'BD201 - Bases de Données' },
    { id: 'RS301', name: 'RS301 - Réseaux' },
    { id: 'IA401', name: 'IA401 - Intelligence Artificielle' }
  ];

  const categories = [
    { id: 'all', name: language === 'fr' ? 'Toutes catégories' : language === 'ar' ? 'جميع الفئات' : 'All Categories' },
    { id: 'general', name: language === 'fr' ? 'Général' : language === 'ar' ? 'عام' : 'General' },
    { id: 'exam', name: language === 'fr' ? 'Examen' : language === 'ar' ? 'امتحان' : 'Exam' },
    { id: 'assignment', name: language === 'fr' ? 'Devoir' : language === 'ar' ? 'واجب' : 'Assignment' },
    { id: 'reminder', name: language === 'fr' ? 'Rappel' : language === 'ar' ? 'تذكير' : 'Reminder' }
  ];

  const priorities = [
    { id: 'all', name: language === 'fr' ? 'Toutes priorités' : language === 'ar' ? 'جميع الأولويات' : 'All Priorities' },
    { id: 'high', name: language === 'fr' ? 'Haute' : language === 'ar' ? 'عالية' : 'High' },
    { id: 'medium', name: language === 'fr' ? 'Moyenne' : language === 'ar' ? 'متوسطة' : 'Medium' },
    { id: 'low', name: language === 'fr' ? 'Basse' : language === 'ar' ? 'منخفضة' : 'Low' }
  ];

  const getFilteredAnnouncements = () => {
    let filtered = announcements;

    if (selectedModule !== 'all') {
      filtered = filtered.filter(announcement => announcement.moduleCode === selectedModule);
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(announcement => announcement.category === selectedCategory);
    }

    if (selectedPriority !== 'all') {
      filtered = filtered.filter(announcement => announcement.priority === selectedPriority);
    }

    if (searchTerm) {
      filtered = filtered.filter(announcement =>
        announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        announcement.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        announcement.module.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered.sort((a, b) => {
      const dateCompare = b.date.localeCompare(a.date);
      if (dateCompare !== 0) return dateCompare;
      return b.time.localeCompare(a.time);
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'exam': return <AlertCircle className="w-4 h-4" />;
      case 'assignment': return <Edit className="w-4 h-4" />;
      case 'reminder': return <Clock className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'exam': return 'text-red-600 bg-red-100';
      case 'assignment': return 'text-blue-600 bg-blue-100';
      case 'reminder': return 'text-orange-600 bg-orange-100';
      default: return 'text-purple-600 bg-purple-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'text-green-600 bg-green-100';
      case 'draft': return 'text-gray-600 bg-gray-100';
      case 'scheduled': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const handleCreateAnnouncement = () => {
    if (!newAnnouncement.title || !newAnnouncement.content) {
      alert(language === 'fr' ? 'Veuillez remplir tous les champs obligatoires!' : 
            language === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة!' : 
            'Please fill all required fields!');
      return;
    }

    const selectedModuleInfo = modules.find(m => m.id === newAnnouncement.moduleCode);
    
    addAnnouncement({
      title: newAnnouncement.title,
      content: newAnnouncement.content,
      module: selectedModuleInfo?.name || 'Tous les modules',
      moduleCode: newAnnouncement.moduleCode,
      priority: newAnnouncement.priority,
      category: newAnnouncement.category,
      targetAudience: newAnnouncement.targetAudience,
      status: newAnnouncement.status,
      author: 'Professeur',
      authorRole: 'professor'
    });

    setNewAnnouncement({
      title: '',
      content: '',
      module: '',
      moduleCode: '',
      priority: 'medium',
      category: 'general',
      targetAudience: 'module',
      status: 'draft'
    });
    setShowCreateForm(false);
    
    alert(language === 'fr' ? 'Annonce créée avec succès!' : 
          language === 'ar' ? 'تم إنشاء الإعلان بنجاح!' : 
          'Announcement created successfully!');
  };

  const handleUpdateAnnouncement = (id: string) => {
    updateAnnouncement(id, editFormData);
    setEditingAnnouncement(null);
    setEditFormData({});
    alert(language === 'fr' ? 'Annonce mise à jour avec succès!' : 
          language === 'ar' ? 'تم تحديث الإعلان بنجاح!' : 
          'Announcement updated successfully!');
  };

  const handlePublishAnnouncement = (id: string) => {
    updateAnnouncement(id, { status: 'published' });
    alert(language === 'fr' ? 'Annonce publiée avec succès!' : 
          language === 'ar' ? 'تم نشر الإعلان بنجاح!' : 
          'Announcement published successfully!');
  };

  const handleDeleteAnnouncement = (id: string) => {
    if (confirm(language === 'fr' ? 'Êtes-vous sûr de vouloir supprimer cette annonce?' : 
                   language === 'ar' ? 'هل أنت متأكد من أنك تريد حذف هذا الإعلان?' : 
                   'Are you sure you want to delete this announcement?')) {
      deleteAnnouncement(id);
    }
  };

  const getAnnouncementStats = () => {
    const total = announcements.length;
    const published = announcements.filter(a => a.status === 'published').length;
    const drafts = announcements.filter(a => a.status === 'draft').length;
    const scheduled = announcements.filter(a => a.status === 'scheduled').length;

    return { total, published, drafts, scheduled };
  };

  const stats = getAnnouncementStats();

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <ProfesseurHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {t('announcements')}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Statistics */}
          <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
            <CardHeader className="bg-blue-50 border-b border-blue-200">
              <CardTitle className="text-xl font-bold text-blue-800">
                {language === 'fr' ? 'Statistiques des annonces' : language === 'ar' ? 'إحصائيات الإعلانات' : 'Announcement Statistics'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Total' : language === 'ar' ? 'الإجمالي' : 'Total'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{stats.published}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Publiées' : language === 'ar' ? 'المنشورة' : 'Published'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-600">{stats.drafts}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Brouillons' : language === 'ar' ? 'المسودات' : 'Drafts'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.scheduled}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Programmées' : language === 'ar' ? 'المبرمجة' : 'Scheduled'}</div>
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
                    {language === 'fr' ? 'Catégorie' : language === 'ar' ? 'الفئة' : 'Category'}
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                  >
                    {categories.map(category => (
                      <option key={category.id} value={category.id}>{category.name}</option>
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
              </div>

              <Button
                onClick={() => setShowCreateForm(true)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 mr-2 flex-shrink-0" />
                {language === 'fr' ? 'Nouvelle annonce' : language === 'ar' ? 'إعلان جديد' : 'New Announcement'}
              </Button>
            </CardContent>
          </Card>

          {/* Create Announcement Form */}
          {showCreateForm && (
            <Card className="shadow-lg border-brown-200 overflow-hidden">
              <CardHeader className="bg-blue-50 border-b border-blue-200">
                <CardTitle className="text-xl font-bold text-blue-800">
                  {language === 'fr' ? 'Créer une nouvelle annonce' : language === 'ar' ? 'إنشاء إعلان جديد' : 'Create New Announcement'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'fr' ? 'Titre' : language === 'ar' ? 'العنوان' : 'Title'} *
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder={language === 'fr' ? 'Entrez le titre de l\'annonce...' : language === 'ar' ? 'أدخل عنوان الإعلان...' : 'Enter announcement title...'}
                      value={newAnnouncement.title}
                      onChange={(e) => setNewAnnouncement(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'fr' ? 'Contenu' : language === 'ar' ? 'المحتوى' : 'Content'} *
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={4}
                      placeholder={language === 'fr' ? 'Entrez le contenu de l\'annonce...' : language === 'ar' ? 'أدخل محتوى الإعلان...' : 'Enter announcement content...'}
                      value={newAnnouncement.content}
                      onChange={(e) => setNewAnnouncement(prev => ({ ...prev, content: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Module' : language === 'ar' ? 'الوحدة' : 'Module'}
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value={newAnnouncement.moduleCode} onChange={(e) => setNewAnnouncement(prev => ({ ...prev, moduleCode: e.target.value }))}>
                        <option value="">{language === 'fr' ? 'Sélectionner un module' : language === 'ar' ? 'اختيار وحدة' : 'Select a module'}</option>
                        {modules.filter(m => m.id !== 'all').map(module => (
                          <option key={module.id} value={module.id}>{module.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Catégorie' : language === 'ar' ? 'الفئة' : 'Category'}
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value={newAnnouncement.category} onChange={(e) => setNewAnnouncement(prev => ({ ...prev, category: e.target.value as any }))}>
                        {categories.filter(c => c.id !== 'all').map(category => (
                          <option key={category.id} value={category.id}>{category.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Priorité' : language === 'ar' ? 'الأولوية' : 'Priority'}
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value={newAnnouncement.priority} onChange={(e) => setNewAnnouncement(prev => ({ ...prev, priority: e.target.value as any }))}>
                        {priorities.filter(p => p.id !== 'all').map(priority => (
                          <option key={priority.id} value={priority.id}>{priority.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Audience cible' : language === 'ar' ? 'الجمهور المستهدف' : 'Target Audience'}
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value={newAnnouncement.targetAudience} onChange={(e) => setNewAnnouncement(prev => ({ ...prev, targetAudience: e.target.value as any }))}>
                        <option value="module">{language === 'fr' ? 'Module uniquement' : language === 'ar' ? 'الوحدة فقط' : 'Module only'}</option>
                        <option value="all">{language === 'fr' ? 'Tous les étudiants' : language === 'ar' ? 'جميع الطلاب' : 'All students'}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Statut' : language === 'ar' ? 'الحالة' : 'Status'}
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value={newAnnouncement.status} onChange={(e) => setNewAnnouncement(prev => ({ ...prev, status: e.target.value as any }))}>
                        <option value="draft">{language === 'fr' ? 'Brouillon' : language === 'ar' ? 'مسودة' : 'Draft'}</option>
                        <option value="published">{language === 'fr' ? 'Publier immédiatement' : language === 'ar' ? 'نشر فوراً' : 'Publish immediately'}</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setShowCreateForm(false)}
                    >
                      {language === 'fr' ? 'Annuler' : language === 'ar' ? 'إلغاء' : 'Cancel'}
                    </Button>
                    <Button
                      onClick={handleCreateAnnouncement}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      {language === 'fr' ? 'Créer l\'annonce' : language === 'ar' ? 'إنشاء الإعلان' : 'Create Announcement'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Edit Announcement Form */}
          {editingAnnouncement && (
            <Card className="shadow-lg border-brown-200 overflow-hidden">
              <CardHeader className="bg-yellow-50 border-b border-yellow-200">
                <CardTitle className="text-xl font-bold text-yellow-800">
                  {language === 'fr' ? 'Modifier l\'annonce' : language === 'ar' ? 'تعديل الإعلان' : 'Edit Announcement'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'fr' ? 'Titre' : language === 'ar' ? 'العنوان' : 'Title'} *
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      value={editFormData.title || ''}
                      onChange={(e) => setEditFormData(prev => ({ ...prev, title: e.target.value }))}
                      placeholder={language === 'fr' ? 'Entrez le titre de l\'annonce...' : language === 'ar' ? 'أدخل عنوان الإعلان...' : 'Enter announcement title...'}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'fr' ? 'Contenu' : language === 'ar' ? 'المحتوى' : 'Content'} *
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      rows={4}
                      value={editFormData.content || ''}
                      onChange={(e) => setEditFormData(prev => ({ ...prev, content: e.target.value }))}
                      placeholder={language === 'fr' ? 'Entrez le contenu de l\'annonce...' : language === 'ar' ? 'أدخل محتوى الإعلان...' : 'Enter announcement content...'}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Module' : language === 'ar' ? 'الوحدة' : 'Module'}
                      </label>
                      <select 
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        value={editFormData.moduleCode || ''}
                        onChange={(e) => setEditFormData(prev => ({ ...prev, moduleCode: e.target.value }))}
                      >
                        <option value="">{language === 'fr' ? 'Sélectionner un module' : language === 'ar' ? 'اختيار وحدة' : 'Select a module'}</option>
                        {modules.filter(m => m.id !== 'all').map(module => (
                          <option key={module.id} value={module.id}>{module.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Catégorie' : language === 'ar' ? 'الفئة' : 'Category'}
                      </label>
                      <select 
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        value={editFormData.category || ''}
                        onChange={(e) => setEditFormData(prev => ({ ...prev, category: e.target.value as any }))}
                      >
                        {categories.filter(c => c.id !== 'all').map(category => (
                          <option key={category.id} value={category.id}>{category.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Priorité' : language === 'ar' ? 'الأولوية' : 'Priority'}
                      </label>
                      <select 
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        value={editFormData.priority || ''}
                        onChange={(e) => setEditFormData(prev => ({ ...prev, priority: e.target.value as any }))}
                      >
                        {priorities.filter(p => p.id !== 'all').map(priority => (
                          <option key={priority.id} value={priority.id}>{priority.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setEditingAnnouncement(null)}
                    >
                      {language === 'fr' ? 'Annuler' : language === 'ar' ? 'إلغاء' : 'Cancel'}
                    </Button>
                    <Button
                      onClick={() => {
                        if (editingAnnouncement) {
                          setAnnouncements(prev => prev.map(a => 
                            a.id === editingAnnouncement ? { ...a, ...editFormData } : a
                          ));
                        }
                        setEditingAnnouncement(null);
                        setEditFormData({});
                        alert(language === 'fr' ? 'Annonce mise à jour avec succès!' : 
                              language === 'ar' ? 'تم تحديث الإعلان بنجاح!' : 
                              'Announcement updated successfully!');
                      }}
                      className="bg-yellow-600 hover:bg-yellow-700"
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      {language === 'fr' ? 'Mettre à jour' : language === 'ar' ? 'تحديث' : 'Update'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Announcements List */}
          <div className="space-y-6">
            {getFilteredAnnouncements().map(announcement => (
              <Card key={announcement.id} className="shadow-lg border-brown-200 overflow-hidden">
                <CardHeader className="bg-white border-b border-gray-200">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold text-gray-800">{announcement.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(announcement.priority)}`}>
                          {announcement.priority === 'high' ? (language === 'fr' ? 'Haute' : language === 'ar' ? 'عالية' : 'High') :
                           announcement.priority === 'medium' ? (language === 'fr' ? 'Moyenne' : language === 'ar' ? 'متوسطة' : 'Medium') :
                           (language === 'fr' ? 'Basse' : language === 'ar' ? 'منخفضة' : 'Low')}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(announcement.status)}`}>
                          {announcement.status === 'published' ? (language === 'fr' ? 'Publiée' : language === 'ar' ? 'منشورة' : 'Published') :
                           announcement.status === 'draft' ? (language === 'fr' ? 'Brouillon' : language === 'ar' ? 'مسودة' : 'Draft') :
                           (language === 'fr' ? 'Programmée' : language === 'ar' ? 'مبرمجة' : 'Scheduled')}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          {getCategoryIcon(announcement.category)}
                          {announcement.category === 'general' ? (language === 'fr' ? 'Général' : language === 'ar' ? 'عام' : 'General') :
                           announcement.category === 'exam' ? (language === 'fr' ? 'Examen' : language === 'ar' ? 'امتحان' : 'Exam') :
                           announcement.category === 'assignment' ? (language === 'fr' ? 'Devoir' : language === 'ar' ? 'واجب' : 'Assignment') :
                           (language === 'fr' ? 'Rappel' : language === 'ar' ? 'تذكير' : 'Reminder')}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {announcement.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {announcement.time}
                        </span>
                        <span>{announcement.module}</span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {announcement.recipients} {language === 'fr' ? 'destinataires' : language === 'ar' ? 'المستلمون' : 'recipients'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      {announcement.status === 'draft' && (
                        <Button
                          size="sm"
                          onClick={() => handlePublishAnnouncement(announcement.id)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Send className="w-4 h-4 mr-1" />
                          {language === 'fr' ? 'Publier' : language === 'ar' ? 'نشر' : 'Publish'}
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const announcementToEdit = announcements.find(a => a.id === announcement.id);
                          if (announcementToEdit) {
                            setEditFormData(announcementToEdit);
                            setEditingAnnouncement(announcement.id);
                          }
                        }}
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        {language === 'fr' ? 'Modifier' : language === 'ar' ? 'تعديل' : 'Edit'}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteAnnouncement(announcement.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-700 leading-relaxed">{announcement.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {getFilteredAnnouncements().length === 0 && (
            <Card className="shadow-lg border-brown-200 overflow-hidden">
              <CardContent className="p-12 text-center">
                <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  {language === 'fr' ? 'Aucune annonce trouvée pour les filtres sélectionnés' : 
                   language === 'ar' ? 'لم يتم العثور على أي إعلان للفلاتر المحددة' : 
                   'No announcements found for the selected filters'}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProfesseurAnnouncements;
