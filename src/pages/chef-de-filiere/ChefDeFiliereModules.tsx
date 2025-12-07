import { ChefDeFiliereHeader } from "@/components/ChefDeFiliereHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { BookOpen, Search, Users, Edit, Save, X, FileText, Download, Plus, AlertCircle } from 'lucide-react';

interface Module {
  id: string;
  name: string;
  code: string;
  coefficient: number;
  responsibleProfessor: string;
  description: string;
  supports: Array<{ name: string; type: string; url: string; size: string }>;
  enrolledStudents: number;
  totalHours: number;
  semester: 'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'S6';
  year: '1ère' | '2ème' | '3ème';
}

const ChefDeFiliereModules = () => {
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedSemester, setSelectedSemester] = useState<string>('all');
  const [editingModule, setEditingModule] = useState<string | null>(null);
  const [modules, setModules] = useState<Module[]>([
    {
      id: '1',
      name: 'Programmation Web',
      code: 'PW101',
      coefficient: 3,
      responsibleProfessor: 'Dr. Mohammed Alami',
      description: language === 'fr' ? 
        'Ce module couvre les fondamentaux du développement web incluant HTML5, CSS3, JavaScript, ainsi que les frameworks modernes comme React et Vue.js. Les étudiants apprendront à créer des applications web dynamiques et responsives.' :
        language === 'ar' ? 
        'هذه الوحدة تغطي أساسيات تطوير الويب بما في ذلك HTML5، CSS3، JavaScript، بالإضافة إلى الأطر الحديثة مثل React و Vue.js. سيتعلم الطلاب إنشاء تطبيقات ويب ديناميكية وسريعة الاستجابة.' :
        'This module covers the fundamentals of web development including HTML5, CSS3, JavaScript, as well as modern frameworks like React and Vue.js. Students will learn to create dynamic and responsive web applications.',
      supports: [
        { name: 'Cours HTML5.pdf', type: 'PDF', url: '#', size: '2.5 MB' },
        { name: 'Exercices CSS3.zip', type: 'ZIP', url: '#', size: '1.2 MB' },
        { name: 'Projet React.docx', type: 'DOCX', url: '#', size: '856 KB' }
      ],
      enrolledStudents: 45,
      totalHours: 60,
      semester: 'S1',
      year: '1ère'
    },
    {
      id: '2',
      name: 'Bases de Données',
      code: 'BD201',
      coefficient: 4,
      responsibleProfessor: 'Dr. Fatima Zahra',
      description: language === 'fr' ? 
        'Introduction aux bases de données relationnelles et non-relationnelles. Le module inclut la conception de schémas, le langage SQL, l\'optimisation des requêtes et la gestion de systèmes comme MySQL et MongoDB.' :
        language === 'ar' ? 
        'مقدمة في قواعد البيانات العلائقية وغير العلائقية. تشمل الوحدة تصميم المخططات، لغة SQL، تحسين الاستعلامات وإدارة أنظمة مثل MySQL و MongoDB.' :
        'Introduction to relational and non-relational databases. The module includes schema design, SQL language, query optimization and management of systems like MySQL and MongoDB.',
      supports: [
        { name: 'Support SQL.pdf', type: 'PDF', url: '#', size: '3.1 MB' },
        { name: 'TP MySQL.zip', type: 'ZIP', url: '#', size: '2.8 MB' },
        { name: 'MongoDB Guide.pdf', type: 'PDF', url: '#', size: '1.5 MB' }
      ],
      enrolledStudents: 42,
      totalHours: 75,
      semester: 'S2',
      year: '2ème'
    },
    {
      id: '3',
      name: 'Réseaux',
      code: 'RS301',
      coefficient: 3,
      responsibleProfessor: 'Dr. Youssef Amrani',
      description: language === 'fr' ? 
        'Étude des concepts fondamentaux des réseaux informatiques : protocoles TCP/IP, routage, sécurité réseau, configuration des équipements, et administration des infrastructures réseau.' :
        language === 'ar' ? 
        'دراسة المفاهيم الأساسية لشبكات الكمبيوتر: بروتوكولات TCP/IP، التوجيه، أمان الشبكة، تكوين المعدات، وإدارة البنية التحتية للشبكة.' :
        'Study of fundamental computer networking concepts: TCP/IP protocols, routing, network security, equipment configuration, and network infrastructure administration.',
      supports: [
        { name: 'Cours Réseaux.pdf', type: 'PDF', url: '#', size: '4.2 MB' },
        { name: 'Labo Cisco.zip', type: 'ZIP', url: '#', size: '3.5 MB' }
      ],
      enrolledStudents: 38,
      totalHours: 60,
      semester: 'S3',
      year: '2ème'
    },
    {
      id: '4',
      name: 'Intelligence Artificielle',
      code: 'IA401',
      coefficient: 4,
      responsibleProfessor: 'Dr. Sara Kamali',
      description: language === 'fr' ? 
        'Introduction à l\'intelligence artificielle et au machine learning. Le module couvre les algorithmes d\'apprentissage supervisé et non-supervisé, les réseaux de neurones et les applications pratiques de l\'IA.' :
        language === 'ar' ? 
        'مقدمة في الذكاء الاصطناعي وتعلم الآلة. تغطي الوحدة خوارزميات التعلم الخاضع للإشراف وغير الخاضع للإشراف، الشبكات العصبية والتطبيقات العملية للذكاء الاصطناعي.' :
        'Introduction to artificial intelligence and machine learning. The module covers supervised and unsupervised learning algorithms, neural networks and practical applications of AI.',
      supports: [
        { name: 'ML Algorithms.pdf', type: 'PDF', url: '#', size: '5.8 MB' },
        { name: 'Python Notebook.zip', type: 'ZIP', url: '#', size: '4.2 MB' },
        { name: 'Neural Networks.pdf', type: 'PDF', url: '#', size: '3.1 MB' }
      ],
      enrolledStudents: 35,
      totalHours: 75,
      semester: 'S4',
      year: '3ème'
    }
  ]);

  const years = [
    { id: 'all', name: language === 'fr' ? 'Toutes les années' : language === 'ar' ? 'جميع السنوات' : 'All Years' },
    { id: '1ère', name: language === 'fr' ? '1ère année' : language === 'ar' ? 'السنة الأولى' : '1st Year' },
    { id: '2ème', name: language === 'fr' ? '2ème année' : language === 'ar' ? 'السنة الثانية' : '2nd Year' },
    { id: '3ème', name: language === 'fr' ? '3ème année' : language === 'ar' ? 'السنة الثالثة' : '3rd Year' }
  ];

  const semesters = [
    { id: 'all', name: language === 'fr' ? 'Tous les semestres' : language === 'ar' ? 'جميع الفصول' : 'All Semesters' },
    { id: 'S1', name: 'S1' },
    { id: 'S2', name: 'S2' },
    { id: 'S3', name: 'S3' },
    { id: 'S4', name: 'S4' },
    { id: 'S5', name: 'S5' },
    { id: 'S6', name: 'S6' }
  ];

  const availableProfessors = [
    'Dr. Mohammed Alami',
    'Dr. Fatima Zahra',
    'Dr. Youssef Amrani',
    'Dr. Sara Kamali',
    'Dr. Ahmed Bennani'
  ];

  const getFilteredModules = () => {
    let filtered = modules;

    if (selectedYear !== 'all') {
      filtered = filtered.filter(module => module.year === selectedYear);
    }

    if (selectedSemester !== 'all') {
      filtered = filtered.filter(module => module.semester === selectedSemester);
    }

    if (searchTerm) {
      filtered = filtered.filter(module =>
        module.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        module.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        module.responsibleProfessor.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered.sort((a, b) => a.name.localeCompare(b.name));
  };

  const getStatistics = () => {
    const total = modules.length;
    const totalStudents = modules.reduce((sum, m) => sum + m.enrolledStudents, 0);
    const totalHours = modules.reduce((sum, m) => sum + m.totalHours, 0);
    const averageCoefficient = (modules.reduce((sum, m) => sum + m.coefficient, 0) / total).toFixed(1);

    return { total, totalStudents, totalHours, averageCoefficient };
  };

  const handleEditModule = (moduleId: string) => {
    setEditingModule(moduleId);
  };

  const handleSaveModule = (moduleId: string, field: string, value: string | number) => {
    setModules(prev => prev.map(module => 
      module.id === moduleId ? { ...module, [field]: value } : module
    ));
  };

  const handleCancelEdit = () => {
    setEditingModule(null);
  };

  const handleDownloadSupport = (supportName: string, supportType: string) => {
    // Create a mock download based on the file type
    const mockContent = supportType === 'PDF' ? 
      '%PDF-1.4\n%âãÏÓ\n1 0 obj\n<<\n/Title (' + supportName + ')\n/Creator (ESTN Connect)\n>>\nendobj\n2 0 obj\n<<\n/Type /Catalog\n/Pages 3 0 R\n>>\nendobj\n3 0 obj\n<<\n/Type /Pages\n/Kids [4 0 R]\n/Count 1\n>>\nendobj\n4 0 obj\n<<\n/Type /Page\n/Parent 3 0 R\n/MediaBox [0 0 612 792]\n>>\nendobj\nxref\n0 5\n0000000000 65535 f \n0000000009 00000 n \n0000000054 00000 n \n0000000101 00000 n \n0000000158 00000 n \ntrailer\n<<\n/Size 5\n/Root 2 0 R\n>>\nstartxref\n256\n%%EOF' :
      supportType === 'ZIP' ? 'PK\x03\x04\nMock ZIP content for ' + supportName :
      'Mock ' + supportType + ' content for ' + supportName;

    // Create blob and download
    const blob = new Blob([mockContent], { 
      type: supportType === 'PDF' ? 'application/pdf' : 
            supportType === 'ZIP' ? 'application/zip' : 
            supportType === 'DOCX' ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' :
            'application/octet-stream'
    });
    
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = supportName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    // Show success message
    alert(language === 'fr' ? `${supportName} téléchargé avec succès!` : 
          language === 'ar' ? `تم تحميل ${supportName} بنجاح!` : 
          `${supportName} downloaded successfully!`);
  };

  const stats = getStatistics();

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <ChefDeFiliereHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {language === 'fr' ? 'Gestion des Modules' : language === 'ar' ? 'إدارة الوحدات' : 'Module Management'}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Statistics */}
          <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
            <CardHeader className="bg-blue-50 border-b border-blue-200">
              <CardTitle className="text-xl font-bold text-blue-800">
                {language === 'fr' ? 'Statistiques des Modules' : language === 'ar' ? 'إحصائيات الوحدات' : 'Module Statistics'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Total modules' : language === 'ar' ? 'إجمالي الوحدات' : 'Total Modules'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{stats.totalStudents}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Total étudiants' : language === 'ar' ? 'إجمالي الطلاب' : 'Total Students'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{stats.totalHours}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Total heures' : language === 'ar' ? 'إجمالي الساعات' : 'Total Hours'}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{stats.averageCoefficient}</div>
                  <div className="text-sm text-gray-600">{language === 'fr' ? 'Coef. moyen' : language === 'ar' ? 'المعامل المتوسط' : 'Avg. Coefficient'}</div>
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                    {language === 'fr' ? 'Semestre' : language === 'ar' ? 'الفصل' : 'Semester'}
                  </label>
                  <select
                    value={selectedSemester}
                    onChange={(e) => setSelectedSemester(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                  >
                    {semesters.map(semester => (
                      <option key={semester.id} value={semester.id}>{semester.name}</option>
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

          {/* Modules List */}
          <div className="space-y-6">
            {getFilteredModules().map(module => (
              <Card key={module.id} className="shadow-lg border-brown-200 overflow-hidden">
                <CardHeader className="bg-white border-b border-gray-200">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-brown-200 rounded-full flex items-center justify-center">
                          <BookOpen className="w-6 h-6 text-brown-600" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">{module.name}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">{module.code}</span>
                            <span>{module.year} • {module.semester}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-orange-600">{module.coefficient}</div>
                        <div className="text-xs text-gray-600">{language === 'fr' ? 'Coefficient' : language === 'ar' ? 'المعامل' : 'Coefficient'}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-600">{module.enrolledStudents}</div>
                        <div className="text-xs text-gray-600">{language === 'fr' ? 'Étudiants' : language === 'ar' ? 'الطلاب' : 'Students'}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-purple-600">{module.totalHours}h</div>
                        <div className="text-xs text-gray-600">{language === 'fr' ? 'Heures' : language === 'ar' ? 'ساعات' : 'Hours'}</div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Professor Assignment */}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-medium text-gray-700">
                          {language === 'fr' ? 'Professeur responsable:' : language === 'ar' ? 'الأستاذ المسؤول:' : 'Responsible Professor:'}
                        </span>
                        {editingModule === module.id ? (
                          <select
                            value={module.responsibleProfessor}
                            onChange={(e) => handleSaveModule(module.id, 'responsibleProfessor', e.target.value)}
                            className="ml-2 px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brown-500"
                          >
                            {availableProfessors.map(professor => (
                              <option key={professor} value={professor}>{professor}</option>
                            ))}
                          </select>
                        ) : (
                          <span className="ml-2 text-gray-800">{module.responsibleProfessor}</span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        {editingModule === module.id ? (
                          <>
                            <Button size="sm" onClick={() => setEditingModule(null)} className="bg-green-600 hover:bg-green-700">
                              <Save className="w-4 h-4 mr-1" />
                              {language === 'fr' ? 'Sauvegarder' : language === 'ar' ? 'حفظ' : 'Save'}
                            </Button>
                            <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                              <X className="w-4 h-4 mr-1" />
                              {language === 'fr' ? 'Annuler' : language === 'ar' ? 'إلغاء' : 'Cancel'}
                            </Button>
                          </>
                        ) : (
                          <Button size="sm" variant="outline" onClick={() => handleEditModule(module.id)}>
                            <Edit className="w-4 h-4 mr-1" />
                            {language === 'fr' ? 'Modifier' : language === 'ar' ? 'تعديل' : 'Edit'}
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Description:' : language === 'ar' ? 'الوصف:' : 'Description:'}
                      </h4>
                      {editingModule === module.id ? (
                        <textarea
                          value={module.description}
                          onChange={(e) => handleSaveModule(module.id, 'description', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                          rows={3}
                        />
                      ) : (
                        <p className="text-gray-600">{module.description}</p>
                      )}
                    </div>

                    {/* Supports */}
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Supports de cours:' : language === 'ar' ? 'مصادر الدورة:' : 'Course Materials:'}
                      </h4>
                      <div className="space-y-2">
                        {module.supports.map((support, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <div className="flex items-center gap-2">
                              <FileText className="w-4 h-4 text-gray-500" />
                              <span className="text-sm font-medium">{support.name}</span>
                              <span className="text-xs text-gray-500">({support.type} • {support.size})</span>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDownloadSupport(support.name, support.type)}
                            >
                              <Download className="w-4 h-4 mr-1" />
                              {language === 'fr' ? 'Télécharger' : language === 'ar' ? 'تحميل' : 'Download'}
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {getFilteredModules().length === 0 && (
            <Card className="shadow-lg border-brown-200 overflow-hidden">
              <CardContent className="p-12 text-center">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  {language === 'fr' ? 'Aucun module trouvé pour les filtres sélectionnés' : 
                   language === 'ar' ? 'لم يتم العثور على وحدات للفلاتر المحددة' : 
                   'No modules found for the selected filters'}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
};

export default ChefDeFiliereModules;
