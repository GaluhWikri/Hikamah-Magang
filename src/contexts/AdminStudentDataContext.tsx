import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Grade {
  id: string;
  subject: string;
  score: number;
  maxScore: number;
  date: string;
  semester: string;
  teacherId: string;
}

interface HafalanProgress {
  id: string;
  surah: string;
  juz: number;
  ayahRange: string;
  status: 'lancar' | 'mengulang' | 'baru_disetor' | 'menunggu';
  date: string;
  teacherId: string;
  notes?: string;
}

export interface AdminStudent {
  id: string;
  name: string;
  nis: string;
  className: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  address: string;
  birthDate: string;
  enrollmentDate: string;
  status: 'active' | 'inactive' | 'graduated';
  subjects: string[];
  homeroomTeacher?: string;
  grades: Grade[];
  hafalanProgress: HafalanProgress[];
}

interface AdminStudentDataContextType {
  students: AdminStudent[];
  isLoading: boolean;
  addStudent: (student: Omit<AdminStudent, 'id'>) => void;
  updateStudent: (id: string, student: Partial<AdminStudent>) => void;
  deleteStudent: (id: string) => void;
  getStudentById: (id: string) => AdminStudent | undefined;
  getStudentsByClass: (className: string) => AdminStudent[];
  getStudentsByTeacher: (teacherName: string, subject: string) => AdminStudent[];
}

const AdminStudentDataContext = createContext<AdminStudentDataContextType | undefined>(undefined);

interface AdminStudentDataProviderProps {
  children: ReactNode;
}

