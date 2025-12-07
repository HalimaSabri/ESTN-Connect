import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  time: string;
  author: string;
  authorRole: 'administration' | 'professor' | 'chef_filiere' | 'director';
  category: 'absence_professeur' | 'changement_salle' | 'ajout_cours' | 'changement_horaire' | 'resultats' | 'examens' | 'general' | 'exam' | 'assignment' | 'reminder';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  module?: string;
  moduleCode?: string;
  targetAudience: 'all' | 'module' | 'level' | 'filiere';
  status: 'draft' | 'published' | 'scheduled';
  attachments?: string[];
  read: boolean;
  recipients?: number;
}

interface AnnouncementsContextType {
  announcements: Announcement[];
  addAnnouncement: (announcement: Omit<Announcement, 'id' | 'date' | 'time' | 'read'>) => void;
  updateAnnouncement: (id: string, updates: Partial<Announcement>) => void;
  deleteAnnouncement: (id: string) => void;
  markAsRead: (id: string) => void;
  getAnnouncementsForRole: (role: 'student' | 'professor' | 'chef_filiere' | 'director') => Announcement[];
}

const AnnouncementsContext = createContext<AnnouncementsContextType | undefined>(undefined);

export const useAnnouncements = () => {
  const context = useContext(AnnouncementsContext);
  if (!context) {
    throw new Error('useAnnouncements must be used within an AnnouncementsProvider');
  }
  return context;
};

interface AnnouncementsProviderProps {
  children: ReactNode;
}

export const AnnouncementsProvider: React.FC<AnnouncementsProviderProps> = ({ children }) => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([
    // Initial sample announcements
    {
      id: '1',
      title: 'Absence du Professeur Alami',
      content: 'Le cours de Développement Web Frontend du 15/12/2024 est annulé en raison de l\'absence du professeur. Le cours sera reporté au 22/12/2024 à la même heure.',
      date: '14/12/2024',
      time: '16:30',
      author: 'Dr. Mohammed Alami',
      authorRole: 'professor',
      category: 'absence_professeur',
      priority: 'high',
      targetAudience: 'module',
      status: 'published',
      module: 'Programmation Web',
      moduleCode: 'PW101',
      read: false,
      recipients: 25
    },
    {
      id: '2',
      title: 'Changement de salle - Bases de Données',
      content: 'Le cours de Bases de Données prévu pour demain se déroulera en salle B205 au lieu de A102.',
      date: '13/12/2024',
      time: '09:15',
      author: 'Administration',
      authorRole: 'administration',
      category: 'changement_salle',
      priority: 'medium',
      targetAudience: 'module',
      status: 'published',
      module: 'Bases de Données',
      moduleCode: 'BD201',
      read: false,
      recipients: 42
    },
    {
      id: '3',
      title: 'Publication des résultats du S1',
      content: 'Les résultats du premier semestre sont maintenant disponibles. Vous pouvez les consulter en ligne.',
      date: '12/12/2024',
      time: '14:00',
      author: "Chef de Filière",
      authorRole: 'chef_filiere',
      category: 'resultats',
      priority: 'high',
      targetAudience: 'all',
      status: 'published',
      read: true,
      recipients: 150
    }
  ]);

  const addAnnouncement = (newAnnouncement: Omit<Announcement, 'id' | 'date' | 'time' | 'read'>) => {
    const announcement: Announcement = {
      ...newAnnouncement,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().slice(0, 5),
      read: false,
      recipients: newAnnouncement.targetAudience === 'all' ? 150 : 25
    };
    setAnnouncements(prev => [announcement, ...prev]);
  };

  const updateAnnouncement = (id: string, updates: Partial<Announcement>) => {
    setAnnouncements(prev => prev.map(announcement => 
      announcement.id === id ? { ...announcement, ...updates } : announcement
    ));
  };

  const deleteAnnouncement = (id: string) => {
    setAnnouncements(prev => prev.filter(announcement => announcement.id !== id));
  };

  const markAsRead = (id: string) => {
    setAnnouncements(prev => prev.map(announcement => 
      announcement.id === id ? { ...announcement, read: true } : announcement
    ));
  };

  const getAnnouncementsForRole = (role: 'student' | 'professor' | 'chef_filiere' | 'director') => {
    // Filter announcements based on role and target audience
    return announcements.filter(announcement => {
      // Only show published announcements
      if (announcement.status !== 'published') return false;
      
      // All announcements should be visible to all roles, but we can prioritize by target audience
      return true;
    });
  };

  return (
    <AnnouncementsContext.Provider value={{
      announcements,
      addAnnouncement,
      updateAnnouncement,
      deleteAnnouncement,
      markAsRead,
      getAnnouncementsForRole
    }}>
      {children}
    </AnnouncementsContext.Provider>
  );
};
