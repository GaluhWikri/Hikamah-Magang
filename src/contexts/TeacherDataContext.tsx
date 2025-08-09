import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Teacher {
  id: string;
  name: string;
  email: string;
  subjects: string[];
  classes: string[];
  phone: string;
  employeeId: string;
  joinDate: string;
  status: 'active' | 'inactive';
}

interface TeacherDataContextType {
  teachers: Teacher[];
  isLoading: boolean;
  addTeacher: (teacher: Omit<Teacher, 'id'>) => void;
  updateTeacher: (id: string, teacher: Partial<Teacher>) => void;
  deleteTeacher: (id: string) => void;
  getTeacherById: (id: string) => Teacher | undefined;
  getTeachersBySubject: (subject: string) => Teacher[];
}

const TeacherDataContext = createContext<TeacherDataContextType | undefined>(undefined);

interface TeacherDataProviderProps {
  children: ReactNode;
}

// Mock data - in real app, this would come from API
const MOCK_TEACHERS: Teacher[] = [
  {
    id: '1',
    name: 'Ustadz Muhammad Alif',
    email: 'guru@santri.com',
    subjects: ['Fiqih', 'Hafalan Al-Quran'],
    classes: ['Kelas 1 Aliyah', 'Kelas 2 Aliyah'],
    phone: '08123456789',
    employeeId: 'GUR001',
    joinDate: '2020-08-01',
    status: 'active'
  },
  {
    id: '2',
    name: 'Ustadzah Fatimah',
    email: 'fatimah@santri.com',
    subjects: ['Bahasa Arab', 'Tafsir'],
    classes: ['Kelas 3 Aliyah', 'Kelas 1 Aliyah'],
    phone: '08123456790',
    employeeId: 'GUR002',
    joinDate: '2019-07-15',
    status: 'active'
  },
  {
    id: '3',
    name: 'Ustadz Ahmad Hidayat',
    email: 'ahmad@santri.com',
    subjects: ['Matematika', 'Fisika'],
    classes: ['Kelas 2 Aliyah', 'Kelas 3 Aliyah'],
    phone: '08123456791',
    employeeId: 'GUR003',
    joinDate: '2021-01-10',
    status: 'active'
  },
  {
    id: '4',
    name: 'Ustadzah Khadijah',
    email: 'khadijah@santri.com',
    subjects: ['Sejarah Islam', 'Akhlak'],
    classes: ['Kelas 1 Aliyah'],
    phone: '08123456792',
    employeeId: 'GUR004',
    joinDate: '2022-03-01',
    status: 'active'
  }
];

export function TeacherDataProvider({ children }: TeacherDataProviderProps) {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const loadTeachers = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const savedTeachers = localStorage.getItem('teachers');
      if (savedTeachers) {
        try {
          setTeachers(JSON.parse(savedTeachers));
        } catch (error) {
          setTeachers(MOCK_TEACHERS);
          localStorage.setItem('teachers', JSON.stringify(MOCK_TEACHERS));
        }
      } else {
        setTeachers(MOCK_TEACHERS);
        localStorage.setItem('teachers', JSON.stringify(MOCK_TEACHERS));
      }
      
      setIsLoading(false);
    };

    loadTeachers();
  }, []);

  const saveTeachers = (newTeachers: Teacher[]) => {
    setTeachers(newTeachers);
    localStorage.setItem('teachers', JSON.stringify(newTeachers));
  };

  const addTeacher = (teacherData: Omit<Teacher, 'id'>) => {
    const newTeacher: Teacher = {
      ...teacherData,
      id: Date.now().toString()
    };
    const newTeachers = [...teachers, newTeacher];
    saveTeachers(newTeachers);
  };

  const updateTeacher = (id: string, teacherData: Partial<Teacher>) => {
    const newTeachers = teachers.map(teacher =>
      teacher.id === id ? { ...teacher, ...teacherData } : teacher
    );
    saveTeachers(newTeachers);
  };

  const deleteTeacher = (id: string) => {
    const newTeachers = teachers.filter(teacher => teacher.id !== id);
    saveTeachers(newTeachers);
  };

  const getTeacherById = (id: string) => {
    return teachers.find(teacher => teacher.id === id);
  };

  const getTeachersBySubject = (subject: string) => {
    return teachers.filter(teacher => 
      teacher.subjects.some(s => s.toLowerCase().includes(subject.toLowerCase()))
    );
  };

  const value: TeacherDataContextType = {
    teachers,
    isLoading,
    addTeacher,
    updateTeacher,
    deleteTeacher,
    getTeacherById,
    getTeachersBySubject
  };

  return (
    <TeacherDataContext.Provider value={value}>
      {children}
    </TeacherDataContext.Provider>
  );
}

export function useTeacherData() {
  const context = useContext(TeacherDataContext);
  if (context === undefined) {
    throw new Error('useTeacherData must be used within a TeacherDataProvider');
  }
  return context;
}