// Mock data - in real app, this would come from API
const MOCK_STUDENTS: AdminStudent[] = [
  {
    id: '1',
    name: 'Ahmad Fadil Rahman',
    nis: '2021001',
    className: 'Kelas 3 Aliyah',
    parentName: 'Bapak Ahmad',
    parentPhone: '08123456789',
    parentEmail: 'wali@santri.com',
    address: 'Jl. Masjid No. 123, Jakarta',
    birthDate: '2005-03-15',
    enrollmentDate: '2021-07-01',
    status: 'active',
    subjects: ['Fiqih', 'Hafalan Al-Quran', 'Bahasa Arab', 'Matematika'],
    homeroomTeacher: 'Ustadz Muhammad Alif',
    grades: [
      {
        id: '1',
        subject: 'Fiqih',
        score: 89.5,
        maxScore: 100,
        date: '2024-01-15',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '2',
        subject: 'Hafalan Al-Quran',
        score: 94.8,
        maxScore: 100,
        date: '2024-01-16',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '3',
        subject: 'Bahasa Arab',
        score: 86.2,
        maxScore: 100,
        date: '2024-01-17',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '4',
        subject: 'Matematika',
        score: 84.7,
        maxScore: 100,
        date: '2024-01-18',
        semester: '2024/2025 Ganjil',
        teacherId: '3'
      },
      {
        id: '1a',
        subject: 'Fiqih',
        score: 86.8,
        maxScore: 100,
        date: '2024-02-15',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '2a',
        subject: 'Hafalan Al-Quran',
        score: 90.3,
        maxScore: 100,
        date: '2024-02-16',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '3a',
        subject: 'Bahasa Arab',
        score: 88.9,
        maxScore: 100,
        date: '2024-02-17',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '4a',
        subject: 'Matematika',
        score: 86.6,
        maxScore: 100,
        date: '2024-02-18',
        semester: '2024/2025 Ganjil',
        teacherId: '3'
      },
      {
        id: '1b',
        subject: 'Fiqih',
        score: 91.4,
        maxScore: 100,
        date: '2024-03-15',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '2b',
        subject: 'Hafalan Al-Quran',
        score: 88.7,
        maxScore: 100,
        date: '2024-03-16',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '3b',
        subject: 'Bahasa Arab',
        score: 90.1,
        maxScore: 100,
        date: '2024-03-17',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '4b',
        subject: 'Matematika',
        score: 89.3,
        maxScore: 100,
        date: '2024-03-18',
        semester: '2024/2025 Ganjil',
        teacherId: '3'
      }
    ],
    hafalanProgress: [
      {
        id: '1',
        surah: 'Al-Baqarah',
        juz: 1,
        ayahRange: '1-50',
        status: 'lancar',
        date: '2024-01-20',
        teacherId: '1',
        notes: 'Sangat baik'
      },
      {
        id: '2',
        surah: 'Ali Imran',
        juz: 3,
        ayahRange: '1-30',
        status: 'mengulang',
        date: '2024-01-22',
        teacherId: '1',
        notes: 'Perlu latihan lebih'
      },
      {
        id: '1a',
        surah: 'Al-Baqarah',
        juz: 1,
        ayahRange: '51-100',
        status: 'lancar',
        date: '2024-02-01',
        teacherId: '1',
        notes: 'Progress sangat baik'
      },
      {
        id: '1b',
        surah: 'Al-Baqarah',
        juz: 2,
        ayahRange: '101-150',
        status: 'lancar',
        date: '2024-02-15',
        teacherId: '1',
        notes: 'Hafalan lancar'
      },
      {
        id: '3a',
        surah: 'Ali Imran',
        juz: 3,
        ayahRange: '31-60',
        status: 'baru_disetor',
        date: '2024-02-20',
        teacherId: '1',
        notes: 'Baru mulai'
      },
      {
        id: '4a',
        surah: 'An-Nisa',
        juz: 4,
        ayahRange: '1-25',
        status: 'lancar',
        date: '2024-03-01',
        teacherId: '1',
        notes: 'Excellent'
      },
      {
        id: '5a',
        surah: 'An-Nisa',
        juz: 4,
        ayahRange: '26-50',
        status: 'mengulang',
        date: '2024-03-15',
        teacherId: '1',
        notes: 'Perlu diperbaiki'
      }
    ]
  },
  {
    id: '2',
    name: 'Fatimah Az-Zahra',
    nis: '2021002',
    className: 'Kelas 3 Aliyah',
    parentName: 'Ibu Siti Aminah',
    parentPhone: '08123456790',
    parentEmail: 'aminah@email.com',
    address: 'Jl. Pondok No. 45, Jakarta',
    birthDate: '2005-05-20',
    enrollmentDate: '2021-07-01',
    status: 'active',
    subjects: ['Fiqih', 'Hafalan Al-Quran', 'Bahasa Arab', 'Tafsir'],
    homeroomTeacher: 'Ustadz Muhammad Alif',
    grades: [
      {
        id: '5',
        subject: 'Fiqih',
        score: 90.7,
        maxScore: 100,
        date: '2024-01-15',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '6',
        subject: 'Hafalan Al-Quran',
        score: 97.5,
        maxScore: 100,
        date: '2024-01-16',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '7',
        subject: 'Bahasa Arab',
        score: 86.4,
        maxScore: 100,
        date: '2024-01-17',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '8',
        subject: 'Tafsir',
        score: 90.8,
        maxScore: 100,
        date: '2024-01-18',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '5a',
        subject: 'Fiqih',
        score: 88.6,
        maxScore: 100,
        date: '2024-02-15',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '6a',
        subject: 'Hafalan Al-Quran',
        score: 94.2,
        maxScore: 100,
        date: '2024-02-16',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '7a',
        subject: 'Bahasa Arab',
        score: 89.7,
        maxScore: 100,
        date: '2024-02-17',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '8a',
        subject: 'Tafsir',
        score: 93.5,
        maxScore: 100,
        date: '2024-02-18',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '5b',
        subject: 'Fiqih',
        score: 94.3,
        maxScore: 100,
        date: '2024-03-15',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '6b',
        subject: 'Hafalan Al-Quran',
        score: 90.9,
        maxScore: 100,
        date: '2024-03-16',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      }
    ],
    hafalanProgress: [
      {
        id: '3',
        surah: 'An-Nisa',
        juz: 4,
        ayahRange: '1-25',
        status: 'lancar',
        date: '2024-01-21',
        teacherId: '1',
        notes: 'Excellent progress'
      },
      {
        id: '3a',
        surah: 'An-Nisa',
        juz: 4,
        ayahRange: '26-50',
        status: 'lancar',
        date: '2024-02-05',
        teacherId: '1',
        notes: 'Sangat lancar'
      },
      {
        id: '3b',
        surah: 'An-Nisa',
        juz: 5,
        ayahRange: '51-75',
        status: 'lancar',
        date: '2024-02-20',
        teacherId: '1',
        notes: 'Hafalan mantap'
      },
      {
        id: '3c',
        surah: 'Al-Maidah',
        juz: 6,
        ayahRange: '1-30',
        status: 'baru_disetor',
        date: '2024-03-01',
        teacherId: '1',
        notes: 'Baru memulai'
      },
      {
        id: '3d',
        surah: 'Al-Maidah',
        juz: 6,
        ayahRange: '31-60',
        status: 'mengulang',
        date: '2024-03-15',
        teacherId: '1',
        notes: 'Perlu latihan'
      },
      {
        id: '3e',
        surah: 'Al-An\'am',
        juz: 7,
        ayahRange: '1-25',
        status: 'lancar',
        date: '2024-03-25',
        teacherId: '1',
        notes: 'Luar biasa'
      }
    ]
  },
  {
    id: '3',
    name: 'Muhammad Yusuf',
    nis: '2022001',
    className: 'Kelas 2 Aliyah',
    parentName: 'Bapak Yusuf Ibrahim',
    parentPhone: '08123456791',
    parentEmail: 'yusuf@email.com',
    address: 'Jl. Pesantren No. 67, Jakarta',
    birthDate: '2006-01-10',
    enrollmentDate: '2022-07-01',
    status: 'active',
    subjects: ['Fiqih', 'Hafalan Al-Quran', 'Matematika', 'Fisika'],
    homeroomTeacher: 'Ustadzah Fatimah',
    grades: [
      {
        id: '9',
        subject: 'Fiqih',
        score: 85.3,
        maxScore: 100,
        date: '2024-01-15',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '10',
        subject: 'Hafalan Al-Quran',
        score: 88.7,
        maxScore: 100,
        date: '2024-01-16',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '11',
        subject: 'Matematika',
        score: 77.8,
        maxScore: 100,
        date: '2024-01-17',
        semester: '2024/2025 Ganjil',
        teacherId: '3'
      },
      {
        id: '12',
        subject: 'Fisika',
        score: 81.5,
        maxScore: 100,
        date: '2024-01-18',
        semester: '2024/2025 Ganjil',
        teacherId: '3'
      },
      {
        id: '9a',
        subject: 'Fiqih',
        score: 86.2,
        maxScore: 100,
        date: '2024-02-15',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '10a',
        subject: 'Hafalan Al-Quran',
        score: 84.6,
        maxScore: 100,
        date: '2024-02-16',
        semester: '2024/2025 Ganjil',
        teacherId: '1'
      },
      {
        id: '11a',
        subject: 'Matematika',
        score: 79.4,
        maxScore: 100,
        date: '2024-02-17',
        semester: '2024/2025 Ganjil',
        teacherId: '3'
      },
      {
        id: '12a',
        subject: 'Fisika',
        score: 84.9,
        maxScore: 100,
        date: '2024-02-18',
        semester: '2024/2025 Ganjil',
        teacherId: '3'
      }
    ],
    hafalanProgress: [
      {
        id: '4',
        surah: 'Al-Maidah',
        juz: 6,
        ayahRange: '1-20',
        status: 'mengulang',
        date: '2024-01-23',
        teacherId: '1',
        notes: 'Perlu fokus lebih'
      },
      {
        id: '4a',
        surah: 'Al-Maidah',
        juz: 6,
        ayahRange: '21-40',
        status: 'baru_disetor',
        date: '2024-02-10',
        teacherId: '1',
        notes: 'Mulai membaik'
      },
      {
        id: '4b',
        surah: 'Al-Maidah',
        juz: 6,
        ayahRange: '41-60',
        status: 'mengulang',
        date: '2024-02-25',
        teacherId: '1',
        notes: 'Masih perlu latihan'
      },
      {
        id: '4c',
        surah: 'Al-An\'am',
        juz: 7,
        ayahRange: '1-15',
        status: 'baru_disetor',
        date: '2024-03-10',
        teacherId: '1',
        notes: 'Baru mulai'
      }
    ]
  },
  {
    id: '4',
    name: 'Aisyah Mardiyah',
    nis: '2022002',
    className: 'Kelas 2 Aliyah',
    parentName: 'Ibu Mardiyah',
    parentPhone: '08123456792',
    parentEmail: 'mardiyah@email.com',
    address: 'Jl. Dakwah No. 89, Jakarta',
    birthDate: '2006-08-25',
    enrollmentDate: '2022-07-01',
    status: 'active',
    subjects: ['Bahasa Arab', 'Tafsir', 'Matematika', 'Fisika'],
    homeroomTeacher: 'Ustadzah Fatimah',
    grades: [
      {
        id: '13',
        subject: 'Bahasa Arab',
        score: 93.6,
        maxScore: 100,
        date: '2024-01-15',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '14',
        subject: 'Tafsir',
        score: 89.4,
        maxScore: 100,
        date: '2024-01-16',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '15',
        subject: 'Matematika',
        score: 86.7,
        maxScore: 100,
        date: '2024-01-17',
        semester: '2024/2025 Ganjil',
        teacherId: '3'
      },
      {
        id: '16',
        subject: 'Fisika',
        score: 84.5,
        maxScore: 100,
        date: '2024-01-18',
        semester: '2024/2025 Ganjil',
        teacherId: '3'
      },
      {
        id: '13a',
        subject: 'Bahasa Arab',
        score: 90.3,
        maxScore: 100,
        date: '2024-02-15',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '14a',
        subject: 'Tafsir',
        score: 91.8,
        maxScore: 100,
        date: '2024-02-16',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '15a',
        subject: 'Matematika',
        score: 90,
        maxScore: 100,
        date: '2024-02-17',
        semester: '2024/2025 Ganjil',
        teacherId: '3'
      },
      {
        id: '16a',
        subject: 'Fisika',
        score: 88,
        maxScore: 100,
        date: '2024-02-18',
        semester: '2024/2025 Ganjil',
        teacherId: '3'
      }
    ],
    hafalanProgress: [
      {
        id: '5',
        surah: 'Al-An\'am',
        juz: 7,
        ayahRange: '1-15',
        status: 'lancar',
        date: '2024-01-24',
        teacherId: '1',
        notes: 'Progress sangat baik'
      },
      {
        id: '5a',
        surah: 'Al-An\'am',
        juz: 7,
        ayahRange: '16-30',
        status: 'lancar',
        date: '2024-02-08',
        teacherId: '1',
        notes: 'Hafalan mantap'
      },
      {
        id: '5b',
        surah: 'Al-An\'am',
        juz: 8,
        ayahRange: '31-50',
        status: 'lancar',
        date: '2024-02-22',
        teacherId: '1',
        notes: 'Excellent'
      },
      {
        id: '5c',
        surah: 'Al-A\'raf',
        juz: 9,
        ayahRange: '1-25',
        status: 'baru_disetor',
        date: '2024-03-05',
        teacherId: '1',
        notes: 'Memulai surah baru'
      }
    ]
  },
  {
    id: '5',
    name: 'Abdullah Malik',
    nis: '2023001',
    className: 'Kelas 1 Aliyah',
    parentName: 'Bapak Malik Sulaiman',
    parentPhone: '08123456793',
    parentEmail: 'malik@email.com',
    address: 'Jl. Tarbiyah No. 12, Jakarta',
    birthDate: '2007-04-12',
    enrollmentDate: '2023-07-01',
    status: 'active',
    subjects: ['Bahasa Arab', 'Tafsir', 'Sejarah Islam', 'Akhlak'],
    homeroomTeacher: 'Ustadzah Khadijah',
    grades: [
      {
        id: '17',
        subject: 'Bahasa Arab',
        score: 82.6,
        maxScore: 100,
        date: '2024-01-15',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '18',
        subject: 'Tafsir',
        score: 86.5,
        maxScore: 100,
        date: '2024-01-16',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '19',
        subject: 'Sejarah Islam',
        score: 90.7,
        maxScore: 100,
        date: '2024-01-17',
        semester: '2024/2025 Ganjil',
        teacherId: '4'
      },
      {
        id: '20',
        subject: 'Akhlak',
        score: 94.7,
        maxScore: 100,
        date: '2024-01-18',
        semester: '2024/2025 Ganjil',
        teacherId: '4'
      },
      {
        id: '17a',
        subject: 'Bahasa Arab',
        score: 86,
        maxScore: 100,
        date: '2024-02-15',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '18a',
        subject: 'Tafsir',
        score: 89,
        maxScore: 100,
        date: '2024-02-16',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '19a',
        subject: 'Sejarah Islam',
        score: 88,
        maxScore: 100,
        date: '2024-02-17',
        semester: '2024/2025 Ganjil',
        teacherId: '4'
      },
      {
        id: '20a',
        subject: 'Akhlak',
        score: 91.4,
        maxScore: 100,
        date: '2024-02-18',
        semester: '2024/2025 Ganjil',
        teacherId: '4'
      }
    ],
    hafalanProgress: [
      {
        id: '6',
        surah: 'Al-A\'raf',
        juz: 8,
        ayahRange: '1-10',
        status: 'baru_disetor',
        date: '2024-01-25',
        teacherId: '1',
        notes: 'Baru mulai belajar'
      },
      {
        id: '6a',
        surah: 'Al-A\'raf',
        juz: 8,
        ayahRange: '11-20',
        status: 'mengulang',
        date: '2024-02-10',
        teacherId: '1',
        notes: 'Perlu diperbaiki'
      },
      {
        id: '6b',
        surah: 'Al-A\'raf',
        juz: 8,
        ayahRange: '21-30',
        status: 'baru_disetor',
        date: '2024-02-25',
        teacherId: '1',
        notes: 'Mulai membaik'
      },
      {
        id: '6c',
        surah: 'Al-Anfal',
        juz: 9,
        ayahRange: '1-15',
        status: 'menunggu',
        date: '2024-03-10',
        teacherId: '1',
        notes: 'Belum siap'
      }
    ]
  }
];

