import { ChefDeFiliereHeader } from "@/components/ChefDeFiliereHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Search, Download, Upload, Filter, FileText, Folder, Eye, Edit, Trash2, Plus, Calendar, Clock, Users, BookOpen, FileDown, FolderOpen, File } from 'lucide-react';

interface Document {
  id: string;
  title: string;
  type: 'pdf' | 'doc' | 'ppt' | 'video' | 'folder';
  category: 'course' | 'assignment' | 'exam' | 'resource' | 'template';
  module: string;
  moduleCode: string;
  professor: string;
  uploadDate: string;
  size: string;
  downloads: number;
  description: string;
  tags: string[];
  isPublic: boolean;
  year: string;
}

interface Folder {
  id: string;
  name: string;
  module: string;
  moduleCode: string;
  professor: string;
  createdDate: string;
  documentCount: number;
  totalSize: string;
  description: string;
  isPublic: boolean;
  year: string;
}

const ChefDeFiliereDocuments = () => {
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [showPublicOnly, setShowPublicOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFolders, setShowFolders] = useState(true);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  // Sample documents data
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: '1',
      title: language === 'fr' ? 'Cours Complet - Programmation Web' : language === 'ar' ? 'الدورة الكاملة - برمجة الويب' : 'Complete Course - Web Programming',
      type: 'pdf',
      category: 'course',
      module: 'Programmation Web',
      moduleCode: 'PW101',
      professor: 'Dr. Mohammed Alami',
      uploadDate: '2024-01-15',
      size: '15.2 MB',
      downloads: 156,
      description: language === 'fr' ? 
        'Support de cours complet pour le module PW101 incluant HTML5, CSS3, JavaScript et frameworks modernes.' :
        language === 'ar' ? 
        'مصادر الدرس الكاملة لوحدة PW101 بما في ذلك HTML5, CSS3, JavaScript والأطر الحديثة.' :
        'Complete course material for PW101 module including HTML5, CSS3, JavaScript and modern frameworks.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vue.js'],
      isPublic: true,
      year: '1ère'
    },
    {
      id: '2',
      title: language === 'fr' ? 'TP - Bases de Données' : language === 'ar' ? 'تمارين عملية - قواعد البيانات' : 'Lab - Databases',
      type: 'doc',
      category: 'assignment',
      module: 'Bases de Données',
      moduleCode: 'BD201',
      professor: 'Dr. Fatima Zahra',
      uploadDate: '2024-01-12',
      size: '2.8 MB',
      downloads: 89,
      description: language === 'fr' ? 
        'Travaux pratiques sur la conception et l\'implémentation de bases de données avec MySQL.' :
        language === 'ar' ? 
        'تمارين عملية على تصميم وتنفيذ قواعد البيانات مع MySQL.' :
        'Practical exercises on database design and implementation with MySQL.',
      tags: ['MySQL', 'SQL', 'Database Design', 'Normalization'],
      isPublic: true,
      year: '2ème'
    },
    {
      id: '3',
      title: language === 'fr' ? 'Examen Final - Réseaux' : language === 'ar' ? 'الامتحان النهائي - الشبكات' : 'Final Exam - Networks',
      type: 'pdf',
      category: 'exam',
      module: 'Réseaux',
      moduleCode: 'RS301',
      professor: 'Dr. Youssef Amrani',
      uploadDate: '2024-01-08',
      size: '1.5 MB',
      downloads: 67,
      description: language === 'fr' ? 
        'Sujet et corrigé de l\'examen final du module RS301.' :
        language === 'ar' ? 
        'الموضوع والحل للامتحان النهائي لوحدة RS301.' :
        'Final exam questions and solutions for RS301 module.',
      tags: ['TCP/IP', 'Routing', 'Security', 'Final Exam'],
      isPublic: false,
      year: '3ème'
    },
    {
      id: '4',
      title: language === 'fr' ? 'Introduction à l\'IA' : language === 'ar' ? 'مقدمة في الذكاء الاصطناعي' : 'Introduction to AI',
      type: 'video',
      category: 'resource',
      module: 'Intelligence Artificielle',
      moduleCode: 'IA401',
      professor: 'Dr. Sara Kamali',
      uploadDate: '2024-01-10',
      size: '245 MB',
      downloads: 234,
      description: language === 'fr' ? 
        'Vidéo d\'introduction aux concepts fondamentaux de l\'intelligence artificielle.' :
        language === 'ar' ? 
        'فيديو مقدمة للمفاهيم الأساسية للذكاء الاصطناعي.' :
        'Introduction video to fundamental concepts of artificial intelligence.',
      tags: ['AI', 'Machine Learning', 'Neural Networks', 'Introduction'],
      isPublic: true,
      year: '3ème'
    },
    {
      id: '5',
      title: language === 'fr' ? 'Template - Rapport de Stage' : language === 'ar' ? 'قالب - تقرير تدريب' : 'Template - Internship Report',
      type: 'doc',
      category: 'template',
      module: 'Tous',
      moduleCode: 'ALL',
      professor: 'Administration',
      uploadDate: '2024-01-05',
      size: '856 KB',
      downloads: 178,
      description: language === 'fr' ? 
        'Template officiel pour la rédaction des rapports de stage.' :
        language === 'ar' ? 
        'قالب رسمي لكتابة تقارير التدريب.' :
        'Official template for writing internship reports.',
      tags: ['Template', 'Internship', 'Report', 'Official'],
      isPublic: true,
      year: 'Toutes'
    }
  ]);

  // Sample folders data
  const [folders, setFolders] = useState<Folder[]>([
    {
      id: '1',
      name: language === 'fr' ? 'Ressources PW101' : language === 'ar' ? 'مصادر PW101' : 'PW101 Resources',
      module: 'Programmation Web',
      moduleCode: 'PW101',
      professor: 'Dr. Mohammed Alami',
      createdDate: '2024-01-01',
      documentCount: 12,
      totalSize: '45.6 MB',
      description: language === 'fr' ? 
        'Dossier contenant toutes les ressources du module PW101.' :
        language === 'ar' ? 
        'مجلد يحتوي على جميع مصادر وحدة PW101.' :
        'Folder containing all resources for PW101 module.',
      isPublic: true,
      year: '1ère'
    },
    {
      id: '2',
      name: language === 'fr' ? 'Examens BD201' : language === 'ar' ? 'امتحانات BD201' : 'BD201 Exams',
      module: 'Bases de Données',
      moduleCode: 'BD201',
      professor: 'Dr. Fatima Zahra',
      createdDate: '2024-01-03',
      documentCount: 8,
      totalSize: '12.3 MB',
      description: language === 'fr' ? 
        'Collection des examens et corrigés du module BD201.' :
        language === 'ar' ? 
        'مجموعة الامتحانات والحلول لوحدة BD201.' :
        'Collection of exams and solutions for BD201 module.',
      isPublic: false,
      year: '2ème'
    }
  ]);

  const modules = [
    { id: 'all', name: language === 'fr' ? 'Tous les modules' : language === 'ar' ? 'جميع الوحدات' : 'All Modules' },
    { id: 'PW101', name: 'PW101 - Programmation Web' },
    { id: 'BD201', name: 'BD201 - Bases de Données' },
    { id: 'RS301', name: 'RS301 - Réseaux' },
    { id: 'IA401', name: 'IA401 - Intelligence Artificielle' }
  ];

  const categories = [
    { id: 'all', name: language === 'fr' ? 'Toutes les catégories' : language === 'ar' ? 'جميع الفئات' : 'All Categories' },
    { id: 'course', name: language === 'fr' ? 'Cours' : language === 'ar' ? 'الدروس' : 'Courses' },
    { id: 'assignment', name: language === 'fr' ? 'Devoirs' : language === 'ar' ? 'الواجبات' : 'Assignments' },
    { id: 'exam', name: language === 'fr' ? 'Examens' : language === 'ar' ? 'الامتحانات' : 'Exams' },
    { id: 'resource', name: language === 'fr' ? 'Ressources' : language === 'ar' ? 'المصادر' : 'Resources' },
    { id: 'template', name: language === 'fr' ? 'Templates' : language === 'ar' ? 'قوالب' : 'Templates' }
  ];

  const years = [
    { id: 'all', name: language === 'fr' ? 'Toutes les années' : language === 'ar' ? 'جميع السنوات' : 'All Years' },
    { id: '1ère', name: '1ère' },
    { id: '2ème', name: '2ème' },
    { id: '3ème', name: '3ème' }
  ];

  const types = [
    { id: 'all', name: language === 'fr' ? 'Tous les types' : language === 'ar' ? 'جميع الأنواع' : 'All Types' },
    { id: 'pdf', name: 'PDF' },
    { id: 'doc', name: 'Word' },
    { id: 'ppt', name: 'PowerPoint' },
    { id: 'video', name: 'Video' }
  ];

  const getFilteredDocuments = () => {
    let filtered = documents;

    if (selectedModule !== 'all') {
      filtered = filtered.filter(doc => doc.moduleCode === selectedModule);
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(doc => doc.category === selectedCategory);
    }

    if (selectedYear !== 'all') {
      filtered = filtered.filter(doc => doc.year === selectedYear);
    }

    if (selectedType !== 'all') {
      filtered = filtered.filter(doc => doc.type === selectedType);
    }

    if (showPublicOnly) {
      filtered = filtered.filter(doc => doc.isPublic);
    }

    if (searchTerm) {
      filtered = filtered.filter(doc =>
        doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    return filtered.sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime());
  };

  const getFilteredFolders = () => {
    let filtered = folders;

    if (selectedModule !== 'all') {
      filtered = filtered.filter(folder => folder.moduleCode === selectedModule);
    }

    if (selectedYear !== 'all') {
      filtered = filtered.filter(folder => folder.year === selectedYear);
    }

    if (showPublicOnly) {
      filtered = filtered.filter(folder => folder.isPublic);
    }

    if (searchTerm) {
      filtered = filtered.filter(folder =>
        folder.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        folder.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered.sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime());
  };

  const handleDownloadDocument = (document: Document) => {
    alert(language === 'fr' ? `Téléchargement de ${document.title}...` : 
          language === 'ar' ? `جاري تحميل ${document.title}...` : 
          `Downloading ${document.title}...`);
  };

  const handlePreviewDocument = (document: Document) => {
    setSelectedDocument(document);
    setShowPreview(true);
  };

  const handleDeleteDocument = (documentId: string) => {
    if (confirm(language === 'fr' ? 'Supprimer ce document? Cette action est irréversible.' : 
                   language === 'ar' ? 'حذف هذا المستند؟ هذا الإجراء لا رجعة فيه.' : 
                   'Delete this document? This action is irreversible.')) {
      setDocuments(prev => prev.filter(doc => doc.id !== documentId));
    }
  };

  const handleDeleteFolder = (folderId: string) => {
    if (confirm(language === 'fr' ? 'Supprimer ce dossier et tous ses documents?' : 
                   language === 'ar' ? 'حذف هذا المجلد وجميع مستنداته؟' : 
                   'Delete this folder and all its documents?')) {
      setFolders(prev => prev.filter(folder => folder.id !== folderId));
    }
  };

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="w-8 h-8 text-red-500" />;
      case 'doc': return <FileText className="w-8 h-8 text-blue-500" />;
      case 'ppt': return <FileText className="w-8 h-8 text-orange-500" />;
      case 'video': return <FileText className="w-8 h-8 text-purple-500" />;
      default: return <File className="w-8 h-8 text-gray-500" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'course': return 'text-blue-600 bg-blue-100 border-blue-200';
      case 'assignment': return 'text-green-600 bg-green-100 border-green-200';
      case 'exam': return 'text-red-600 bg-red-100 border-red-200';
      case 'resource': return 'text-purple-600 bg-purple-100 border-purple-200';
      case 'template': return 'text-orange-600 bg-orange-100 border-orange-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const filteredDocuments = getFilteredDocuments();
  const filteredFolders = getFilteredFolders();

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <ChefDeFiliereHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {language === 'fr' ? 'Gestion des Documents' : language === 'ar' ? 'إدارة المستندات' : 'Document Management'}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Filters */}
          <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-2xl font-bold text-brown-800">
                {language === 'fr' ? 'Filtres et Actions' : language === 'ar' ? 'الفلاتر والإجراءات' : 'Filters and Actions'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-4">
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
                    {language === 'fr' ? 'Type' : language === 'ar' ? 'النوع' : 'Type'}
                  </label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                  >
                    {types.map(type => (
                      <option key={type.id} value={type.id}>{type.name}</option>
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
                    {language === 'fr' ? 'Options' : language === 'ar' ? 'خيارات' : 'Options'}
                  </label>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="publicOnly"
                      checked={showPublicOnly}
                      onChange={(e) => setShowPublicOnly(e.target.checked)}
                      className="mr-2"
                    />
                    <label htmlFor="publicOnly" className="text-sm">
                      {language === 'fr' ? 'Public uniquement' : language === 'ar' ? 'العام فقط' : 'Public only'}
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowFolders(!showFolders)}
                >
                  <Folder className="w-4 h-4 mr-2 flex-shrink-0" />
                  {showFolders ? (language === 'fr' ? 'Masquer les dossiers' : language === 'ar' ? 'إخفاء المجلدات' : 'Hide Folders') : (language === 'fr' ? 'Afficher les dossiers' : language === 'ar' ? 'عرض المجلدات' : 'Show Folders')}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                >
                  {viewMode === 'grid' ? 
                    <FileText className="w-4 h-4 mr-2 flex-shrink-0" /> : 
                    <FolderOpen className="w-4 h-4 mr-2 flex-shrink-0" />}
                  {viewMode === 'grid' ? 
                    (language === 'fr' ? 'Vue liste' : language === 'ar' ? 'عرض القائمة' : 'List View') : 
                    (language === 'fr' ? 'Vue grille' : language === 'ar' ? 'عرض الشبكة' : 'Grid View')}
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Upload className="w-4 h-4 mr-2 flex-shrink-0" />
                  {language === 'fr' ? 'Téléverser' : language === 'ar' ? 'رفع' : 'Upload'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Folders */}
          {showFolders && filteredFolders.length > 0 && (
            <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
              <CardHeader className="bg-purple-50 border-b border-purple-200">
                <CardTitle className="text-xl font-bold text-purple-800">
                  {language === 'fr' ? 'Dossiers' : language === 'ar' ? 'المجلدات' : 'Folders'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
                  {filteredFolders.map(folder => (
                    <Card key={folder.id} className="border-purple-200 hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <Folder className="w-12 h-12 text-purple-500" />
                            <div>
                              <h3 className="font-bold text-gray-800">{folder.name}</h3>
                              <p className="text-sm text-gray-600">{folder.module}</p>
                            </div>
                          </div>
                          <div className="flex gap-1">
                            <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-4">{folder.description}</p>
                        
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <div className="flex items-center gap-4">
                            <span>{folder.documentCount} {language === 'fr' ? 'documents' : language === 'ar' ? 'مستندات' : 'documents'}</span>
                            <span>{folder.totalSize}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {folder.isPublic && (
                              <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                                {language === 'fr' ? 'Public' : language === 'ar' ? 'عام' : 'Public'}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
                          <span>{folder.professor}</span>
                          <span>{new Date(folder.createdDate).toLocaleDateString()}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Documents */}
          <Card className="shadow-lg border-brown-200 overflow-hidden">
            <CardHeader className="bg-blue-50 border-b border-blue-200">
              <CardTitle className="text-xl font-bold text-blue-800">
                {language === 'fr' ? 'Documents' : language === 'ar' ? 'المستندات' : 'Documents'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDocuments.map(document => (
                    <Card key={document.id} className="border-blue-200 hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            {getDocumentIcon(document.type)}
                            <div>
                              <h3 className="font-bold text-gray-800 text-sm">{document.title}</h3>
                              <p className="text-xs text-gray-600">{document.module}</p>
                            </div>
                          </div>
                          <div className="flex gap-1">
                            <Button size="sm" variant="outline" onClick={() => handlePreviewDocument(document)}>
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleDownloadDocument(document)}>
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700" onClick={() => handleDeleteDocument(document.id)}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{document.description}</p>
                        
                        <div className="flex flex-wrap gap-1 mb-4">
                          {document.tags.slice(0, 2).map(tag => (
                            <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                              {tag}
                            </span>
                          ))}
                          {document.tags.length > 2 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                              +{document.tags.length - 2}
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <div className="flex items-center gap-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(document.category)}`}>
                              {document.category}
                            </span>
                            <span>{document.size}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Download className="w-3 h-3" />
                            <span>{document.downloads}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
                          <span>{document.professor}</span>
                          <span>{new Date(document.uploadDate).toLocaleDateString()}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="border border-gray-200 px-4 py-3 text-left">{language === 'fr' ? 'Document' : language === 'ar' ? 'المستند' : 'Document'}</th>
                        <th className="border border-gray-200 px-4 py-3 text-left">{language === 'fr' ? 'Module' : language === 'ar' ? 'الوحدة' : 'Module'}</th>
                        <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Catégorie' : language === 'ar' ? 'الفئة' : 'Category'}</th>
                        <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Taille' : language === 'ar' ? 'الحجم' : 'Size'}</th>
                        <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Téléchargements' : language === 'ar' ? 'التحميلات' : 'Downloads'}</th>
                        <th className="border border-gray-200 px-4 py-3 text-left">{language === 'fr' ? 'Professeur' : language === 'ar' ? 'الأستاذ' : 'Professor'}</th>
                        <th className="border border-gray-200 px-4 py-3 text-center">{language === 'fr' ? 'Actions' : language === 'ar' ? 'الإجراءات' : 'Actions'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredDocuments.map(document => (
                        <tr key={document.id} className="hover:bg-gray-50">
                          <td className="border border-gray-200 px-4 py-3">
                            <div className="flex items-center gap-3">
                              {getDocumentIcon(document.type)}
                              <div>
                                <div className="font-medium text-gray-800">{document.title}</div>
                                <div className="text-sm text-gray-600">{document.description.substring(0, 50)}...</div>
                              </div>
                            </div>
                          </td>
                          <td className="border border-gray-200 px-4 py-3">
                            <div>
                              <div className="font-medium">{document.module}</div>
                              <div className="text-sm text-gray-600">{document.year}</div>
                            </div>
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(document.category)}`}>
                              {document.category}
                            </span>
                          </td>
                          <td className="border border-gray-200 px-4 py-3 text-center">{document.size}</td>
                          <td className="border border-gray-200 px-4 py-3 text-center">{document.downloads}</td>
                          <td className="border border-gray-200 px-4 py-3 text-sm">{document.professor}</td>
                          <td className="border border-gray-200 px-4 py-3 text-center">
                            <div className="flex items-center gap-1 justify-center">
                              <Button size="sm" variant="outline" onClick={() => handlePreviewDocument(document)}>
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => handleDownloadDocument(document)}>
                                <Download className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700" onClick={() => handleDeleteDocument(document.id)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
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

          {filteredDocuments.length === 0 && filteredFolders.length === 0 && (
            <Card className="shadow-lg border-brown-200 overflow-hidden">
              <CardContent className="p-12 text-center">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  {language === 'fr' ? 'Aucun document trouvé pour les filtres sélectionnés' : 
                   language === 'ar' ? 'لم يتم العثور على مستندات للفلاتر المحددة' : 
                   'No documents found for the selected filters'}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Preview Modal */}
          {showPreview && selectedDocument && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      {getDocumentIcon(selectedDocument.type)}
                      <div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedDocument.title}</h2>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>{selectedDocument.module}</span>
                          <span>•</span>
                          <span>{selectedDocument.professor}</span>
                          <span>•</span>
                          <span>{new Date(selectedDocument.uploadDate).toLocaleDateString()}</span>
                          <span>•</span>
                          <span>{selectedDocument.size}</span>
                        </div>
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
                        {language === 'fr' ? 'Description:' : language === 'ar' ? 'الوصف:' : 'Description:'}
                      </h3>
                      <p className="text-gray-700 bg-gray-50 p-4 rounded">{selectedDocument.description}</p>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Catégorie:' : language === 'ar' ? 'الفئة:' : 'Category:'}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(selectedDocument.category)}`}>
                        {selectedDocument.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Tags:' : language === 'ar' ? 'الوسوم:' : 'Tags:'}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedDocument.tags.map(tag => (
                          <span key={tag} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-gray-50 rounded">
                        <div className="text-lg font-bold text-blue-600">{selectedDocument.downloads}</div>
                        <div className="text-sm text-gray-600">{language === 'fr' ? 'Téléchargements' : language === 'ar' ? 'التحميلات' : 'Downloads'}</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded">
                        <div className="text-lg font-bold text-green-600">{selectedDocument.size}</div>
                        <div className="text-sm text-gray-600">{language === 'fr' ? 'Taille' : language === 'ar' ? 'الحجم' : 'Size'}</div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button onClick={() => handleDownloadDocument(selectedDocument)} className="bg-blue-600 hover:bg-blue-700">
                        <Download className="w-4 h-4 mr-2" />
                        {language === 'fr' ? 'Télécharger' : language === 'ar' ? 'تحميل' : 'Download'}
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

export default ChefDeFiliereDocuments;
