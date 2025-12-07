import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Navbar } from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { Calendar, BookOpen, Users, Bell, BarChart3 } from 'lucide-react';

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth/login');
    } else if (user?.role === 'student') {
      // Redirect students to the schedule page (good design)
      navigate('/student/schedule');
    } else if (user?.role === 'chef_filiere') {
      // Redirect chef de filiere to the students page (good design)
      navigate('/chef-de-filiere/students');
    } else if (user?.role === 'director') {
      // Redirect director to the statistics page (good design)
      navigate('/directeur/statistics');
    } else if (user?.role === 'professor') {
      // Redirect professeur to the dashboard page (good design)
      navigate('/professeur/dashboard');
    }
  }, [isAuthenticated, user, navigate]);

  if (!user) return null;

  // If user is a student, chef de filiere, director, or professeur, don't render anything (they will be redirected)
  if (user.role === 'student' || user.role === 'chef_filiere' || user.role === 'director' || user.role === 'professor') {
    return null;
  }

  const getDashboardCards = () => {
    switch (user.role) {
      case 'student':
        return [
          { title: t('schedule'), icon: Calendar, description: 'Voir mon emploi du temps', color: 'primary' },
          { title: t('courses'), icon: BookOpen, description: 'Accéder aux cours', color: 'secondary' },
          { title: t('grades'), icon: BarChart3, description: 'Consulter mes notes', color: 'success' },
          { title: t('announcements'), icon: Bell, description: '3 nouvelles annonces', color: 'primary' },
        ];
      case 'professor':
        return [
          { title: t('schedule'), icon: Calendar, description: 'Mon emploi du temps', color: 'primary' },
          { title: t('students'), icon: Users, description: 'Gérer les étudiants', color: 'secondary' },
          { title: 'Saisie des notes', icon: BarChart3, description: 'Entrer les notes', color: 'success' },
          { title: t('absences'), icon: Bell, description: 'Gérer les absences', color: 'primary' },
        ];
      case 'chef_filiere':
        return [
          { title: t('statistics'), icon: BarChart3, description: 'Statistiques de la filière', color: 'primary' },
          { title: t('professors'), icon: Users, description: 'Gérer les professeurs', color: 'secondary' },
          { title: t('students'), icon: Users, description: 'Tous les étudiants', color: 'success' },
          { title: t('courses'), icon: BookOpen, description: 'Gérer les matières', color: 'primary' },
        ];
      case 'director':
        return [
          { title: 'Vue d\'ensemble', icon: BarChart3, description: 'Statistiques globales', color: 'primary' },
          { title: 'Taux de réussite', icon: BarChart3, description: 'Par filière', color: 'success' },
          { title: t('professors'), icon: Users, description: 'Vue d\'ensemble', color: 'secondary' },
          { title: 'Salles de classe', icon: Calendar, description: 'Occupation', color: 'primary' },
        ];
      default:
        return [];
    }
  };

  const cards = getDashboardCards();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            Bienvenue, {user.firstName} {user.lastName}
          </h1>
          <p className="text-muted-foreground text-lg">
            {t(user.role)} {user.program && `- ${user.program}`}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Card 
                key={index} 
                className="hover:shadow-lg transition-all duration-300 cursor-pointer hover:-translate-y-1 border-2"
              >
                <CardHeader>
                  <div className={`h-12 w-12 rounded-lg bg-${card.color}/10 flex items-center justify-center mb-4`}>
                    <Icon className={`h-6 w-6 text-${card.color}`} />
                  </div>
                  <CardTitle className="text-xl">{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{card.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Activity Section */}
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Activité récente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <p className="text-sm">Nouvelle annonce publiée - Il y a 2 heures</p>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
                  <div className="h-2 w-2 rounded-full bg-secondary" />
                  <p className="text-sm">Notes mises à jour - Il y a 1 jour</p>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
                  <div className="h-2 w-2 rounded-full bg-success" />
                  <p className="text-sm">Nouveau cours disponible - Il y a 3 jours</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