export function AdminStudentDataProvider({ children }: AdminStudentDataProviderProps) {
  const [students, setStudents] = useState<AdminStudent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const loadStudents = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const dataVersion = '2024-v3'; // Updated version to force refresh with decimal grades
      const savedVersion = localStorage.getItem('admin_students_version');
      const savedStudents = localStorage.getItem('admin_students');
      
      if (savedStudents && savedVersion === dataVersion) {
        try {
          setStudents(JSON.parse(savedStudents));
        } catch (error) {
          setStudents(MOCK_STUDENTS);
          localStorage.setItem('admin_students', JSON.stringify(MOCK_STUDENTS));
          localStorage.setItem('admin_students_version', dataVersion);
        }
      } else {
        // Force update with new data
        setStudents(MOCK_STUDENTS);
        localStorage.setItem('admin_students', JSON.stringify(MOCK_STUDENTS));
        localStorage.setItem('admin_students_version', dataVersion);
      }
      
      setIsLoading(false);
    };

    loadStudents();
  }, []);

  const saveStudents = (newStudents: AdminStudent[]) => {
    setStudents(newStudents);
    localStorage.setItem('admin_students', JSON.stringify(newStudents));
  };

  const addStudent = (studentData: Omit<AdminStudent, 'id'>) => {
    const newStudent: AdminStudent = {
      ...studentData,
      id: Date.now().toString()
    };
    const newStudents = [...students, newStudent];
    saveStudents(newStudents);
  };

  const updateStudent = (id: string, studentData: Partial<AdminStudent>) => {
    const newStudents = students.map(student =>
      student.id === id ? { ...student, ...studentData } : student
    );
    saveStudents(newStudents);
  };

  const deleteStudent = (id: string) => {
    const newStudents = students.filter(student => student.id !== id);
    saveStudents(newStudents);
  };

  const getStudentById = (id: string) => {
    return students.find(student => student.id === id);
  };

  const getStudentsByClass = (className: string) => {
    return students.filter(student => student.className === className);
  };

  const getStudentsByTeacher = (teacherName: string, subject: string) => {
    return students.filter(student => 
      student.subjects.includes(subject) && 
      (student.homeroomTeacher === teacherName || student.subjects.includes(subject))
    );
  };

  const value: AdminStudentDataContextType = {
    students,
    isLoading,
    addStudent,
    updateStudent,
    deleteStudent,
    getStudentById,
    getStudentsByClass,
    getStudentsByTeacher
  };

  return (
    <AdminStudentDataContext.Provider value={value}>
      {children}
    </AdminStudentDataContext.Provider>
  );
}

export function useAdminStudentData() {
  const context = useContext(AdminStudentDataContext);
  if (context === undefined) {
    throw new Error('useAdminStudentData must be used within an AdminStudentDataProvider');
  }
  return context;
}