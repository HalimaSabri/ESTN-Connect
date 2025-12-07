import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import { AuthProvider } from "./contexts/AuthContext";
import { AnnouncementsProvider } from "./contexts/AnnouncementsContext";
import Index from "./pages/Index";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ForgotPassword from "./pages/auth/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import FormationInitiale from "./pages/FormationInitiale";
import FormationContinue from "./pages/FormationContinue";
import ArchitecturePedagogique from "./pages/ArchitecturePedagogique";
import PoleEtudesDoctorales from "./pages/PoleEtudesDoctorales";
import CentresUniversitaires from "./pages/CentresUniversitaires";
import ProgrammeP2E from "./pages/ProgrammeP2E";
import CooperationNationale from "./pages/CooperationNationale";
import CooperationInternationale from "./pages/CooperationInternationale";
import ConseilGestion from "./pages/ConseilGestion";
import TextesLois from "./pages/TextesLois";
import ConseilUniversite from "./pages/ConseilUniversite";
import Student from "./pages/Student";
import Teacher from "./pages/Teacher";
import ChefDeFiliere from "./pages/ChefDeFiliere";
import Director from "./pages/Director";
import StudentSchedule from "./pages/student/StudentSchedule";
import StudentCourses from "./pages/student/StudentCourses";
import StudentGrades from "./pages/student/StudentGrades";
import StudentTeachers from "./pages/student/StudentTeachers";
import StudentAnnouncements from "./pages/student/StudentAnnouncements";
import StudentAbsences from "./pages/student/StudentAbsences";
import StudentProfile from "./pages/student/StudentProfile";
import ChefDeFiliereStudents from "./pages/chef-de-filiere/ChefDeFiliereStudents";
import ChefDeFiliereProfessors from "./pages/chef-de-filiere/ChefDeFiliereProfessors";
import ChefDeFiliereModules from "./pages/chef-de-filiere/ChefDeFiliereModules";
import ChefDeFiliereGrades from "./pages/chef-de-filiere/ChefDeFiliereGrades";
import ChefDeFiliereAbsences from "./pages/chef-de-filiere/ChefDeFiliereAbsences";
import ChefDeFiliereAnnouncements from "./pages/chef-de-filiere/ChefDeFiliereAnnouncements";
import ChefDeFiliereStatistics from "./pages/chef-de-filiere/ChefDeFiliereStatistics";
import ChefDeFiliereDocuments from "./pages/chef-de-filiere/ChefDeFiliereDocuments";
import ChefDeFiliereProfile from "./pages/chef-de-filiere/ChefDeFiliereProfile";
import DirecteurStatistics from "./pages/directeur/DirecteurStatistics";
import DirecteurDepartments from "./pages/directeur/DirecteurDepartments";
import DirecteurProfessors from "./pages/directeur/DirecteurProfessors";
import DirecteurStudents from "./pages/directeur/DirecteurStudents";
import DirecteurAnnouncements from "./pages/directeur/DirecteurAnnouncements";
import DirecteurCalendar from "./pages/directeur/DirecteurCalendar";
import DirecteurReports from "./pages/directeur/DirecteurReports";
import ProfesseurDashboard from "./pages/professeur/ProfesseurDashboard";
import ProfesseurSchedule from "./pages/professeur/ProfesseurSchedule";
import ProfesseurStudents from "./pages/professeur/ProfesseurStudents";
import ProfesseurGrades from "./pages/professeur/ProfesseurGrades";
import ProfesseurAbsences from "./pages/professeur/ProfesseurAbsences";
import ProfesseurAnnouncements from "./pages/professeur/ProfesseurAnnouncements";
import MajorDetail from "./pages/MajorDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <AnnouncementsProvider>
          <AuthProvider>
            <Toaster />
            <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/formations/initiale" element={<FormationInitiale />} />
              <Route path="/formations/continue" element={<FormationContinue />} />
              <Route path="/formations/architecture" element={<ArchitecturePedagogique />} />
              <Route path="/research/pole" element={<PoleEtudesDoctorales />} />
              <Route path="/research/centres" element={<CentresUniversitaires />} />
              <Route path="/research/p2e" element={<ProgrammeP2E />} />
              <Route path="/cooperation/nationale" element={<CooperationNationale />} />
              <Route path="/cooperation/internationale" element={<CooperationInternationale />} />
              <Route path="/gouvernance/conseil-gestion" element={<ConseilGestion />} />
              <Route path="/gouvernance/textes-lois" element={<TextesLois />} />
              <Route path="/gouvernance/conseil-universite" element={<ConseilUniversite />} />
              <Route path="/user/student" element={<Student />} />
              <Route path="/student/schedule" element={<StudentSchedule />} />
              <Route path="/student/courses" element={<StudentCourses />} />
              <Route path="/student/grades" element={<StudentGrades />} />
              <Route path="/student/teachers" element={<StudentTeachers />} />
              <Route path="/student/announcements" element={<StudentAnnouncements />} />
              <Route path="/student/absences" element={<StudentAbsences />} />
              <Route path="/student/profile" element={<StudentProfile />} />
              <Route path="/user/chef-de-filiere" element={<ChefDeFiliere />} />
              <Route path="/chef-de-filiere/students" element={<ChefDeFiliereStudents />} />
              <Route path="/chef-de-filiere/professors" element={<ChefDeFiliereProfessors />} />
              <Route path="/chef-de-filiere/modules" element={<ChefDeFiliereModules />} />
              <Route path="/chef-de-filiere/grades" element={<ChefDeFiliereGrades />} />
              <Route path="/chef-de-filiere/absences" element={<ChefDeFiliereAbsences />} />
              <Route path="/chef-de-filiere/announcements" element={<ChefDeFiliereAnnouncements />} />
              <Route path="/chef-de-filiere/statistics" element={<ChefDeFiliereStatistics />} />
              <Route path="/chef-de-filiere/documents" element={<ChefDeFiliereDocuments />} />
              <Route path="/chef-de-filiere/profile" element={<ChefDeFiliereProfile />} />
              <Route path="/user/teacher" element={<Teacher />} />
              <Route path="/user/director" element={<Director />} />
              <Route path="/directeur/statistics" element={<DirecteurStatistics />} />
              <Route path="/directeur/departments" element={<DirecteurDepartments />} />
              <Route path="/directeur/professors" element={<DirecteurProfessors />} />
              <Route path="/directeur/students" element={<DirecteurStudents />} />
              <Route path="/directeur/announcements" element={<DirecteurAnnouncements />} />
              <Route path="/directeur/calendar" element={<DirecteurCalendar />} />
              <Route path="/directeur/reports" element={<DirecteurReports />} />
              <Route path="/professeur/dashboard" element={<ProfesseurDashboard />} />
              <Route path="/professeur/schedule" element={<ProfesseurSchedule />} />
              <Route path="/professeur/students" element={<ProfesseurStudents />} />
              <Route path="/professeur/grades" element={<ProfesseurGrades />} />
              <Route path="/professeur/absences" element={<ProfesseurAbsences />} />
              <Route path="/professeur/announcements" element={<ProfesseurAnnouncements />} />
              <Route path="/formations/initiale/:majorId" element={<MajorDetail />} />
              <Route path="/auth/login" element={<Login />} />
              <Route path="/auth/signup" element={<Signup />} />
              <Route path="/auth/forgot-password" element={<ForgotPassword />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
        </AnnouncementsProvider>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
