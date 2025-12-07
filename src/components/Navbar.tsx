import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { GraduationCap, LogOut } from 'lucide-react';

export const Navbar = () => {
  const { t } = useLanguage();
  const { isAuthenticated, logout, user } = useAuth();

  // Check if user is a student and authenticated
  const isStudentAuthenticated = isAuthenticated && user?.role === 'student';
  const isChefDeFiliereAuthenticated = isAuthenticated && user?.role === 'chef_filiere';
  const isDirecteurAuthenticated = isAuthenticated && user?.role === 'director';
  const isProfesseurAuthenticated = isAuthenticated && user?.role === 'professor';

  return (
    <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to={isStudentAuthenticated ? "/user/student" : isChefDeFiliereAuthenticated ? "/user/chef-de-filiere" : isDirecteurAuthenticated ? "/user/director" : isProfesseurAuthenticated ? "/user/teacher" : "/"} className="flex items-center space-x-2">
            {isStudentAuthenticated || isChefDeFiliereAuthenticated || isDirecteurAuthenticated || isProfesseurAuthenticated ? (
              <img 
                src="/uploads/logo.jpg" 
                alt="ESTN Logo" 
                className="h-8 w-auto object-contain"
              />
            ) : (
              <>
                <GraduationCap className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold text-foreground">ESTN</span>
              </>
            )}
          </Link>
          
          <div className="flex items-center space-x-6">
            {isStudentAuthenticated ? (
              <>
                {/* Student navigation links */}
                <Link to="/student/schedule" className="text-foreground hover:text-primary transition-colors">
                  {t('schedule')}
                </Link>
                <Link to="/student/courses" className="text-foreground hover:text-primary transition-colors">
                  {t('courses')}
                </Link>
                <Link to="/student/grades" className="text-foreground hover:text-primary transition-colors">
                  {t('grades')}
                </Link>
                <Link to="/student/teachers" className="text-foreground hover:text-primary transition-colors">
                  {t('professors')}
                </Link>
                <Link to="/student/announcements" className="text-foreground hover:text-primary transition-colors">
                  {t('announcements')}
                </Link>
                <Link to="/student/absences" className="text-foreground hover:text-primary transition-colors">
                  {t('absences')}
                </Link>
                <Link to="/student/profile" className="text-foreground hover:text-primary transition-colors">
                  {t('profile')}
                </Link>
              </>
            ) : isChefDeFiliereAuthenticated ? (
              <>
                {/* Chef de Filiere navigation links */}
                <Link to="/chef-de-filiere/students" className="text-foreground hover:text-primary transition-colors">
                  {t('students')}
                </Link>
                <Link to="/chef-de-filiere/professors" className="text-foreground hover:text-primary transition-colors">
                  {t('professors')}
                </Link>
                <Link to="/chef-de-filiere/modules" className="text-foreground hover:text-primary transition-colors">
                  {t('modules')}
                </Link>
                <Link to="/chef-de-filiere/grades" className="text-foreground hover:text-primary transition-colors">
                  {t('grades')}
                </Link>
                <Link to="/chef-de-filiere/absences" className="text-foreground hover:text-primary transition-colors">
                  {t('absences')}
                </Link>
                <Link to="/chef-de-filiere/announcements" className="text-foreground hover:text-primary transition-colors">
                  {t('announcements')}
                </Link>
                <Link to="/chef-de-filiere/statistics" className="text-foreground hover:text-primary transition-colors">
                  {t('statistics')}
                </Link>
              </>
            ) : isDirecteurAuthenticated ? (
              <>
                {/* Directeur navigation links */}
                <Link to="/directeur/statistics" className="text-foreground hover:text-primary transition-colors">
                  {t('statistics')}
                </Link>
                <Link to="/directeur/departments" className="text-foreground hover:text-primary transition-colors">
                  {t('departments')}
                </Link>
                <Link to="/directeur/professors" className="text-foreground hover:text-primary transition-colors">
                  {t('professors')}
                </Link>
                <Link to="/directeur/reports" className="text-foreground hover:text-primary transition-colors">
                  {t('reports')}
                </Link>
              </>
            ) : isProfesseurAuthenticated ? (
              <>
                {/* Professeur navigation links */}
                <Link to="/professeur/schedule" className="text-foreground hover:text-primary transition-colors">
                  {t('schedule')}
                </Link>
                <Link to="/professeur/students" className="text-foreground hover:text-primary transition-colors">
                  {t('students')}
                </Link>
                <Link to="/professeur/grades" className="text-foreground hover:text-primary transition-colors">
                  {t('grades')}
                </Link>
                <Link to="/professeur/absences" className="text-foreground hover:text-primary transition-colors">
                  {t('absences')}
                </Link>
                <Link to="/professeur/announcements" className="text-foreground hover:text-primary transition-colors">
                  {t('announcements')}
                </Link>
              </>
            ) : (
              <>
                {/* Public navigation links */}
                <Link to="/" className="text-foreground hover:text-primary transition-colors">
                  {t('home')}
                </Link>
                <Link to="/#about" className="text-foreground hover:text-primary transition-colors">
                  {t('about')}
                </Link>
                <Link to="/#programs" className="text-foreground hover:text-primary transition-colors">
                  {t('programs')}
                </Link>
              </>
            )}
            <LanguageSwitcher />
            {isAuthenticated ? (
              <Button onClick={logout} variant="outline" size="sm">
                <LogOut className="h-4 w-4 mr-2" />
                {t('logout')}
              </Button>
            ) : (
              <Link to="/auth/login">
                <Button size="sm">{t('login')}</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
