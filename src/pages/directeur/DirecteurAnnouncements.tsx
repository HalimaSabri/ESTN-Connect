import { DirecteurHeader } from "@/components/DirecteurHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAnnouncements, Announcement } from "@/contexts/AnnouncementsContext";
import { useState } from "react";
import { Search, Filter, Download, Calendar, User, Bell, Plus, Eye, Edit, Trash2, Megaphone, Users, BookOpen, AlertCircle, Clock, CheckCircle } from 'lucide-react';

const DirecteurAnnouncements = () => {
  const { language, t } = useLanguage();
  const { announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement, getAnnouncementsForRole } = useAnnouncements();
  const directorAnnouncements = getAnnouncementsForRole('director');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAudience, setFilterAudience] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterAuthor, setFilterAuthor] = useState('all');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    content: '',
    priority: 'medium' as const,
    targetAudience: 'all' as const,
    category: 'general' as const
  });

  const audiences = [
    { id: 'all', name: language === 'fr' ? 'Toutes les audiences' : language === 'ar' ? 'جميع الجماهير' : 'All Audiences' },
    { id: 'students', name: language === 'fr' ? 'Étudiants' : language === 'ar' ? 'الطلاب' : 'Students' },
    { id: 'professors', name: language === 'fr' ? 'Professeurs' : language === 'ar' ? 'الأساتذة' : 'Professors' },
    { id: 'administration', name: language === 'fr' ? 'Administration' : language === 'ar' ? 'الإدارة' : 'Administration' }
  ];

  const priorities = [
    { id: 'all', name: language === 'fr' ? 'Toutes les priorités' : language === 'ar' ? 'جميع الأولويات' : 'All Priorities' },
    { id: 'low', name: language === 'fr' ? 'Faible' : language === 'ar' ? 'منخفضة' : 'Low' },
    { id: 'medium', name: language === 'fr' ? 'Moyenne' : language === 'ar' ? 'متوسطة' : 'Medium' },
    { id: 'high', name: language === 'fr' ? 'Élevée' : language === 'ar' ? 'عالية' : 'High' },
    { id: 'urgent', name: language === 'fr' ? 'Urgente' : language === 'ar' ? 'عاجلة' : 'Urgent' }
  ];

  const authors = [
    { id: 'all', name: language === 'fr' ? 'Tous les auteurs' : language === 'ar' ? 'جميع المؤلفين' : 'All Authors' },
    { id: 'director', name: language === 'fr' ? 'Directeur' : language === 'ar' ? 'المدير' : 'Director' },
    { id: 'professor', name: language === 'fr' ? 'Professeurs' : language === 'ar' ? 'الأساتذة' : 'Professors' },
    { id: 'chef_filiere', name: language === 'fr' ? 'Chefs de filière' : language === 'ar' ? 'رؤساء الأقسام' : 'Department Heads' },
    { id: 'administration', name: language === 'fr' ? 'Administration' : language === 'ar' ? 'الإدارة' : 'Administration' }
  ];

  const categories = [
    { id: 'all', name: language === 'fr' ? 'Toutes catégories' : language === 'ar' ? 'جميع الفئات' : 'All Categories' },
    { id: 'general', name: language === 'fr' ? 'Général' : language === 'ar' ? 'عام' : 'General' },
    { id: 'exam', name: language === 'fr' ? 'Examen' : language === 'ar' ? 'امتحان' : 'Exam' },
    { id: 'assignment', name: language === 'fr' ? 'Devoir' : language === 'ar' ? 'واجب' : 'Assignment' },
    { id: 'reminder', name: language === 'fr' ? 'Rappel' : language === 'ar' ? 'تذكير' : 'Reminder' }
  ];

  const getFilteredAnnouncements = () => {
    return announcements.filter(announcement => {
      const matchesSearch = announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          announcement.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          announcement.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesAudience = filterAudience === 'all' || announcement.targetAudience === filterAudience;
      const matchesPriority = filterPriority === 'all' || announcement.priority === filterPriority;
      const matchesAuthor = filterAuthor === 'all' || announcement.authorRole === filterAuthor;
      
      return matchesSearch && matchesAudience && matchesPriority && matchesAuthor;
    });
  };

  const filteredAnnouncements = getFilteredAnnouncements();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'text-gray-600 bg-gray-100';
      case 'medium': return 'text-blue-600 bg-blue-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'urgent': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'low': return language === 'fr' ? 'Faible' : language === 'ar' ? 'منخفضة' : 'Low';
      case 'medium': return language === 'fr' ? 'Moyenne' : language === 'ar' ? 'متوسطة' : 'Medium';
      case 'high': return language === 'fr' ? 'Élevée' : language === 'ar' ? 'عالية' : 'High';
      case 'urgent': return language === 'fr' ? 'Urgente' : language === 'ar' ? 'عاجلة' : 'Urgent';
      default: return priority;
    }
  };

  const getAudienceIcon = (audience: string) => {
    switch (audience) {
      case 'students': return <Users className="w-4 h-4" />;
      case 'professors': return <User className="w-4 h-4" />;
      case 'administration': return <AlertCircle className="w-4 h-4" />;
      case 'all': return <Bell className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const getAudienceText = (audience: string) => {
    switch (audience) {
      case 'students': return language === 'fr' ? 'Étudiants' : language === 'ar' ? 'الطلاب' : 'Students';
      case 'professors': return language === 'fr' ? 'Professeurs' : language === 'ar' ? 'الأساتذة' : 'Professors';
      case 'administration': return language === 'fr' ? 'Administration' : language === 'ar' ? 'الإدارة' : 'Administration';
      case 'all': return language === 'fr' ? 'Tous' : language === 'ar' ? 'الجميع' : 'All';
      default: return audience;
    }
  };

  const getAuthorRoleText = (role: string) => {
    switch (role) {
      case 'director': return language === 'fr' ? 'Directeur' : language === 'ar' ? 'المدير' : 'Director';
      case 'professor': return language === 'fr' ? 'Professeur' : language === 'ar' ? 'أستاذ' : 'Professor';
      case 'chef_filiere': return language === 'fr' ? 'Chef de filière' : language === 'ar' ? 'رئيس القسم' : 'Department Head';
      case 'administration': return language === 'fr' ? 'Administration' : language === 'ar' ? 'الإدارة' : 'Administration';
      default: return role;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'text-green-600 bg-green-100';
      case 'expired': return 'text-red-600 bg-red-100';
      case 'draft': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'published': return language === 'fr' ? 'Active' : language === 'ar' ? 'نشطة' : 'Active';
      case 'expired': return language === 'fr' ? 'Expirée' : language === 'ar' ? 'منتهية الصلاحية' : 'Expired';
      case 'draft': return language === 'fr' ? 'Brouillon' : language === 'ar' ? 'مسودة' : 'Draft';
      default: return status;
    }
  };

  const publishAnnouncement = () => {
    if (!newAnnouncement.title || !newAnnouncement.content) {
      alert(language === 'fr' ? 'Veuillez remplir tous les champs obligatoires!' : 
            language === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة!' : 
            'Please fill all required fields!');
      return;
    }

    addAnnouncement({
      title: newAnnouncement.title,
      content: newAnnouncement.content,
      priority: newAnnouncement.priority,
      category: newAnnouncement.category,
      targetAudience: newAnnouncement.targetAudience,
      status: 'published',
      author: 'Directeur',
      authorRole: 'director'
    });

    setNewAnnouncement({
      title: '',
      content: '',
      priority: 'medium',
      targetAudience: 'all',
      category: 'general'
    });
    setShowCreateModal(false);
    
    alert(language === 'fr' ? 'Annonce publiée avec succès!' : 
          language === 'ar' ? 'تم نشر الإعلان بنجاح!' : 
          'Announcement published successfully!');
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <DirecteurHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {language === 'fr' ? 'Gestion des Annonces' : language === 'ar' ? 'إدارة الإعلانات' : 'Announcements Management'}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={language === 'fr' ? 'Rechercher une annonce...' : language === 'ar' ? 'البحث عن إعلان...' : 'Search for an announcement...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500 ${language === 'ar' ? 'pr-10 pl-4' : ''}`}
              />
            </div>
            <select
              value={filterAudience}
              onChange={(e) => setFilterAudience(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
            >
              {audiences.map(audience => (
                <option key={audience.id} value={audience.id}>{audience.name}</option>
              ))}
            </select>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
            >
              {priorities.map(priority => (
                <option key={priority.id} value={priority.id}>{priority.name}</option>
              ))}
            </select>
            <select
              value={filterAuthor}
              onChange={(e) => setFilterAuthor(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
            >
              {authors.map(author => (
                <option key={author.id} value={author.id}>{author.name}</option>
              ))}
            </select>
            <Button 
              onClick={() => setShowCreateModal(true)}
              className="bg-brown-600 hover:bg-brown-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              {language === 'fr' ? 'Nouvelle annonce' : language === 'ar' ? 'إعلان جديد' : 'New Announcement'}
            </Button>
          </div>

          {/* Announcements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredAnnouncements.map((announcement) => (
              <Card key={announcement.id} className="shadow-lg border-brown-200 hover:shadow-xl transition-shadow">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50 border-b border-brown-200">
                  <div className="flex justify-between items-start mb-2">
                    <Badge className={getPriorityColor(announcement.priority)}>
                      {getPriorityText(announcement.priority)}
                    </Badge>
                    <Badge className={getStatusColor(announcement.status)}>
                      {getStatusText(announcement.status)}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-bold text-brown-800 mb-2">{announcement.title}</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User className="w-4 h-4" />
                    <span>{announcement.author}</span>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {getAuthorRoleText(announcement.authorRole)}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  {/* Content Preview */}
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{announcement.content}</p>

                  {/* Target Audience */}
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                    {getAudienceIcon(announcement.targetAudience)}
                    <span>{getAudienceText(announcement.targetAudience)}</span>
                    {announcement.module && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                        {announcement.module}
                      </span>
                    )}
                  </div>

                  {/* Date and Views */}
                  <div className="flex justify-between text-xs text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(announcement.date).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button 
                      onClick={() => setSelectedAnnouncement(announcement)}
                      className="flex-1 bg-brown-600 hover:bg-brown-700"
                      variant="outline"
                      size="sm"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      {language === 'fr' ? 'Voir' : language === 'ar' ? 'عرض' : 'View'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-purple-50 border-purple-200">
              <CardContent className="p-6 text-center">
                <Bell className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-800">{announcements.length}</div>
                <div className="text-sm text-purple-600">{language === 'fr' ? 'Total des annonces' : language === 'ar' ? 'إجمالي الإعلانات' : 'Total Announcements'}</div>
              </CardContent>
            </Card>
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-6 text-center">
                <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-800">{announcements.filter(a => a.status === 'published').length}</div>
                <div className="text-sm text-green-600">{language === 'fr' ? 'Actives' : language === 'ar' ? 'نشطة' : 'Active'}</div>
              </CardContent>
            </Card>
            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-6 text-center">
                <AlertCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-red-800">{announcements.filter(a => a.priority === 'urgent' || a.priority === 'high').length}</div>
                <div className="text-sm text-red-600">{language === 'fr' ? 'Urgentes/Élevées' : language === 'ar' ? 'عاجلة/عالية' : 'Urgent/High'}</div>
              </CardContent>
            </Card>
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6 text-center">
                <Megaphone className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-800">{announcements.filter(a => a.authorRole === 'director').length}</div>
                <div className="text-sm text-blue-600">{language === 'fr' ? 'Annonces Directeur' : language === 'ar' ? 'إعلانات المدير' : 'Director Announcements'}</div>
              </CardContent>
            </Card>
          </div>

          {/* Announcement Detail Modal */}
          {selectedAnnouncement && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-brown-800">{selectedAnnouncement.title}</h2>
                    <Button 
                      onClick={() => setSelectedAnnouncement(null)}
                      variant="outline"
                      className="text-gray-500 hover:text-gray-700"
                    >
                      ✕
                    </Button>
                  </div>

                  <div className="space-y-6">
                    {/* Header Info */}
                    <div className="flex flex-wrap gap-4">
                      <Badge className={getPriorityColor(selectedAnnouncement.priority)}>
                        {getPriorityText(selectedAnnouncement.priority)}
                      </Badge>
                      <Badge className={getStatusColor(selectedAnnouncement.status)}>
                        {getStatusText(selectedAnnouncement.status)}
                      </Badge>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <User className="w-4 h-4" />
                        <span>{selectedAnnouncement.author}</span>
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {getAuthorRoleText(selectedAnnouncement.authorRole)}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="prose max-w-none">
                      <p className="text-gray-800 whitespace-pre-wrap">{selectedAnnouncement.content}</p>
                    </div>

                    {/* Metadata */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">{language === 'fr' ? 'Informations' : language === 'ar' ? 'معلومات' : 'Information'}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">{language === 'fr' ? 'Audience cible' : language === 'ar' ? 'الجمهور المستهدف' : 'Target Audience'}:</span>
                            <span className="font-medium">{getAudienceText(selectedAnnouncement.targetAudience)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">{language === 'fr' ? 'Date de publication' : language === 'ar' ? 'تاريخ النشر' : 'Publish Date'}:</span>
                            <span className="font-medium">{new Date(selectedAnnouncement.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">{language === 'fr' ? 'Statut' : language === 'ar' ? 'الحالة' : 'Status'}:</span>
                            <span className="font-medium">{getStatusText(selectedAnnouncement.status)}</span>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">{language === 'fr' ? 'Ciblage' : language === 'ar' ? 'الاستهداف' : 'Targeting'}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {selectedAnnouncement.module && (
                            <div>
                              <span className="text-sm text-gray-600">{language === 'fr' ? 'Module' : language === 'ar' ? 'الوحدة' : 'Module'}:</span>
                              <p className="font-medium">{selectedAnnouncement.module}</p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Create Announcement Modal */}
          {showCreateModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-brown-800">
                      {language === 'fr' ? 'Nouvelle annonce institutionnelle' : language === 'ar' ? 'إعلان مؤسسي جديد' : 'New Institutional Announcement'}
                    </h2>
                    <Button 
                      onClick={() => setShowCreateModal(false)}
                      variant="outline"
                      className="text-gray-500 hover:text-gray-700"
                    >
                      ✕
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Titre de l\'annonce' : language === 'ar' ? 'عنوان الإعلان' : 'Announcement Title'}
                      </label>
                      <input
                        type="text"
                        value={newAnnouncement.title}
                        onChange={(e) => setNewAnnouncement({...newAnnouncement, title: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                        placeholder={language === 'fr' ? 'Entrez le titre...' : language === 'ar' ? 'أدخل العنوان...' : 'Enter title...'}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Contenu de l\'annonce' : language === 'ar' ? 'محتوى الإعلان' : 'Announcement Content'}
                      </label>
                      <textarea
                        value={newAnnouncement.content}
                        onChange={(e) => setNewAnnouncement({...newAnnouncement, content: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                        rows={6}
                        placeholder={language === 'fr' ? 'Entrez le contenu...' : language === 'ar' ? 'أدخل المحتوى...' : 'Enter content...'}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {language === 'fr' ? 'Audience cible' : language === 'ar' ? 'الجمهور المستهدف' : 'Target Audience'}
                        </label>
                        <select 
                        value={newAnnouncement.targetAudience}
                        onChange={(e) => setNewAnnouncement({...newAnnouncement, targetAudience: e.target.value as any})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                      >
                        {audiences.slice(1).map(audience => (
                          <option key={audience.id} value={audience.id}>{audience.name}</option>
                        ))}
                      </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {language === 'fr' ? 'Priorité' : language === 'ar' ? 'الأولوية' : 'Priority'}
                        </label>
                        <select 
                        value={newAnnouncement.priority}
                        onChange={(e) => setNewAnnouncement({...newAnnouncement, priority: e.target.value as any})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                      >
                        {priorities.slice(1).map(priority => (
                          <option key={priority.id} value={priority.id}>{priority.name}</option>
                        ))}
                      </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {language === 'fr' ? 'Date de publication' : language === 'ar' ? 'تاريخ النشر' : 'Publish Date'}
                        </label>
                        <input
                          type="date"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {language === 'fr' ? 'Date d\'expiration (optionnel)' : language === 'ar' ? 'تاريخ انتهاء الصلاحية (اختياري)' : 'Expiry Date (optional)'}
                        </label>
                        <input
                          type="date"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-4">
                      <Button 
                        onClick={() => setShowCreateModal(false)}
                        variant="outline"
                      >
                        {language === 'fr' ? 'Annuler' : language === 'ar' ? 'إلغاء' : 'Cancel'}
                      </Button>
                      <Button 
                        onClick={publishAnnouncement}
                        className="bg-brown-600 hover:bg-brown-700"
                      >
                        <Megaphone className="w-4 h-4 mr-2" />
                        {language === 'fr' ? 'Publier l\'annonce' : language === 'ar' ? 'نشر الإعلان' : 'Publish Announcement'}
                      </Button>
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

export default DirecteurAnnouncements;
