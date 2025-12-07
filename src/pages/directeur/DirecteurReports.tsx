import { DirecteurHeader } from "@/components/DirecteurHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Search, Download, FileText, Calendar, Filter, BarChart3, PieChart, TrendingUp, Users, BookOpen, AlertCircle, Award, Clock, FileSpreadsheet } from 'lucide-react';

interface Report {
  id: string;
  title: string;
  type: 'monthly' | 'semester' | 'annual' | 'custom';
  category: 'attendance' | 'grades' | 'success' | 'departments' | 'professors' | 'exams';
  description: string;
  generatedDate: string;
  period: string;
  format: 'pdf' | 'excel';
  size: string;
  downloadUrl: string;
  status: 'ready' | 'generating' | 'scheduled';
}

const DirecteurReports = () => {
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterFormat, setFilterFormat] = useState('all');

  // Sample data for reports
  const reports: Report[] = [
    {
      id: '1',
      title: language === 'fr' ? 'Rapport mensuel d\'assiduité' : language === 'ar' ? 'تقرير شهري للحضور' : 'Monthly Attendance Report',
      type: 'monthly',
      category: 'attendance',
      description: language === 'fr' ? 'Rapport détaillé sur les taux d\'assiduité par département et par module' :
                   language === 'ar' ? 'تقرير مفصل عن معدلات الحضور حسب القسم والوحدة' :
                   'Detailed report on attendance rates by department and module',
      generatedDate: '2024-01-31',
      period: language === 'fr' ? 'Janvier 2024' : language === 'ar' ? 'يناير 2024' : 'January 2024',
      format: 'pdf',
      size: '2.3 MB',
      downloadUrl: '#',
      status: 'ready'
    },
    {
      id: '2',
      title: language === 'fr' ? 'Rapport semestriel des résultats' : language === 'ar' ? 'تقرير نصف سنوي للنتائج' : 'Semester Results Report',
      type: 'semester',
      category: 'grades',
      description: language === 'fr' ? 'Analyse complète des résultats des étudiants pour le semestre S1' :
                   language === 'ar' ? 'تحليل شامل لنتائج الطلاب للفصل الدراسي S1' :
                   'Complete analysis of student results for semester S1',
      generatedDate: '2024-01-15',
      period: language === 'fr' ? 'Semestre 1 - 2023/2024' : language === 'ar' ? 'الفصل الدراسي 1 - 2023/2024' : 'Semester 1 - 2023/2024',
      format: 'excel',
      size: '5.7 MB',
      downloadUrl: '#',
      status: 'ready'
    },
    {
      id: '3',
      title: language === 'fr' ? 'Rapport annuel de réussite' : language === 'ar' ? 'تقرير سنوي للنجاح' : 'Annual Success Report',
      type: 'annual',
      category: 'success',
      description: language === 'fr' ? 'Rapport annuel sur les taux de réussite et les performances globales' :
                   language === 'ar' ? 'تقرير سنوي عن معدلات النجاح والأداء العام' :
                   'Annual report on success rates and overall performance',
      generatedDate: '2024-01-10',
      period: language === 'fr' ? 'Année 2023' : language === 'ar' ? 'سنة 2023' : 'Year 2023',
      format: 'pdf',
      size: '8.1 MB',
      downloadUrl: '#',
      status: 'ready'
    },
    {
      id: '4',
      title: language === 'fr' ? 'Rapport sur les filières' : language === 'ar' ? 'تقرير عن التخصصات' : 'Department Report',
      type: 'semester',
      category: 'departments',
      description: language === 'fr' ? 'Analyse comparative des performances par filière' :
                   language === 'ar' ? 'تحليل مقارن للأداء حسب التخصص' :
                   'Comparative analysis of performance by department',
      generatedDate: '2024-01-20',
      period: language === 'fr' ? 'Semestre 1 - 2023/2024' : language === 'ar' ? 'الفصل الدراسي 1 - 2023/2024' : 'Semester 1 - 2023/2024',
      format: 'excel',
      size: '3.4 MB',
      downloadUrl: '#',
      status: 'ready'
    },
    {
      id: '5',
      title: language === 'fr' ? 'Rapport sur les absences' : language === 'ar' ? 'تقرير عن الغيابات' : 'Absences Report',
      type: 'monthly',
      category: 'attendance',
      description: language === 'fr' ? 'Statistiques détaillées des absences par étudiant et par module' :
                   language === 'ar' ? 'إحصائيات مفصلة للغيابات حسب الطالب والوحدة' :
                   'Detailed statistics of absences by student and module',
      generatedDate: '2024-01-25',
      period: language === 'fr' ? 'Janvier 2024' : language === 'ar' ? 'يناير 2024' : 'January 2024',
      format: 'pdf',
      size: '4.2 MB',
      downloadUrl: '#',
      status: 'ready'
    },
    {
      id: '6',
      title: language === 'fr' ? 'Rapport sur les professeurs' : language === 'ar' ? 'تقرير عن الأساتذة' : 'Professors Report',
      type: 'semester',
      category: 'professors',
      description: language === 'fr' ? 'Évaluation des performances et charge d\'enseignement des professeurs' :
                   language === 'ar' ? 'تقييم أداء وعبء التدريس للأساتذة' :
                   'Performance evaluation and teaching load of professors',
      generatedDate: '2024-01-18',
      period: language === 'fr' ? 'Semestre 1 - 2023/2024' : language === 'ar' ? 'الفصل الدراسي 1 - 2023/2024' : 'Semester 1 - 2023/2024',
      format: 'excel',
      size: '2.8 MB',
      downloadUrl: '#',
      status: 'ready'
    },
    {
      id: '7',
      title: language === 'fr' ? 'Statistiques des examens finaux' : language === 'ar' ? 'إحصائيات الامتحانات النهائية' : 'Final Exams Statistics',
      type: 'semester',
      category: 'exams',
      description: language === 'fr' ? 'Résultats et analyse des examens finaux par module' :
                   language === 'ar' ? 'نتائج وتحليل الامتحانات النهائية حسب الوحدة' :
                   'Results and analysis of final exams by module',
      generatedDate: '2024-01-22',
      period: language === 'fr' ? 'Semestre 1 - 2023/2024' : language === 'ar' ? 'الفصل الدراسي 1 - 2023/2024' : 'Semester 1 - 2023/2024',
      format: 'pdf',
      size: '6.5 MB',
      downloadUrl: '#',
      status: 'generating'
    }
  ];

  const types = [
    { id: 'all', name: language === 'fr' ? 'Tous les types' : language === 'ar' ? 'جميع الأنواع' : 'All Types' },
    { id: 'monthly', name: language === 'fr' ? 'Mensuel' : language === 'ar' ? 'شهري' : 'Monthly' },
    { id: 'semester', name: language === 'fr' ? 'Semestriel' : language === 'ar' ? 'نصف سنوي' : 'Semester' },
    { id: 'annual', name: language === 'fr' ? 'Annuel' : language === 'ar' ? 'سنوي' : 'Annual' }
  ];

  const categories = [
    { id: 'all', name: language === 'fr' ? 'Toutes les catégories' : language === 'ar' ? 'جميع الفئات' : 'All Categories' },
    { id: 'attendance', name: language === 'fr' ? 'Assiduité' : language === 'ar' ? 'الحضور' : 'Attendance' },
    { id: 'grades', name: language === 'fr' ? 'Notes' : language === 'ar' ? 'الدرجات' : 'Grades' },
    { id: 'success', name: language === 'fr' ? 'Réussite' : language === 'ar' ? 'النجاح' : 'Success' },
    { id: 'departments', name: language === 'fr' ? 'Filières' : language === 'ar' ? 'التخصصات' : 'Departments' },
    { id: 'professors', name: language === 'fr' ? 'Professeurs' : language === 'ar' ? 'الأساتذة' : 'Professors' },
    { id: 'exams', name: language === 'fr' ? 'Examens' : language === 'ar' ? 'الامتحانات' : 'Exams' }
  ];

  const formats = [
    { id: 'all', name: language === 'fr' ? 'Tous les formats' : language === 'ar' ? 'جميع التنسيقات' : 'All Formats' },
    { id: 'pdf', name: 'PDF' },
    { id: 'excel', name: 'Excel' }
  ];

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || report.type === filterType;
    const matchesCategory = filterCategory === 'all' || report.category === filterCategory;
    const matchesFormat = filterFormat === 'all' || report.format === filterFormat;
    return matchesSearch && matchesType && matchesCategory && matchesFormat;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'text-green-600 bg-green-100';
      case 'generating': return 'text-yellow-600 bg-yellow-100';
      case 'scheduled': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'ready': return language === 'fr' ? 'Prêt' : language === 'ar' ? 'جاهز' : 'Ready';
      case 'generating': return language === 'fr' ? 'En cours' : language === 'ar' ? 'قيد الإنشاء' : 'Generating';
      case 'scheduled': return language === 'fr' ? 'Programmé' : language === 'ar' ? 'مجدول' : 'Scheduled';
      default: return status;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'attendance': return <AlertCircle className="w-5 h-5 text-orange-500" />;
      case 'grades': return <Award className="w-5 h-5 text-purple-500" />;
      case 'success': return <TrendingUp className="w-5 h-5 text-green-500" />;
      case 'departments': return <BookOpen className="w-5 h-5 text-blue-500" />;
      case 'professors': return <Users className="w-5 h-5 text-indigo-500" />;
      case 'exams': return <FileText className="w-5 h-5 text-red-500" />;
      default: return <FileText className="w-5 h-5 text-gray-500" />;
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'attendance': return language === 'fr' ? 'Assiduité' : language === 'ar' ? 'الحضور' : 'Attendance';
      case 'grades': return language === 'fr' ? 'Notes' : language === 'ar' ? 'الدرجات' : 'Grades';
      case 'success': return language === 'fr' ? 'Réussite' : language === 'ar' ? 'النجاح' : 'Success';
      case 'departments': return language === 'fr' ? 'Filières' : language === 'ar' ? 'التخصصات' : 'Departments';
      case 'professors': return language === 'fr' ? 'Professeurs' : language === 'ar' ? 'الأساتذة' : 'Professors';
      case 'exams': return language === 'fr' ? 'Examens' : language === 'ar' ? 'الامتحانات' : 'Exams';
      default: return category;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'monthly': return 'text-blue-600 bg-blue-100';
      case 'semester': return 'text-purple-600 bg-purple-100';
      case 'annual': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'monthly': return language === 'fr' ? 'Mensuel' : language === 'ar' ? 'شهري' : 'Monthly';
      case 'semester': return language === 'fr' ? 'Semestriel' : language === 'ar' ? 'نصف سنوي' : 'Semester';
      case 'annual': return language === 'fr' ? 'Annuel' : language === 'ar' ? 'سنوي' : 'Annual';
      default: return type;
    }
  };

  const downloadReport = (report: Report) => {
    if (report.status === 'ready') {
      alert(language === 'fr' ? `Téléchargement de ${report.title}...` :
            language === 'ar' ? `تحميل ${report.title}...` :
            `Downloading ${report.title}...`);
    } else {
      alert(language === 'fr' ? 'Le rapport n\'est pas encore prêt' :
            language === 'ar' ? 'التقرير ليس جاهزًا بعد' :
            'Report is not ready yet');
    }
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <DirecteurHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {language === 'fr' ? 'Rapports PDF / Excel' : language === 'ar' ? 'تقارير PDF / Excel' : 'PDF / Excel Reports'}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={language === 'fr' ? 'Rechercher un rapport...' : language === 'ar' ? 'البحث عن تقرير...' : 'Search for a report...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500 ${language === 'ar' ? 'pr-10 pl-4' : ''}`}
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
            >
              {types.map(type => (
                <option key={type.id} value={type.id}>{type.name}</option>
              ))}
            </select>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
            <select
              value={filterFormat}
              onChange={(e) => setFilterFormat(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
            >
              {formats.map(format => (
                <option key={format.id} value={format.id}>{format.name}</option>
              ))}
            </select>
          </div>

          {/* Reports Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredReports.map((report) => (
              <Card key={report.id} className="shadow-lg border-brown-200 hover:shadow-xl transition-shadow">
                <CardHeader className="bg-gradient-to-r from-gray-50 to-blue-50 border-b border-brown-200">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getCategoryIcon(report.category)}
                        <CardTitle className="text-lg font-bold text-brown-800">{report.title}</CardTitle>
                      </div>
                      <div className="flex gap-2 mb-2">
                        <Badge className={getTypeColor(report.type)}>
                          {getTypeText(report.type)}
                        </Badge>
                        <Badge className="text-gray-600 bg-gray-100">
                          {getCategoryName(report.category)}
                        </Badge>
                      </div>
                      <Badge className={getStatusColor(report.status)}>
                        {getStatusText(report.status)}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      {report.format === 'pdf' ? (
                        <FileText className="w-6 h-6 text-red-500" />
                      ) : (
                        <FileSpreadsheet className="w-6 h-6 text-green-500" />
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-4">{report.description}</p>

                  {/* Report Info */}
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">{language === 'fr' ? 'Période' : language === 'ar' ? 'الفترة' : 'Period'}:</span>
                      <span className="font-medium">{report.period}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">{language === 'fr' ? 'Généré le' : language === 'ar' ? 'تم إنشاؤه في' : 'Generated'}:</span>
                      <span className="font-medium">{new Date(report.generatedDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">{language === 'fr' ? 'Taille' : language === 'ar' ? 'الحجم' : 'Size'}:</span>
                      <span className="font-medium">{report.size}</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button 
                    onClick={() => downloadReport(report)}
                    className={`w-full ${report.status === 'ready' ? 'bg-brown-600 hover:bg-brown-700' : 'bg-gray-400 hover:bg-gray-500'}`}
                    variant="outline"
                    disabled={report.status !== 'ready'}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    {report.status === 'ready' ? 
                      (language === 'fr' ? 'Télécharger' : language === 'ar' ? 'تحميل' : 'Download') :
                      (language === 'fr' ? 'En cours de génération...' : language === 'ar' ? 'قيد الإنشاء...' : 'Generating...')
                    }
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6 text-center">
                <FileText className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-800">{reports.length}</div>
                <div className="text-sm text-blue-600">{language === 'fr' ? 'Total des rapports' : language === 'ar' ? 'إجمالي التقارير' : 'Total Reports'}</div>
              </CardContent>
            </Card>
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-800">{reports.filter(r => r.status === 'ready').length}</div>
                <div className="text-sm text-green-600">{language === 'fr' ? 'Rapports prêts' : language === 'ar' ? 'التقارير الجاهزة' : 'Ready Reports'}</div>
              </CardContent>
            </Card>
            <Card className="bg-yellow-50 border-yellow-200">
              <CardContent className="p-6 text-center">
                <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-yellow-800">{reports.filter(r => r.status === 'generating').length}</div>
                <div className="text-sm text-yellow-600">{language === 'fr' ? 'En cours' : language === 'ar' ? 'قيد الإنشاء' : 'Generating'}</div>
              </CardContent>
            </Card>
            <Card className="bg-purple-50 border-purple-200">
              <CardContent className="p-6 text-center">
                <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-800">{reports.filter(r => r.format === 'pdf').length}</div>
                <div className="text-sm text-purple-600">{language === 'fr' ? 'Rapports PDF' : language === 'ar' ? 'تقارير PDF' : 'PDF Reports'}</div>
              </CardContent>
            </Card>
          </div>

          {/* Report Categories Overview */}
          <Card className="shadow-lg border-brown-200">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-xl font-bold text-brown-800">
                {language === 'fr' ? 'Aperçu des catégories' : language === 'ar' ? 'نظرة عامة على الفئات' : 'Categories Overview'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {categories.slice(1).map(category => {
                  const count = reports.filter(r => r.category === category.id).length;
                  return (
                    <div key={category.id} className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="flex justify-center mb-2">
                        {getCategoryIcon(category.id)}
                      </div>
                      <div className="text-lg font-bold text-gray-800">{count}</div>
                      <div className="text-xs text-gray-600">{category.name}</div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default DirecteurReports;
