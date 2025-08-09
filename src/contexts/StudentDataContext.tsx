import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Types for student data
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

interface Student {
  id: string;
  name: string;
  className: string;
  nisn: string;
  parentEmail: string;
  grades: Grade[];
  hafalanProgress: HafalanProgress[];
}

interface StudentDataContextType {
  students: Student[];
  addGrade: (studentId: string, grade: Omit<Grade, 'id'>) => void;
  updateGrade: (studentId: string, gradeId: string, grade: Partial<Grade>) => void;
  deleteGrade: (studentId: string, gradeId: string) => void;
  updateHafalan: (studentId: string, hafalan: Omit<HafalanProgress, 'id'>) => void;
  updateHafalanById: (studentId: string, hafalanId: string, hafalan: Partial<HafalanProgress>) => void;
  deleteHafalan: (studentId: string, hafalanId: string) => void;
  addStudent: (student: Omit<Student, 'id' | 'grades' | 'hafalanProgress'>) => void;
  updateStudent: (studentId: string, student: Partial<Student>) => void;
  deleteStudent: (studentId: string) => void;
  getStudentById: (id: string) => Student | undefined;
  getStudentByParentEmail: (email: string) => Student | undefined;
}

const StudentDataContext = createContext<StudentDataContextType | undefined>(undefined);

// Mock student data
const INITIAL_STUDENTS: Student[] = [
  {
    id: '1',
    name: 'Ahmad Fadil Rahman',
    className: 'Kelas 3 Aliyah',
    nisn: '1234567890',
    parentEmail: 'wali@santri.com',
    grades: [
      {
        id: '1',
        subject: 'Fiqih',
        score: 90,
        maxScore: 100,
        date: '2024-01-15',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '2',
        subject: 'Tafsir',
        score: 88,
        maxScore: 100,
        date: '2024-01-16',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '3',
        subject: 'Hadits',
        score: 92,
        maxScore: 100,
        date: '2024-01-17',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '4',
        subject: 'Bahasa Arab',
        score: 85,
        maxScore: 100,
        date: '2024-01-18',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '5',
        subject: 'Akhlak',
        score: 94,
        maxScore: 100,
        date: '2024-01-19',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      }
    ],
    hafalanProgress: [
      {
        id: '1',
        surah: 'Al-Baqarah',
        juz: 3,
        ayahRange: 'Halaman 1-20',
        status: 'lancar',
        date: '2024-01-10',
        teacherId: '2',
        notes: 'Bacaan sudah lancar dan hafalan kuat'
      },
      {
        id: '2',
        surah: 'Ali Imran',
        juz: 4,
        ayahRange: 'Halaman 1-15',
        status: 'mengulang',
        date: '2024-01-12',
        teacherId: '2',
        notes: 'Perlu pengulangan di beberapa ayat'
      },
      {
        id: '3',
        surah: 'An-Nisa',
        juz: 5,
        ayahRange: 'Halaman 1-10',
        status: 'baru_disetor',
        date: '2024-01-14',
        teacherId: '2',
        notes: 'Baru disetor, perlu evaluasi lebih lanjut'
      },
      {
        id: '4',
        surah: 'Al-Maidah',
        juz: 6,
        ayahRange: 'Dalam Antrian',
        status: 'menunggu',
        date: '2024-01-16',
        teacherId: '2',
        notes: 'Sedang dalam proses persiapan'
      }
    ]
  },
  {
    id: '2',
    name: 'Siti Aisyah Putri',
    className: 'Kelas 2 Aliyah',
    nisn: '2345678901',
    parentEmail: 'aisyah.parent@santri.com',
    grades: [
      {
        id: '6',
        subject: 'Fiqih',
        score: 85,
        maxScore: 100,
        date: '2024-01-20',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      },
      {
        id: '7',
        subject: 'Tafsir',
        score: 92,
        maxScore: 100,
        date: '2024-01-21',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      }
    ],
    hafalanProgress: [
      {
        id: '5',
        surah: 'Al-Fatihah',
        juz: 1,
        ayahRange: 'Lengkap',
        status: 'lancar',
        date: '2024-01-15',
        teacherId: '2',
        notes: 'Hafalan sangat baik dan lancar'
      }
    ]
  },
  {
    id: '3',
    name: 'Muhammad Rizki Pratama',
    className: 'Kelas 1 Tsanawiyah',
    nisn: '3456789012',
    parentEmail: 'rizki.parent@santri.com',
    grades: [
      {
        id: '8',
        subject: 'Akhlak',
        score: 88,
        maxScore: 100,
        date: '2024-01-22',
        semester: '2024/2025 Ganjil',
        teacherId: '2'
      }
    ],
    hafalanProgress: [
      {
        id: '6',
        surah: 'An-Nas',
        juz: 30,
        ayahRange: 'Lengkap',
        status: 'mengulang',
        date: '2024-01-18',
        teacherId: '2',
        notes: 'Perlu latihan lebih'
      }
    ]
  }
];

