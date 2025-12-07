import { StudentHeader } from "@/components/StudentHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Calendar, Clock, AlertCircle, Upload, FileText, CheckCircle, XCircle, TrendingUp } from "lucide-react";

interface Absence {
  id: string;
  date: string;
  time: string;
  module: string;
  professor: string;
  type: 'Cours' | 'TD' | 'TP';
  reason?: string;
  status: 'absent' | 'justified' | 'pending';
  justificationDocument?: string;
  justificationDate?: string;
}

interface AbsenceStats {
  totalAbsences: number;
  justifiedAbsences: number;
  unjustifiedAbsences: number;
  pendingJustifications: number;
  absenceRate: number;
  monthlyAbsences: Record<string, number>;
}

const StudentAbsences = () => {
  const { language, t } = useLanguage();
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showJustificationForm, setShowJustificationForm] = useState(false);
  const [selectedAbsenceId, setSelectedAbsenceId] = useState<string | null>(null);
  const [justificationFile, setJustificationFile] = useState<File | null>(null);
  const [justificationReason, setJustificationReason] = useState('');

  // Sample absences data for DAWM student
  const absencesData: Absence[] = [
    {
      id: '1',
      date: '15/10/2024',
      time: '08:00 - 10:00',
      module: language === 'fr' ? 'Développement Web Frontend' : language === 'ar' ? 'تطوير الواجهة الأمامية' : 'Frontend Web Development',
      professor: 'Dr. Mohammed Alami',
      type: 'Cours',
      status: 'justified',
      reason: language === 'fr' ? 'Raison médicale' : language === 'ar' ? 'سبب طبي' : 'Medical reason',
      justificationDocument: 'medical_certificat_001.pdf',
      justificationDate: '16/10/2024'
    },
    {
      id: '2',
      date: '22/10/2024',
      time: '10:30 - 12:30',
      module: language === 'fr' ? 'Frameworks JavaScript' : language === 'ar' ? 'أطر عمل جافا سكريبت' : 'JavaScript Frameworks',
      professor: 'Mme. Fatima Zahra',
      type: 'TP',
      status: 'absent',
      reason: language === 'fr' ? 'Retard important' : language === 'ar' ? 'تأخير كبير' : 'Major delay'
    },
    {
      id: '3',
      date: '05/11/2024',
      time: '14:00 - 16:00',
      module: language === 'fr' ? 'Bases de Données' : language === 'ar' ? 'قواعد البيانات' : 'Databases',
      professor: 'Dr. Youssef Amrani',
      type: 'Cours',
      status: 'pending',
      reason: language === 'fr' ? 'Raison familiale' : language === 'ar' ? 'سبب عائلي' : 'Family reason'
    },
    {
      id: '4',
      date: '12/11/2024',
      time: '08:00 - 10:00',
      module: language === 'fr' ? 'Développement Mobile' : language === 'ar' ? 'تطوير الموبايل' : 'Mobile Development',
      professor: 'Mr. Kamal Saidi',
      type: 'TP',
      status: 'justified',
      reason: language === 'fr' ? 'Convocation administrative' : language === 'ar' ? 'استدعاء إداري' : 'Administrative summons',
      justificationDocument: 'convocation_002.pdf',
      justificationDate: '13/11/2024'
    },
    {
      id: '5',
      date: '19/11/2024',
      time: '10:30 - 12:30',
      module: language === 'fr' ? 'UI/UX Design' : language === 'ar' ? 'تصميم واجهة المستخدم' : 'UI/UX Design',
      professor: 'Mme. Sara Bennani',
      type: 'TD',
      status: 'absent'
    },
    {
      id: '6',
      date: '26/11/2024',
      time: '14:00 - 16:00',
      module: language === 'fr' ? 'API et Services Web' : language === 'ar' ? 'واجهات برمجة التطبيقات والخدمات' : 'API and Web Services',
      professor: 'Dr. Hassan El Fari',
      type: 'Cours',
      status: 'justified',
      reason: language === 'fr' ? 'Raison médicale' : language === 'ar' ? 'سبب طبي' : 'Medical reason',
      justificationDocument: 'medical_certificat_003.pdf',
      justificationDate: '27/11/2024'
    }
  ];

  // Calculate statistics
  const calculateStats = (): AbsenceStats => {
    const totalAbsences = absencesData.length;
    const justifiedAbsences = absencesData.filter(abs => abs.status === 'justified').length;
    const unjustifiedAbsences = absencesData.filter(abs => abs.status === 'absent').length;
    const pendingJustifications = absencesData.filter(abs => abs.status === 'pending').length;
    
    // Calculate monthly absences
    const monthlyAbsences: Record<string, number> = {
      'Octobre 2024': absencesData.filter(abs => abs.date.includes('10/2024')).length,
      'Novembre 2024': absencesData.filter(abs => abs.date.includes('11/2024')).length,
      'Décembre 2024': 0,
      'Janvier 2025': 0
    };
    
    // Assuming 60 total sessions per semester
    const absenceRate = (totalAbsences / 60) * 100;

    return {
      totalAbsences,
      justifiedAbsences,
      unjustifiedAbsences,
      pendingJustifications,
      absenceRate: Math.round(absenceRate * 10) / 10,
      monthlyAbsences
    };
  };

  const stats = calculateStats();

  // Filter absences
  const filteredAbsences = absencesData.filter(absence => {
    const monthMatch = selectedMonth === 'all' || absence.date.includes(selectedMonth);
    const statusMatch = selectedStatus === 'all' || absence.status === selectedStatus;
    return monthMatch && statusMatch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'justified': return 'text-green-600 bg-green-100';
      case 'absent': return 'text-red-600 bg-red-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'justified': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'absent': return <XCircle className="w-4 h-4 text-red-600" />;
      case 'pending': return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      default: return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const handleJustificationSubmit = () => {
    // In a real app, this would upload the justification
    alert(language === 'fr' ? 'Justification soumise avec succès!' :
          language === 'ar' ? 'تم تقديم المبرر بنجاح!' :
          'Justification submitted successfully!');
    setShowJustificationForm(false);
    setJustificationFile(null);
    setJustificationReason('');
    setSelectedAbsenceId(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setJustificationFile(file);
    }
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <StudentHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {t('absences')}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-8 h-8 text-brown-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Total Absences' : language === 'ar' ? 'إجمالي الغيابات' : 'Total Absences'}</p>
                    <p className="text-2xl font-bold text-brown-800">{stats.totalAbsences}</p>
                    <p className="text-sm text-gray-600">{stats.absenceRate}% {language === 'fr' ? 'du taux' : language === 'ar' ? 'من المعدل' : 'rate'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Justifiées' : language === 'ar' ? 'المبررة' : 'Justified'}</p>
                    <p className="text-2xl font-bold text-green-600">{stats.justifiedAbsences}</p>
                    <p className="text-sm text-gray-600">{Math.round((stats.justifiedAbsences / stats.totalAbsences) * 100)}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <XCircle className="w-8 h-8 text-red-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Non Justifiées' : language === 'ar' ? 'غير المبررة' : 'Unjustified'}</p>
                    <p className="text-2xl font-bold text-red-600">{stats.unjustifiedAbsences}</p>
                    <p className="text-sm text-gray-600">{Math.round((stats.unjustifiedAbsences / stats.totalAbsences) * 100)}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-brown-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Clock className="w-8 h-8 text-yellow-600" />
                  <div>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'En Attente' : language === 'ar' ? 'في الانتظار' : 'Pending'}</p>
                    <p className="text-2xl font-bold text-yellow-600">{stats.pendingJustifications}</p>
                    <p className="text-sm text-gray-600">{language === 'fr' ? 'Justifications' : language === 'ar' ? 'المبررات' : 'Justifications'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-8 justify-between items-center">
            <div className="flex gap-4 items-center">
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {language === 'fr' ? 'Tous les mois' : language === 'ar' ? 'جميع الأشهر' : 'All Months'}
                  </SelectItem>
                  <SelectItem value="10/2024">Octobre 2024</SelectItem>
                  <SelectItem value="11/2024">Novembre 2024</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {language === 'fr' ? 'Tous' : language === 'ar' ? 'الكل' : 'All'}
                  </SelectItem>
                  <SelectItem value="justified">
                    {language === 'fr' ? 'Justifiées' : language === 'ar' ? 'المبررة' : 'Justified'}
                  </SelectItem>
                  <SelectItem value="absent">
                    {language === 'fr' ? 'Non Justifiées' : language === 'ar' ? 'غير المبررة' : 'Unjustified'}
                  </SelectItem>
                  <SelectItem value="pending">
                    {language === 'fr' ? 'En Attente' : language === 'ar' ? 'في الانتظار' : 'Pending'}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={() => setShowJustificationForm(true)} className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              {language === 'fr' ? 'Nouvelle Justification' : language === 'ar' ? 'مبرر جديد' : 'New Justification'}
            </Button>
          </div>

          {/* Absences Table */}
          <Card className="shadow-lg border-brown-200">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-xl font-bold text-brown-800">
                {language === 'fr' ? 'Historique des Absences' : language === 'ar' ? 'سجل الغيابات' : 'Absence History'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-semibold text-brown-800">
                        {language === 'fr' ? 'Date' : language === 'ar' ? 'التاريخ' : 'Date'}
                      </th>
                      <th className="text-left p-3 font-semibold text-brown-800">
                        {language === 'fr' ? 'Horaire' : language === 'ar' ? 'الوقت' : 'Time'}
                      </th>
                      <th className="text-left p-3 font-semibold text-brown-800">
                        {language === 'fr' ? 'Module' : language === 'ar' ? 'الوحدة' : 'Module'}
                      </th>
                      <th className="text-left p-3 font-semibold text-brown-800">
                        {language === 'fr' ? 'Professeur' : language === 'ar' ? 'الأستاذ' : 'Professor'}
                      </th>
                      <th className="text-left p-3 font-semibold text-brown-800">
                        {language === 'fr' ? 'Type' : language === 'ar' ? 'النوع' : 'Type'}
                      </th>
                      <th className="text-left p-3 font-semibold text-brown-800">
                        {language === 'fr' ? 'Statut' : language === 'ar' ? 'الحالة' : 'Status'}
                      </th>
                      <th className="text-left p-3 font-semibold text-brown-800">
                        {language === 'fr' ? 'Actions' : language === 'ar' ? 'الإجراءات' : 'Actions'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAbsences.map((absence) => (
                      <tr key={absence.id} className="border-b hover:bg-gray-50">
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-600" />
                            <span>{absence.date}</span>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-gray-600" />
                            <span>{absence.time}</span>
                          </div>
                        </td>
                        <td className="p-3">
                          <span className="font-medium">{absence.module}</span>
                        </td>
                        <td className="p-3">
                          <span className="text-sm text-gray-600">{absence.professor}</span>
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-1 bg-gray-100 rounded text-sm">
                            {absence.type}
                          </span>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(absence.status)}
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(absence.status)}`}>
                              {absence.status === 'justified' ? 
                                (language === 'fr' ? 'Justifiée' : language === 'ar' ? 'مبررة' : 'Justified') :
                                absence.status === 'absent' ? 
                                (language === 'fr' ? 'Non Justifiée' : language === 'ar' ? 'غير مبررة' : 'Unjustified') :
                                (language === 'fr' ? 'En Attente' : language === 'ar' ? 'في الانتظار' : 'Pending')
                              }
                            </span>
                          </div>
                        </td>
                        <td className="p-3">
                          {absence.status === 'absent' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedAbsenceId(absence.id);
                                setShowJustificationForm(true);
                              }}
                            >
                              {language === 'fr' ? 'Justifier' : language === 'ar' ? 'تبرير' : 'Justify'}
                            </Button>
                          )}
                          {absence.justificationDocument && (
                            <Button size="sm" variant="outline" className="flex items-center gap-1">
                              <FileText className="w-4 h-4" />
                              {language === 'fr' ? 'Voir' : language === 'ar' ? 'عرض' : 'View'}
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Monthly Statistics */}
          <Card className="mt-8 shadow-lg border-brown-200">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-xl font-bold text-brown-800">
                {language === 'fr' ? 'Statistiques Mensuelles' : language === 'ar' ? 'إحصائيات شهرية' : 'Monthly Statistics'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {Object.entries(stats.monthlyAbsences).map(([month, count]) => (
                  <div key={month} className="flex items-center justify-between">
                    <span className="font-medium">{month}</span>
                    <div className="flex items-center gap-4">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-brown-600 h-2 rounded-full"
                          style={{ width: `${Math.min((count / 10) * 100, 100)}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-bold w-8">{count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Justification Form Modal */}
          {showJustificationForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <Card className="w-full max-w-md mx-4">
                <CardHeader>
                  <CardTitle>
                    {language === 'fr' ? 'Justification d\'Absence' : language === 'ar' ? 'تبرير الغياب' : 'Absence Justification'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {language === 'fr' ? 'Raison de l\'absence' : language === 'ar' ? 'سبب الغياب' : 'Reason for absence'}
                    </label>
                    <Input
                      value={justificationReason}
                      onChange={(e) => setJustificationReason(e.target.value)}
                      placeholder={language === 'fr' ? 'Entrez la raison...' : language === 'ar' ? 'أدخل السبب...' : 'Enter reason...'}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {language === 'fr' ? 'Document de justification' : language === 'ar' ? 'وثيقة التبرير' : 'Justification Document'}
                    </label>
                    <Input
                      type="file"
                      onChange={handleFileUpload}
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    {justificationFile && (
                      <p className="text-sm text-gray-600 mt-1">
                        {language === 'fr' ? 'Fichier sélectionné' : language === 'ar' ? 'الملف المحدد' : 'Selected file'}: {justificationFile.name}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex gap-2 pt-4">
                    <Button onClick={handleJustificationSubmit} className="flex-1">
                      {language === 'fr' ? 'Soumettre' : language === 'ar' ? 'تقديم' : 'Submit'}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setShowJustificationForm(false);
                        setJustificationFile(null);
                        setJustificationReason('');
                        setSelectedAbsenceId(null);
                      }}
                      className="flex-1"
                    >
                      {language === 'fr' ? 'Annuler' : language === 'ar' ? 'إلغاء' : 'Cancel'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default StudentAbsences;