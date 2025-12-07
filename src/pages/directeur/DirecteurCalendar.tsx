import { DirecteurHeader } from "@/components/DirecteurHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Search, Filter, Calendar as CalendarIcon, Clock, MapPin, Users, BookOpen, AlertCircle, Award, ChevronLeft, ChevronRight, Eye, Download, RefreshCw } from 'lucide-react';

interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  type: 'exam' | 'meeting' | 'holiday' | 'info-session' | 'deadline' | 'event';
  date: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  organizer: string;
  organizerRole: 'professor' | 'chef-de-filiere' | 'administration' | 'directeur';
  targetAudience: 'students' | 'professors' | 'all' | 'administration';
  department?: string;
  module?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  attendees?: number;
  maxAttendees?: number;
  attachments: string[];
}

const DirecteurCalendar = () => {
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterMonth, setFilterMonth] = useState(new Date().getMonth());
  const [filterYear, setFilterYear] = useState(new Date().getFullYear());
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [viewMode, setViewMode] = useState<'month' | 'list'>('month');

  // Sample data for calendar events
  const events: CalendarEvent[] = [
    {
      id: '1',
      title: language === 'fr' ? 'Examen final - Programmation Web' : language === 'ar' ? 'امتحان نهائي - برمجة الويب' : 'Final Exam - Web Programming',
      description: language === 'fr' ? 'Examen final du module PW101 pour les étudiants de 1ère année Génie Informatique' :
               language === 'ar' ? 'امتحان نهائي للوحدة PW101 لطلاب السنة الأولى هندسة المعلوماتية' :
               'Final exam for module PW101 for 1st year Computer Engineering students',
      type: 'exam',
      date: '2024-02-15',
      startTime: '14:00',
      endTime: '16:00',
      location: 'Salle A-101',
      organizer: 'Dr. Ahmed Benali',
      organizerRole: 'professor',
      targetAudience: 'students',
      department: language === 'fr' ? 'Génie Informatique' : language === 'ar' ? 'هندسة المعلوماتية' : 'Computer Engineering',
      module: 'PW101',
      priority: 'high',
      status: 'upcoming',
      attendees: 45,
      maxAttendees: 45,
      attachments: ['sujet_examen.pdf', 'instructions.pdf']
    },
    {
      id: '2',
      title: language === 'fr' ? 'Réunion du conseil de département' : language === 'ar' ? 'اجتماع مجلس القسم' : 'Department Council Meeting',
      description: language === 'fr' ? 'Réunion mensuelle pour discuter des progrès académiques et des problèmes' :
               language === 'ar' ? 'اجتماع شهري لمناقشة التقدم الأكاديمي والمشاكل' :
               'Monthly meeting to discuss academic progress and issues',
      type: 'meeting',
      date: '2024-02-10',
      startTime: '10:00',
      endTime: '12:00',
      location: 'Salle de conférence',
      organizer: 'Dr. Fatima Zahra',
      organizerRole: 'chef-de-filiere',
      targetAudience: 'professors',
      department: language === 'fr' ? 'Génie Électrique' : language === 'ar' ? 'هندسة كهربائية' : 'Electrical Engineering',
      priority: 'medium',
      status: 'upcoming',
      attendees: 12,
      maxAttendees: 15,
      attachments: ['ordre_du_jour.pdf']
    },
    {
      id: '3',
      title: language === 'fr' ? 'Journée portes ouvertes ESTN' : language === 'ar' ? 'يوم الأبواب المفتوحة ESTN' : 'ESTN Open House Day',
      description: language === 'fr' ? 'Journée d\'information pour les futurs étudiants et leurs parents' :
               language === 'ar' ? 'يوم معلوماتي للطلاب المستقبليين وأوليائهم' :
               'Information day for prospective students and their parents',
      type: 'info-session',
      date: '2024-03-10',
      startTime: '09:00',
      endTime: '17:00',
      location: 'Campus ESTN',
      organizer: 'Administration ESTN',
      organizerRole: 'administration',
      targetAudience: 'all',
      priority: 'medium',
      status: 'upcoming',
      attendees: 250,
      maxAttendees: 300,
      attachments: ['programme.pdf', 'plan_acces.pdf']
    },
    {
      id: '4',
      title: language === 'fr' ? 'Vacances de printemps' : language === 'ar' ? 'عطلة الربيع' : 'Spring Break',
      description: language === 'fr' ? 'Période de vacances pour tous les étudiants et professeurs' :
               language === 'ar' ? 'فترة عطلة لجميع الطلاب والأساتذة' :
               'Holiday period for all students and professors',
      type: 'holiday',
      date: '2024-04-15',
      endTime: '2024-04-22',
      organizer: 'Administration ESTN',
      organizerRole: 'administration',
      targetAudience: 'all',
      priority: 'low',
      status: 'upcoming',
      attachments: []
    },
    {
      id: '5',
      title: language === 'fr' ? 'Date limite de soumission des projets' : language === 'ar' ? 'الموعد النهائي لتقديم المشاريع' : 'Project Submission Deadline',
      description: language === 'fr' ? 'Date limite pour soumettre les projets finaux pour tous les modules' :
               language === 'ar' ? 'الموعد النهائي لتقديم المشاريع النهائية لجميع الوحدات' :
               'Deadline to submit final projects for all modules',
      type: 'deadline',
      date: '2024-05-20',
      startTime: '23:59',
      organizer: 'Administration ESTN',
      organizerRole: 'administration',
      targetAudience: 'students',
      priority: 'high',
      status: 'upcoming',
      attachments: []
    },
    {
      id: '6',
      title: language === 'fr' ? 'Cérémonie de remise des diplômes' : language === 'ar' ? 'ح ceremony تسليم الشهادات' : 'Graduation Ceremony',
      description: language === 'fr' ? 'Cérémonie officielle de remise des diplômes pour la promotion 2024' :
               language === 'ar' ? 'ح ceremony رسمية لتسليم الشهادات لدفعة 2024' :
               'Official graduation ceremony for class of 2024',
      type: 'event',
      date: '2024-06-30',
      startTime: '15:00',
      endTime: '18:00',
      location: 'Amphithéâtre principal',
      organizer: 'Directeur ESTN',
      organizerRole: 'directeur',
      targetAudience: 'all',
      priority: 'high',
      status: 'upcoming',
      attendees: 500,
      maxAttendees: 600,
      attachments: ['programme_ceremonie.pdf', 'instructions_invites.pdf']
    }
  ];

  const types = [
    { id: 'all', name: language === 'fr' ? 'Tous les types' : language === 'ar' ? 'جميع الأنواع' : 'All Types' },
    { id: 'exam', name: language === 'fr' ? 'Examens' : language === 'ar' ? 'امتحانات' : 'Exams' },
    { id: 'meeting', name: language === 'fr' ? 'Réunions' : language === 'ar' ? 'اجتماعات' : 'Meetings' },
    { id: 'holiday', name: language === 'fr' ? 'Congés' : language === 'ar' ? 'عطل' : 'Holidays' },
    { id: 'info-session', name: language === 'fr' ? 'Sessions d\'info' : language === 'ar' ? 'جلسات معلوماتية' : 'Info Sessions' },
    { id: 'deadline', name: language === 'fr' ? 'Échéances' : language === 'ar' ? 'مواعيد نهائية' : 'Deadlines' },
    { id: 'event', name: language === 'fr' ? 'Événements' : language === 'ar' ? 'أحداث' : 'Events' }
  ];

  const months = [
    language === 'fr' ? 'Janvier' : language === 'ar' ? 'يناير' : 'January',
    language === 'fr' ? 'Février' : language === 'ar' ? 'فبراير' : 'February',
    language === 'fr' ? 'Mars' : language === 'ar' ? 'مارس' : 'March',
    language === 'fr' ? 'Avril' : language === 'ar' ? 'أبريل' : 'April',
    language === 'fr' ? 'Mai' : language === 'ar' ? 'مايو' : 'May',
    language === 'fr' ? 'Juin' : language === 'ar' ? 'يونيو' : 'June',
    language === 'fr' ? 'Juillet' : language === 'ar' ? 'يوليو' : 'July',
    language === 'fr' ? 'Août' : language === 'ar' ? 'أغسطس' : 'August',
    language === 'fr' ? 'Septembre' : language === 'ar' ? 'سبتمبر' : 'September',
    language === 'fr' ? 'Octobre' : language === 'ar' ? 'أكتوبر' : 'October',
    language === 'fr' ? 'Novembre' : language === 'ar' ? 'نوفمبر' : 'November',
    language === 'fr' ? 'Décembre' : language === 'ar' ? 'ديسمبر' : 'December'
  ];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.organizer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || event.type === filterType;
    const eventDate = new Date(event.date);
    const matchesMonth = eventDate.getMonth() === filterMonth && eventDate.getFullYear() === filterYear;
    return matchesSearch && matchesType && matchesMonth;
  });

  const getEventColor = (type: string) => {
    switch (type) {
      case 'exam': return 'text-red-600 bg-red-100 border-red-200';
      case 'meeting': return 'text-blue-600 bg-blue-100 border-blue-200';
      case 'holiday': return 'text-green-600 bg-green-100 border-green-200';
      case 'info-session': return 'text-purple-600 bg-purple-100 border-purple-200';
      case 'deadline': return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'event': return 'text-indigo-600 bg-indigo-100 border-indigo-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'exam': return <BookOpen className="w-4 h-4" />;
      case 'meeting': return <Users className="w-4 h-4" />;
      case 'holiday': return <CalendarIcon className="w-4 h-4" />;
      case 'info-session': return <AlertCircle className="w-4 h-4" />;
      case 'deadline': return <Clock className="w-4 h-4" />;
      case 'event': return <Award className="w-4 h-4" />;
      default: return <CalendarIcon className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'text-blue-600 bg-blue-100';
      case 'ongoing': return 'text-green-600 bg-green-100';
      case 'completed': return 'text-gray-600 bg-gray-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'upcoming': return language === 'fr' ? 'À venir' : language === 'ar' ? 'قادم' : 'Upcoming';
      case 'ongoing': return language === 'fr' ? 'En cours' : language === 'ar' ? 'جاري' : 'Ongoing';
      case 'completed': return language === 'fr' ? 'Terminé' : language === 'ar' ? 'منتهي' : 'Completed';
      case 'cancelled': return language === 'fr' ? 'Annulé' : language === 'ar' ? 'ملغي' : 'Cancelled';
      default: return status;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'text-gray-600 bg-gray-100';
      case 'medium': return 'text-blue-600 bg-blue-100';
      case 'high': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'low': return language === 'fr' ? 'Faible' : language === 'ar' ? 'منخفضة' : 'Low';
      case 'medium': return language === 'fr' ? 'Moyenne' : language === 'ar' ? 'متوسطة' : 'Medium';
      case 'high': return language === 'fr' ? 'Élevée' : language === 'ar' ? 'عالية' : 'High';
      default: return priority;
    }
  };

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      if (filterMonth === 0) {
        setFilterMonth(11);
        setFilterYear(filterYear - 1);
      } else {
        setFilterMonth(filterMonth - 1);
      }
    } else {
      if (filterMonth === 11) {
        setFilterMonth(0);
        setFilterYear(filterYear + 1);
      } else {
        setFilterMonth(filterMonth + 1);
      }
    }
  };

  const exportCalendar = () => {
    alert(language === 'fr' ? 'Exportation du calendrier...' :
          language === 'ar' ? 'تصدير التقويم...' :
          'Exporting calendar...');
  };

  const refreshCalendar = () => {
    alert(language === 'fr' ? 'Actualisation du calendrier...' :
          language === 'ar' ? 'تحديث التقويم...' :
          'Refreshing calendar...');
  };

  const renderCalendarGrid = () => {
    const daysInMonth = getDaysInMonth(filterMonth, filterYear);
    const firstDay = getFirstDayOfMonth(filterMonth, filterYear);
    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 border border-gray-200"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${filterYear}-${String(filterMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayEvents = events.filter(event => event.date === dateStr);

      days.push(
        <div key={day} className="h-24 border border-gray-200 p-1 hover:bg-gray-50">
          <div className="text-sm font-medium text-gray-700 mb-1">{day}</div>
          <div className="space-y-1">
            {dayEvents.slice(0, 2).map(event => (
              <div
                key={event.id}
                className={`text-xs p-1 rounded cursor-pointer ${getEventColor(event.type)}`}
                onClick={() => setSelectedEvent(event)}
              >
                <div className="flex items-center gap-1">
                  {getEventIcon(event.type)}
                  <span className="truncate">{event.title}</span>
                </div>
              </div>
            ))}
            {dayEvents.length > 2 && (
              <div className="text-xs text-gray-500">
                +{dayEvents.length - 2} {language === 'fr' ? 'plus' : language === 'ar' ? 'أكثر' : 'more'}
              </div>
            )}
          </div>
        </div>
      );
    }

    return days;
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <DirecteurHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {language === 'fr' ? 'Calendrier et événements' : language === 'ar' ? 'التقويم والأحداث' : 'Calendar and Events'}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={language === 'fr' ? 'Rechercher un événement...' : language === 'ar' ? 'البحث عن حدث...' : 'Search for an event...'}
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
            <div className="flex gap-2">
              <Button
                onClick={() => setViewMode(viewMode === 'month' ? 'list' : 'month')}
                variant="outline"
                className="bg-white border-brown-300 text-brown-800 hover:bg-brown-50"
              >
                {viewMode === 'month' ? 
                  (language === 'fr' ? 'Vue liste' : language === 'ar' ? 'عرض القائمة' : 'List View') :
                  (language === 'fr' ? 'Vue mois' : language === 'ar' ? 'عرض الشهر' : 'Month View')
                }
              </Button>
              <Button onClick={refreshCalendar} variant="outline" className="bg-white border-brown-300 text-brown-800 hover:bg-brown-50">
                <RefreshCw className="w-4 h-4 mr-2" />
                {language === 'fr' ? 'Actualiser' : language === 'ar' ? 'تحديث' : 'Refresh'}
              </Button>
              <Button onClick={exportCalendar} className="bg-brown-600 hover:bg-brown-700">
                <Download className="w-4 h-4 mr-2" />
                {language === 'fr' ? 'Exporter' : language === 'ar' ? 'تصدير' : 'Export'}
              </Button>
            </div>
          </div>

          {/* Month View */}
          {viewMode === 'month' && (
            <Card className="shadow-lg border-brown-200 mb-8">
              <CardHeader className="bg-brown-50 border-b border-brown-200">
                <div className="flex items-center justify-between">
                  <Button
                    onClick={() => navigateMonth('prev')}
                    variant="outline"
                    className="bg-white border-brown-300 text-brown-800 hover:bg-brown-50"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <CardTitle className="text-2xl font-bold text-brown-800">
                    {months[filterMonth]} {filterYear}
                  </CardTitle>
                  <Button
                    onClick={() => navigateMonth('next')}
                    variant="outline"
                    className="bg-white border-brown-300 text-brown-800 hover:bg-brown-50"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="grid grid-cols-7 gap-0">
                  {/* Day headers */}
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="h-10 bg-gray-50 border border-gray-200 flex items-center justify-center text-sm font-medium text-gray-700">
                      {day}
                    </div>
                  ))}
                  {/* Calendar days */}
                  {renderCalendarGrid()}
                </div>
              </CardContent>
            </Card>
          )}

          {/* List View */}
          {viewMode === 'list' && (
            <div className="space-y-4 mb-8">
              {filteredEvents.map((event) => (
                <Card key={event.id} className="shadow-lg border-brown-200 hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`p-2 rounded-lg ${getEventColor(event.type)}`}>
                            {getEventIcon(event.type)}
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-brown-800">{event.title}</h3>
                            <p className="text-sm text-gray-600">{event.description}</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 mb-3">
                          <Badge className={getEventColor(event.type)}>
                            {types.find(t => t.id === event.type)?.name}
                          </Badge>
                          <Badge className={getStatusColor(event.status)}>
                            {getStatusText(event.status)}
                          </Badge>
                          <Badge className={getPriorityColor(event.priority)}>
                            {getPriorityText(event.priority)}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <CalendarIcon className="w-4 h-4" />
                            <span>{new Date(event.date).toLocaleDateString()}</span>
                            {event.startTime && <span>{event.startTime} - {event.endTime}</span>}
                          </div>
                          {event.location && (
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              <span>{event.location}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            <span>{event.organizer}</span>
                            {event.attendees && <span>({event.attendees}/{event.maxAttendees})</span>}
                          </div>
                        </div>

                        {event.attachments.length > 0 && (
                          <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                            <span>📎 {event.attachments.length} {language === 'fr' ? 'pièce(s)' : language === 'ar' ? 'ملف(ات)' : 'file(s)'}</span>
                          </div>
                        )}
                      </div>

                      <Button
                        onClick={() => setSelectedEvent(event)}
                        variant="outline"
                        className="ml-4 bg-white border-brown-300 text-brown-800 hover:bg-brown-50"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        {language === 'fr' ? 'Voir' : language === 'ar' ? 'عرض' : 'View'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Event Detail Modal */}
          {selectedEvent && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-brown-800">{selectedEvent.title}</h2>
                    <Button
                      onClick={() => setSelectedEvent(null)}
                      variant="outline"
                      className="text-gray-500 hover:text-gray-700"
                    >
                      ✕
                    </Button>
                  </div>

                  <div className="space-y-6">
                    {/* Event Type and Status */}
                    <div className="flex flex-wrap gap-3">
                      <div className={`p-3 rounded-lg ${getEventColor(selectedEvent.type)}`}>
                        <div className="flex items-center gap-2">
                          {getEventIcon(selectedEvent.type)}
                          <span className="font-medium">{types.find(t => t.id === selectedEvent.type)?.name}</span>
                        </div>
                      </div>
                      <Badge className={getStatusColor(selectedEvent.status)}>
                        {getStatusText(selectedEvent.status)}
                      </Badge>
                      <Badge className={getPriorityColor(selectedEvent.priority)}>
                        {getPriorityText(selectedEvent.priority)}
                      </Badge>
                    </div>

                    {/* Description */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        {language === 'fr' ? 'Description' : language === 'ar' ? 'الوصف' : 'Description'}
                      </h3>
                      <p className="text-gray-700">{selectedEvent.description}</p>
                    </div>

                    {/* Event Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">{language === 'fr' ? 'Détails de l\'événement' : language === 'ar' ? 'تفاصيل الحدث' : 'Event Details'}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex items-center gap-2">
                            <CalendarIcon className="w-4 h-4 text-gray-500" />
                            <span className="text-sm text-gray-600">{language === 'fr' ? 'Date' : language === 'ar' ? 'التاريخ' : 'Date'}:</span>
                            <span className="font-medium">{new Date(selectedEvent.date).toLocaleDateString()}</span>
                          </div>
                          {selectedEvent.startTime && (
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-gray-500" />
                              <span className="text-sm text-gray-600">{language === 'fr' ? 'Heure' : language === 'ar' ? 'الوقت' : 'Time'}:</span>
                              <span className="font-medium">{selectedEvent.startTime} - {selectedEvent.endTime}</span>
                            </div>
                          )}
                          {selectedEvent.location && (
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-gray-500" />
                              <span className="text-sm text-gray-600">{language === 'fr' ? 'Lieu' : language === 'ar' ? 'المكان' : 'Location'}:</span>
                              <span className="font-medium">{selectedEvent.location}</span>
                            </div>
                          )}
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">{language === 'fr' ? 'Organisation' : language === 'ar' ? 'التنظيم' : 'Organization'}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div>
                            <span className="text-sm text-gray-600">{language === 'fr' ? 'Organisateur' : language === 'ar' ? 'المنظم' : 'Organizer'}:</span>
                            <p className="font-medium">{selectedEvent.organizer}</p>
                          </div>
                          <div>
                            <span className="text-sm text-gray-600">{language === 'fr' ? 'Audience cible' : language === 'ar' ? 'الجمهور المستهدف' : 'Target Audience'}:</span>
                            <p className="font-medium">
                              {selectedEvent.targetAudience === 'all' ? (language === 'fr' ? 'Tous' : language === 'ar' ? 'الجميع' : 'All') :
                               selectedEvent.targetAudience === 'students' ? (language === 'fr' ? 'Étudiants' : language === 'ar' ? 'الطلاب' : 'Students') :
                               selectedEvent.targetAudience === 'professors' ? (language === 'fr' ? 'Professeurs' : language === 'ar' ? 'الأساتذة' : 'Professors') :
                               selectedEvent.targetAudience}
                            </p>
                          </div>
                          {selectedEvent.department && (
                            <div>
                              <span className="text-sm text-gray-600">{language === 'fr' ? 'Département' : language === 'ar' ? 'القسم' : 'Department'}:</span>
                              <p className="font-medium">{selectedEvent.department}</p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </div>

                    {/* Attendees */}
                    {selectedEvent.attendees && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">{language === 'fr' ? 'Participants' : language === 'ar' ? 'المشاركون' : 'Attendees'}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Users className="w-5 h-5 text-gray-500" />
                              <span className="font-medium">{selectedEvent.attendees} / {selectedEvent.maxAttendees}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-brown-600 h-2 rounded-full"
                                style={{ width: `${(selectedEvent.attendees! / selectedEvent.maxAttendees!) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Attachments */}
                    {selectedEvent.attachments.length > 0 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">{language === 'fr' ? 'Pièces jointes' : language === 'ar' ? 'المرفقات' : 'Attachments'}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            {selectedEvent.attachments.map((attachment, index) => (
                              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                <span className="text-sm">📎 {attachment}</span>
                                <Button size="sm" variant="outline">
                                  <Download className="w-4 h-4 mr-1" />
                                  {language === 'fr' ? 'Télécharger' : language === 'ar' ? 'تحميل' : 'Download'}
                                </Button>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6 text-center">
                <CalendarIcon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-800">{filteredEvents.length}</div>
                <div className="text-sm text-blue-600">{language === 'fr' ? 'Événements ce mois' : language === 'ar' ? 'أحداث هذا الشهر' : 'Events this month'}</div>
              </CardContent>
            </Card>
            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-6 text-center">
                <BookOpen className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-red-800">{filteredEvents.filter(e => e.type === 'exam').length}</div>
                <div className="text-sm text-red-600">{language === 'fr' ? 'Examens' : language === 'ar' ? 'امتحانات' : 'Exams'}</div>
              </CardContent>
            </Card>
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-800">{filteredEvents.filter(e => e.type === 'meeting').length}</div>
                <div className="text-sm text-green-600">{language === 'fr' ? 'Réunions' : language === 'ar' ? 'اجتماعات' : 'Meetings'}</div>
              </CardContent>
            </Card>
            <Card className="bg-purple-50 border-purple-200">
              <CardContent className="p-6 text-center">
                <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-800">{filteredEvents.filter(e => e.priority === 'high').length}</div>
                <div className="text-sm text-purple-600">{language === 'fr' ? 'Priorité élevée' : language === 'ar' ? 'أولوية عالية' : 'High Priority'}</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DirecteurCalendar;
