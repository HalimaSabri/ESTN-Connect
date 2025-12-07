import { StudentHeader } from "@/components/StudentHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, MapPin, Download, Filter } from "lucide-react";

interface ScheduleItem {
  id: string;
  day: string;
  time: string;
  module: string;
  professor: string;
  room: string;
  type: 'Cours' | 'TD' | 'TP';
  color: string;
}

const StudentSchedule = () => {
  const { language, t } = useLanguage();
  const [selectedWeek, setSelectedWeek] = useState('current');
  const [filterType, setFilterType] = useState('all');

  // Sample schedule data for a student in DAWM (Développement d'Applications Web & Mobile)
  const scheduleData: ScheduleItem[] = [
    {
      id: '1',
      day: language === 'fr' ? 'Lundi' : language === 'ar' ? 'الإثنين' : 'Monday',
      time: '08:00 - 10:00',
      module: language === 'fr' ? 'Développement Web Frontend' : language === 'ar' ? 'تطوير الواجهة الأمامية' : 'Frontend Web Development',
      professor: 'Dr. Mohammed Alami',
      room: 'Salle A101',
      type: 'Cours',
      color: 'bg-blue-100 border-blue-300'
    },
    {
      id: '2',
      day: language === 'fr' ? 'Lundi' : language === 'ar' ? 'الإثنين' : 'Monday',
      time: '10:30 - 12:30',
      module: language === 'fr' ? 'Frameworks JavaScript' : language === 'ar' ? 'أطر عمل جافا سكريبت' : 'JavaScript Frameworks',
      professor: 'Mme. Fatima Zahra',
      room: 'Lab B203',
      type: 'TP',
      color: 'bg-green-100 border-green-300'
    },
    {
      id: '3',
      day: language === 'fr' ? 'Mardi' : language === 'ar' ? 'الثلاثاء' : 'Tuesday',
      time: '08:00 - 10:00',
      module: language === 'fr' ? 'Bases de Données' : language === 'ar' ? 'قواعد البيانات' : 'Databases',
      professor: 'Dr. Youssef Amrani',
      room: 'Salle C105',
      type: 'Cours',
      color: 'bg-purple-100 border-purple-300'
    },
    {
      id: '4',
      day: language === 'fr' ? 'Mardi' : language === 'ar' ? 'الثلاثاء' : 'Tuesday',
      time: '14:00 - 16:00',
      module: language === 'fr' ? 'Développement Mobile' : language === 'ar' ? 'تطوير الموبايل' : 'Mobile Development',
      professor: 'Mr. Kamal Saidi',
      room: 'Lab D201',
      type: 'TP',
      color: 'bg-orange-100 border-orange-300'
    },
    {
      id: '5',
      day: language === 'fr' ? 'Mercredi' : language === 'ar' ? 'الأربعاء' : 'Wednesday',
      time: '10:30 - 12:30',
      module: language === 'fr' ? 'UI/UX Design' : language === 'ar' ? 'تصميم واجهة المستخدم' : 'UI/UX Design',
      professor: 'Mme. Sara Bennani',
      room: 'Salle E102',
      type: 'TD',
      color: 'bg-pink-100 border-pink-300'
    },
    {
      id: '6',
      day: language === 'fr' ? 'Jeudi' : language === 'ar' ? 'الخميس' : 'Thursday',
      time: '08:00 - 10:00',
      module: language === 'fr' ? 'API et Services Web' : language === 'ar' ? 'واجهات برمجة التطبيقات والخدمات' : 'API and Web Services',
      professor: 'Dr. Hassan El Fari',
      room: 'Lab B204',
      type: 'TP',
      color: 'bg-teal-100 border-teal-300'
    },
    {
      id: '7',
      day: language === 'fr' ? 'Jeudi' : language === 'ar' ? 'الخميس' : 'Thursday',
      time: '14:00 - 16:00',
      module: language === 'fr' ? 'Sécurité Web' : language === 'ar' ? 'أمن الويب' : 'Web Security',
      professor: 'Dr. Omar Kabbaj',
      room: 'Salle A103',
      type: 'Cours',
      color: 'bg-red-100 border-red-300'
    },
    {
      id: '8',
      day: language === 'fr' ? 'Vendredi' : language === 'ar' ? 'الجمعة' : 'Friday',
      time: '10:30 - 12:30',
      module: language === 'fr' ? 'Projet Intégré' : language === 'ar' ? 'مشروع متكامل' : 'Integrated Project',
      professor: 'Mme. Nawal Alaoui',
      room: 'Lab D202',
      type: 'TP',
      color: 'bg-indigo-100 border-indigo-300'
    }
  ];

  const filteredSchedule = filterType === 'all' 
    ? scheduleData 
    : scheduleData.filter(item => item.type === filterType);

  const groupedSchedule = filteredSchedule.reduce((acc, item) => {
    if (!acc[item.day]) {
      acc[item.day] = [];
    }
    acc[item.day].push(item);
    return acc;
  }, {} as Record<string, ScheduleItem[]>);

  const handleDownloadPDF = () => {
    // In a real app, this would generate and download a PDF
    alert(language === 'fr' ? 'Téléchargement du PDF en cours...' :
          language === 'ar' ? 'جاري تحميل ملف PDF...' :
          'Downloading PDF...');
  };

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'Cours': return 'bg-blue-500 text-white';
      case 'TD': return 'bg-green-500 text-white';
      case 'TP': return 'bg-orange-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <StudentHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {t('schedule')}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Filters and Export */}
          <div className="flex flex-wrap gap-4 mb-8 justify-between items-center">
            <div className="flex gap-4 items-center">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4" />
                <Select value={selectedWeek} onValueChange={setSelectedWeek}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current">
                      {language === 'fr' ? 'Semaine actuelle' : language === 'ar' ? 'الأسبوع الحالي' : 'Current Week'}
                    </SelectItem>
                    <SelectItem value="next">
                      {language === 'fr' ? 'Semaine prochaine' : language === 'ar' ? 'الأسبوع القادم' : 'Next Week'}
                    </SelectItem>
                    <SelectItem value="previous">
                      {language === 'fr' ? 'Semaine précédente' : language === 'ar' ? 'الأسبوع الماضي' : 'Previous Week'}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {language === 'fr' ? 'Tout' : language === 'ar' ? 'الكل' : 'All'}
                  </SelectItem>
                  <SelectItem value="Cours">
                    {language === 'fr' ? 'Cours' : language === 'ar' ? 'محاضرة' : 'Lecture'}
                  </SelectItem>
                  <SelectItem value="TD">
                    TD
                  </SelectItem>
                  <SelectItem value="TP">
                    TP
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={handleDownloadPDF} className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              {language === 'fr' ? 'Télécharger PDF' : language === 'ar' ? 'تحميل PDF' : 'Download PDF'}
            </Button>
          </div>

          {/* Schedule Grid */}
          <div className="grid gap-6">
            {Object.entries(groupedSchedule).map(([day, items]) => (
              <Card key={day} className="shadow-lg border-brown-200">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-xl font-bold text-brown-800 flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    {day}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div key={item.id} className={`border rounded-lg p-4 ${item.color}`}>
                        <div className="flex flex-wrap gap-4 items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Clock className="w-4 h-4" />
                              <span className="font-semibold">{item.time}</span>
                              <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(item.type)}`}>
                                {item.type}
                              </span>
                            </div>
                            <h3 className="font-bold text-lg mb-1">{item.module}</h3>
                            <p className="text-sm text-gray-700 mb-1">
                              {language === 'fr' ? 'Professeur' : language === 'ar' ? 'الأستاذ' : 'Professor'}: {item.professor}
                            </p>
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                              <MapPin className="w-4 h-4" />
                              {item.room}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Legend */}
          <Card className="mt-8 shadow-lg border-brown-200">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-lg font-bold text-brown-800">
                {language === 'fr' ? 'Légende' : language === 'ar' ? 'مفتاح' : 'Legend'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  <span className="text-sm">{language === 'fr' ? 'Cours Magistral' : language === 'ar' ? 'محاضرة' : 'Lecture'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span className="text-sm">TD</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-orange-500 rounded"></div>
                  <span className="text-sm">TP</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default StudentSchedule;