import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface HomeroomTeacher {
  id: string;
  teacherId: string;
  teacherName: string;
  className: string;
  academicYear: string;
  studentCount: number;
  assignedDate: string;
  status: 'active' | 'inactive';
}

interface HomeroomDataContextType {
  homeroomTeachers: HomeroomTeacher[];
  isLoading: boolean;
  addHomeroomTeacher: (homeroom: Omit<HomeroomTeacher, 'id'>) => void;
  updateHomeroomTeacher: (id: string, homeroom: Partial<HomeroomTeacher>) => void;
  deleteHomeroomTeacher: (id: string) => void;
  getHomeroomById: (id: string) => HomeroomTeacher | undefined;
  getHomeroomByClass: (className: string) => HomeroomTeacher | undefined;
  getHomeroomByTeacher: (teacherId: string) => HomeroomTeacher[];
}

const HomeroomDataContext = createContext<HomeroomDataContextType | undefined>(undefined);

interface HomeroomDataProviderProps {
  children: ReactNode;
}

// Mock data - in real app, this would come from API
const MOCK_HOMEROOM_TEACHERS: HomeroomTeacher[] = [
  {
    id: '1',
    teacherId: '1',
    teacherName: 'Ustadz Muhammad Alif',
    className: 'Kelas 3 Aliyah',
    academicYear: '2023/2024',
    studentCount: 25,
    assignedDate: '2023-07-01',
    status: 'active'
  },
  {
    id: '2',
    teacherId: '2',
    teacherName: 'Ustadzah Fatimah',
    className: 'Kelas 2 Aliyah',
    academicYear: '2023/2024',
    studentCount: 23,
    assignedDate: '2023-07-01',
    status: 'active'
  },
  {
    id: '3',
    teacherId: '4',
    teacherName: 'Ustadzah Khadijah',
    className: 'Kelas 1 Aliyah',
    academicYear: '2023/2024',
    studentCount: 20,
    assignedDate: '2023-07-01',
    status: 'active'
  }
];

export function HomeroomDataProvider({ children }: HomeroomDataProviderProps) {
  const [homeroomTeachers, setHomeroomTeachers] = useState<HomeroomTeacher[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const loadHomeroomTeachers = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const savedHomerooms = localStorage.getItem('homeroom_teachers');
      if (savedHomerooms) {
        try {
          setHomeroomTeachers(JSON.parse(savedHomerooms));
        } catch (error) {
          setHomeroomTeachers(MOCK_HOMEROOM_TEACHERS);
          localStorage.setItem('homeroom_teachers', JSON.stringify(MOCK_HOMEROOM_TEACHERS));
        }
      } else {
        setHomeroomTeachers(MOCK_HOMEROOM_TEACHERS);
        localStorage.setItem('homeroom_teachers', JSON.stringify(MOCK_HOMEROOM_TEACHERS));
      }
      
      setIsLoading(false);
    };

    loadHomeroomTeachers();
  }, []);

  const saveHomeroomTeachers = (newHomeroomTeachers: HomeroomTeacher[]) => {
    setHomeroomTeachers(newHomeroomTeachers);
    localStorage.setItem('homeroom_teachers', JSON.stringify(newHomeroomTeachers));
  };

  const addHomeroomTeacher = (homeroomData: Omit<HomeroomTeacher, 'id'>) => {
    const newHomeroom: HomeroomTeacher = {
      ...homeroomData,
      id: Date.now().toString()
    };
    const newHomeroomTeachers = [...homeroomTeachers, newHomeroom];
    saveHomeroomTeachers(newHomeroomTeachers);
  };

  const updateHomeroomTeacher = (id: string, homeroomData: Partial<HomeroomTeacher>) => {
    const newHomeroomTeachers = homeroomTeachers.map(homeroom =>
      homeroom.id === id ? { ...homeroom, ...homeroomData } : homeroom
    );
    saveHomeroomTeachers(newHomeroomTeachers);
  };

  const deleteHomeroomTeacher = (id: string) => {
    const newHomeroomTeachers = homeroomTeachers.filter(homeroom => homeroom.id !== id);
    saveHomeroomTeachers(newHomeroomTeachers);
  };

  const getHomeroomById = (id: string) => {
    return homeroomTeachers.find(homeroom => homeroom.id === id);
  };

  const getHomeroomByClass = (className: string) => {
    return homeroomTeachers.find(homeroom => homeroom.className === className);
  };

  const getHomeroomByTeacher = (teacherId: string) => {
    return homeroomTeachers.filter(homeroom => homeroom.teacherId === teacherId);
  };

  const value: HomeroomDataContextType = {
    homeroomTeachers,
    isLoading,
    addHomeroomTeacher,
    updateHomeroomTeacher,
    deleteHomeroomTeacher,
    getHomeroomById,
    getHomeroomByClass,
    getHomeroomByTeacher
  };

  return (
    <HomeroomDataContext.Provider value={value}>
      {children}
    </HomeroomDataContext.Provider>
  );
}

export function useHomeroomData() {
  const context = useContext(HomeroomDataContext);
  if (context === undefined) {
    throw new Error('useHomeroomData must be used within a HomeroomDataProvider');
  }
  return context;
}