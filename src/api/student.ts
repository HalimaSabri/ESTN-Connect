const API_URL = '/api/student';

export interface ScheduleItem {
  id: number;
  day: string;
  time: string;
  module: string;
  professor: string;
  room: string;
  type: string;
}

export interface Course {
  id: number;
  name: string;
  code: string;
  credits: number;
  semester: string;
  professor: string;
  status: string;
  grade?: number;
}

export interface ModuleGrade {
  id: number;
  module_name: string;
  coefficient: number;
  grades: {
    cc?: number;
    tp?: number;
    final_exam: number;
  };
  average: number;
  mention: string;
  credits: number;
  status: 'passed' | 'failed' | 'pending';
  semester: string;
}

export interface SemesterStats {
  total_modules: number;
  total_credits: number;
  general_average: number;
  passed_modules: number;
  failed_modules: number;
  class_rank: number;
  total_students: number;
  mention: string;
}

export interface Announcement {
  id: number;
  title: string;
  content: string;
  date: string;
  author: string;
  priority: string;
}

export interface Absence {
  id: number;
  date: string;
  module: string;
  time: string;
  reason: string;
  status: 'justified' | 'unjustified';
  professor: string;
}

export interface AbsenceStats {
  total_absences: number;
  justified_absences: number;
  unjustified_absences: number;
  attendance_rate: number;
}

export const studentApi = {
  getSchedule: async (): Promise<ScheduleItem[]> => {
    const token = localStorage.getItem('auth_token');
    const response = await fetch(`${API_URL}/schedule`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch schedule');
    }

    return response.json();
  },

  getCourses: async (): Promise<Course[]> => {
    const token = localStorage.getItem('auth_token');
    const response = await fetch(`${API_URL}/courses`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch courses');
    }

    return response.json();
  },

  getGrades: async (): Promise<{ grades: ModuleGrade[], stats: SemesterStats }> => {
    const token = localStorage.getItem('auth_token');
    const response = await fetch(`${API_URL}/grades`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch grades');
    }

    return response.json();
  },

  downloadGradesPDF: async (): Promise<void> => {
    const token = localStorage.getItem('auth_token');
    const response = await fetch(`${API_URL}/grades/pdf`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/pdf',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to download grades PDF');
    }

    // Create download link
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = `grades_${new Date().toISOString().split('T')[0]}.pdf`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  },

  getAnnouncements: async (): Promise<Announcement[]> => {
    const token = localStorage.getItem('auth_token');
    const response = await fetch(`${API_URL}/announcements`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch announcements');
    }

    return response.json();
  },

  getAbsences: async (): Promise<{ absences: Absence[], stats: AbsenceStats }> => {
    const token = localStorage.getItem('auth_token');
    const response = await fetch(`${API_URL}/absences`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch absences');
    }

    return response.json();
  },
};