export function StudentDataProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('studentData');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  // Save to localStorage whenever students data changes
  useEffect(() => {
    localStorage.setItem('studentData', JSON.stringify(students));
  }, [students]);

  const addGrade = (studentId: string, grade: Omit<Grade, 'id'>) => {
    setStudents(prev => prev.map(student => {
      if (student.id === studentId) {
        const newGrade = {
          ...grade,
          id: Date.now().toString()
        };
        return {
          ...student,
          grades: [...student.grades.filter(g => g.subject !== grade.subject), newGrade]
        };
      }
      return student;
    }));
  };

  const updateGrade = (studentId: string, gradeId: string, updatedGrade: Partial<Grade>) => {
    setStudents(prev => prev.map(student => {
      if (student.id === studentId) {
        return {
          ...student,
          grades: student.grades.map(grade => 
            grade.id === gradeId ? { ...grade, ...updatedGrade } : grade
          )
        };
      }
      return student;
    }));
  };

  const deleteGrade = (studentId: string, gradeId: string) => {
    setStudents(prev => prev.map(student => {
      if (student.id === studentId) {
        return {
          ...student,
          grades: student.grades.filter(grade => grade.id !== gradeId)
        };
      }
      return student;
    }));
  };

  const updateHafalan = (studentId: string, hafalan: Omit<HafalanProgress, 'id'>) => {
    setStudents(prev => prev.map(student => {
      if (student.id === studentId) {
        const newHafalan = {
          ...hafalan,
          id: Date.now().toString()
        };
        return {
          ...student,
          hafalanProgress: [...student.hafalanProgress.filter(h => h.surah !== hafalan.surah), newHafalan]
        };
      }
      return student;
    }));
  };

  const updateHafalanById = (studentId: string, hafalanId: string, updatedHafalan: Partial<HafalanProgress>) => {
    setStudents(prev => prev.map(student => {
      if (student.id === studentId) {
        return {
          ...student,
          hafalanProgress: student.hafalanProgress.map(hafalan => 
            hafalan.id === hafalanId ? { ...hafalan, ...updatedHafalan } : hafalan
          )
        };
      }
      return student;
    }));
  };

  const deleteHafalan = (studentId: string, hafalanId: string) => {
    setStudents(prev => prev.map(student => {
      if (student.id === studentId) {
        return {
          ...student,
          hafalanProgress: student.hafalanProgress.filter(hafalan => hafalan.id !== hafalanId)
        };
      }
      return student;
    }));
  };

  const addStudent = (student: Omit<Student, 'id' | 'grades' | 'hafalanProgress'>) => {
    const newStudent: Student = {
      ...student,
      id: Date.now().toString(),
      grades: [],
      hafalanProgress: []
    };
    setStudents(prev => [...prev, newStudent]);
  };

  const updateStudent = (studentId: string, updatedStudent: Partial<Student>) => {
    setStudents(prev => prev.map(student => 
      student.id === studentId ? { ...student, ...updatedStudent } : student
    ));
  };

  const deleteStudent = (studentId: string) => {
    setStudents(prev => prev.filter(student => student.id !== studentId));
  };

  const getStudentById = (id: string) => {
    return students.find(student => student.id === id);
  };

  const getStudentByParentEmail = (email: string) => {
    return students.find(student => student.parentEmail === email);
  };

  const value: StudentDataContextType = {
    students,
    addGrade,
    updateGrade,
    deleteGrade,
    updateHafalan,
    updateHafalanById,
    deleteHafalan,
    addStudent,
    updateStudent,
    deleteStudent,
    getStudentById,
    getStudentByParentEmail
  };

  return (
    <StudentDataContext.Provider value={value}>
      {children}
    </StudentDataContext.Provider>
  );
}

export function useStudentData() {
  const context = useContext(StudentDataContext);
  if (context === undefined) {
    throw new Error('useStudentData must be used within a StudentDataProvider');
  }
  return context;
}

export type { Student, Grade, HafalanProgress };