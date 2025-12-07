import { ProfesseurHeader } from "@/components/ProfesseurHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Calendar, Download, Clock, MapPin, Users } from 'lucide-react';

interface ScheduleItem {
  id: string;
  day: string;
  time: string;
  module: string;
  level: string;
  filiere: string;
  room: string;
  type: string;
}

const ProfesseurSchedule = () => {
  const { language, t } = useLanguage();
  const [viewMode, setViewMode] = useState<'weekly' | 'daily'>('weekly');

  // Sample schedule data
  const scheduleData: ScheduleItem[] = [
    {
      id: '1',
      day: language === 'fr' ? 'Lundi' : language === 'ar' ? 'الإثنين' : 'Monday',
      time: '08:00 - 10:00',
      module: language === 'fr' ? 'Programmation Web' : language === 'ar' ? 'برمجة الويب' : 'Web Programming',
      level: language === 'fr' ? '2ème année' : language === 'ar' ? 'السنة الثانية' : '2nd year',
      filiere: language === 'fr' ? 'DAWM' : language === 'ar' ? 'DAWM' : 'DAWM',
      room: 'B101',
      type: language === 'fr' ? 'Cours' : language === 'ar' ? 'درس' : 'Lecture'
    },
    {
      id: '2',
      day: language === 'fr' ? 'Lundi' : language === 'ar' ? 'الإثنين' : 'Monday',
      time: '10:30 - 12:30',
      module: language === 'fr' ? 'Bases de Données' : language === 'ar' ? 'قواعد البيانات' : 'Databases',
      level: language === 'fr' ? '1ère année' : language === 'ar' ? 'السنة الأولى' : '1st year',
      filiere: language === 'fr' ? 'DAWM' : language === 'ar' ? 'DAWM' : 'DAWM',
      room: 'A203',
      type: language === 'fr' ? 'TP' : language === 'ar' ? 'عمل تطبيقي' : 'Lab'
    },
    {
      id: '3',
      day: language === 'fr' ? 'Mardi' : language === 'ar' ? 'الثلاثاء' : 'Tuesday',
      time: '14:00 - 16:00',
      module: language === 'fr' ? 'Réseaux' : language === 'ar' ? 'الشبكات' : 'Networks',
      level: language === 'fr' ? '2ème année' : language === 'ar' ? 'السنة الثانية' : '2nd year',
      filiere: language === 'fr' ? 'DAWM' : language === 'ar' ? 'DAWM' : 'DAWM',
      room: 'C105',
      type: language === 'fr' ? 'Cours' : language === 'ar' ? 'درس' : 'Lecture'
    },
    {
      id: '4',
      day: language === 'fr' ? 'Mercredi' : language === 'ar' ? 'الأربعاء' : 'Wednesday',
      time: '08:00 - 10:00',
      module: language === 'fr' ? 'Intelligence Artificielle' : language === 'ar' ? 'الذكاء الاصطناعي' : 'Artificial Intelligence',
      level: language === 'fr' ? '3ème année' : language === 'ar' ? 'السنة الثالثة' : '3rd year',
      filiere: language === 'fr' ? 'DAWM' : language === 'ar' ? 'DAWM' : 'DAWM',
      room: 'D201',
      type: language === 'fr' ? 'Cours' : language === 'ar' ? 'درس' : 'Lecture'
    },
    {
      id: '5',
      day: language === 'fr' ? 'Jeudi' : language === 'ar' ? 'الخميس' : 'Thursday',
      time: '10:30 - 12:30',
      module: language === 'fr' ? 'Programmation Web' : language === 'ar' ? 'برمجة الويب' : 'Web Programming',
      level: language === 'fr' ? '2ème année' : language === 'ar' ? 'السنة الثانية' : '2nd year',
      filiere: language === 'fr' ? 'DAWM' : language === 'ar' ? 'DAWM' : 'DAWM',
      room: 'B101',
      type: language === 'fr' ? 'TP' : language === 'ar' ? 'عمل تطبيقي' : 'Lab'
    },
    {
      id: '6',
      day: language === 'fr' ? 'Vendredi' : language === 'ar' ? 'الجمعة' : 'Friday',
      time: '14:00 - 16:00',
      module: language === 'fr' ? 'Bases de Données' : language === 'ar' ? 'قواعد البيانات' : 'Databases',
      level: language === 'fr' ? '1ère année' : language === 'ar' ? 'السنة الأولى' : '1st year',
      filiere: language === 'fr' ? 'DAWM' : language === 'ar' ? 'DAWM' : 'DAWM',
      room: 'A203',
      type: language === 'fr' ? 'Cours' : language === 'ar' ? 'درس' : 'Lecture'
    }
  ];

  const daysOfWeek = [
    language === 'fr' ? 'Lundi' : language === 'ar' ? 'الإثنين' : 'Monday',
    language === 'fr' ? 'Mardi' : language === 'ar' ? 'الثلاثاء' : 'Tuesday',
    language === 'fr' ? 'Mercredi' : language === 'ar' ? 'الأربعاء' : 'Wednesday',
    language === 'fr' ? 'Jeudi' : language === 'ar' ? 'الخميس' : 'Thursday',
    language === 'fr' ? 'Vendredi' : language === 'ar' ? 'الجمعة' : 'Friday'
  ];

  const timeSlots = [
    '08:00 - 10:00',
    '10:30 - 12:30',
    '14:00 - 16:00',
    '16:30 - 18:30'
  ];

  const getScheduleForDay = (day: string) => {
    return scheduleData.filter(item => item.day === day);
  };

  const getScheduleForTime = (time: string) => {
    return scheduleData.filter(item => item.time === time);
  };

  const handleDownloadSchedule = () => {
    // Create a simple text representation of the schedule
    let scheduleText = language === 'fr' ? 
      'EMPLOI DU TEMPS - Dr. Mohammed Alami\n\n' :
      language === 'ar' ? 
      'الجدول الزمني - د. محمد العلامي\n\n' :
      'SCHEDULE - Dr. Mohammed Alami\n\n';

    if (viewMode === 'weekly') {
      daysOfWeek.forEach(day => {
        scheduleText += `${day}:\n`;
        const daySchedule = getScheduleForDay(day);
        if (daySchedule.length === 0) {
          scheduleText += language === 'fr' ? '  Aucun cours\n' : language === 'ar' ? '  لا توجد دروس\n' : '  No classes\n';
        } else {
          daySchedule.forEach(item => {
            scheduleText += `  ${item.time} - ${item.module} (${item.level}, ${item.filiere}) - ${item.room}\n`;
          });
        }
        scheduleText += '\n';
      });
    } else {
      timeSlots.forEach(time => {
        scheduleText += `${time}:\n`;
        const timeSchedule = getScheduleForTime(time);
        if (timeSchedule.length === 0) {
          scheduleText += language === 'fr' ? '  Aucun cours\n' : language === 'ar' ? '  لا توجد دروس\n' : '  No classes\n';
        } else {
          timeSchedule.forEach(item => {
            scheduleText += `  ${item.day} - ${item.module} (${item.level}, ${item.filiere}) - ${item.room}\n`;
          });
        }
        scheduleText += '\n';
      });
    }

    // Create and download the file
    const blob = new Blob([scheduleText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = language === 'fr' ? 'emploi_du_temps.txt' : language === 'ar' ? 'جدول_زمني.txt' : 'schedule.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <ProfesseurHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {t('schedule')}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* View Controls */}
          <Card className="shadow-lg border-brown-200 mb-8 overflow-hidden">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={viewMode === 'weekly' ? 'default' : 'outline'}
                    onClick={() => setViewMode('weekly')}
                    className="px-4 py-2 text-sm"
                  >
                    <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
                    {language === 'fr' ? 'Vue hebdomadaire' : language === 'ar' ? 'عرض أسبوعي' : 'Weekly View'}
                  </Button>
                  <Button
                    variant={viewMode === 'daily' ? 'default' : 'outline'}
                    onClick={() => setViewMode('daily')}
                    className="px-4 py-2 text-sm"
                  >
                    <Clock className="w-4 h-4 mr-2 flex-shrink-0" />
                    {language === 'fr' ? 'Vue journalière' : language === 'ar' ? 'عرض يومي' : 'Daily View'}
                  </Button>
                </div>
                
                <Button
                  onClick={handleDownloadSchedule}
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 text-sm"
                >
                  <Download className="w-4 h-4 mr-2 flex-shrink-0" />
                  {language === 'fr' ? 'Télécharger emploi du temps' : language === 'ar' ? 'تحميل الجدول الزمني' : 'Download Schedule'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Schedule Display */}
          <Card className="shadow-lg border-brown-200">
            <CardHeader className="bg-brown-50 border-b border-brown-200">
              <CardTitle className="text-2xl font-bold text-brown-800">
                {viewMode === 'weekly' ? 
                  (language === 'fr' ? 'Emploi du temps hebdomadaire' : language === 'ar' ? 'الجدول الزمني الأسبوعي' : 'Weekly Schedule') :
                  (language === 'fr' ? 'Emploi du temps journalier' : language === 'ar' ? 'الجدول الزمني اليومي' : 'Daily Schedule')
                }
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              {viewMode === 'weekly' ? (
                <div className="space-y-6">
                  {daysOfWeek.map(day => {
                    const daySchedule = getScheduleForDay(day);
                    return (
                      <div key={day} className="border-l-4 border-brown-400 pl-4">
                        <h3 className="text-xl font-semibold text-brown-800 mb-3">{day}</h3>
                        {daySchedule.length === 0 ? (
                          <p className="text-gray-500 italic">
                            {language === 'fr' ? 'Aucun cours aujourd\'hui' : language === 'ar' ? 'لا توجد دروس اليوم' : 'No classes today'}
                          </p>
                        ) : (
                          <div className="space-y-3">
                            {daySchedule.map(item => (
                              <div key={item.id} className="bg-gray-50 p-4 rounded-lg">
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                      <Clock className="w-4 h-4 text-gray-600" />
                                      <span className="font-medium text-gray-700">{item.time}</span>
                                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                                        {item.type}
                                      </span>
                                    </div>
                                    <h4 className="font-semibold text-lg text-gray-800 mb-1">{item.module}</h4>
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-600">
                                      <span className="flex items-center gap-1">
                                        <Users className="w-3 h-3" />
                                        {item.level} - {item.filiere}
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <MapPin className="w-3 h-3" />
                                        {item.room}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-6">
                  {timeSlots.map(time => {
                    const timeSchedule = getScheduleForTime(time);
                    return (
                      <div key={time} className="border-l-4 border-brown-400 pl-4">
                        <h3 className="text-xl font-semibold text-brown-800 mb-3">{time}</h3>
                        {timeSchedule.length === 0 ? (
                          <p className="text-gray-500 italic">
                            {language === 'fr' ? 'Aucun cours à ce créneau' : language === 'ar' ? 'لا توجد دروس في هذا الوقت' : 'No classes at this time'}
                          </p>
                        ) : (
                          <div className="space-y-3">
                            {timeSchedule.map(item => (
                              <div key={item.id} className="bg-gray-50 p-4 rounded-lg">
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                      <Calendar className="w-4 h-4 text-gray-600" />
                                      <span className="font-medium text-gray-700">{item.day}</span>
                                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                                        {item.type}
                                      </span>
                                    </div>
                                    <h4 className="font-semibold text-lg text-gray-800 mb-1">{item.module}</h4>
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-600">
                                      <span className="flex items-center gap-1">
                                        <Users className="w-3 h-3" />
                                        {item.level} - {item.filiere}
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <MapPin className="w-3 h-3" />
                                        {item.room}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default ProfesseurSchedule;
