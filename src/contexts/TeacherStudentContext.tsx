import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { useStudentData, Student, Grade, HafalanProgress } from './StudentDataContext';
import { useTeacherData } from './TeacherDataContext';

interface TeacherStudentContextType {
  accessibleStudents: Student[];
  canAccessStudent: (studentId: string) => boolean;
  canAccessGrade: (studentId: string, subject: string) => boolean;
  canAccessHafalan: (studentId: string) => boolean;
  getTeacherSubjects: () => string[];
  isLoading: boolean;
}

const TeacherStudentContext = createContext<TeacherStudentContextType | undefined>(undefined);

interface TeacherStudentProviderProps {
  children: ReactNode;
}

export function TeacherStudentProvider({ children }: TeacherStudentProviderProps) {
  const { user } = useAuth();
  const { students } = useStudentData();
  const { teachers, isLoading: teachersLoading } = useTeacherData();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(teachersLoading);
  }, [teachersLoading]);

  // Get current teacher's data
  const currentTeacher = teachers.find(teacher => teacher.email === user?.email);
  const teacherSubjects = currentTeacher?.subjects || [];

  // Filter students that the teacher can access
  const accessibleStudents = students.filter(student => {
    // If user is not a teacher, return empty array
    if (user?.role !== 'teacher') return false;
    
    // Teacher can access students who:
    // 1. Take any subject that the teacher teaches
    // 2. Are in a class that the teacher teaches (homeroom teacher)
    const hasMatchingSubject = student.grades.some(grade => 
      teacherSubjects.includes(grade.subject)
    );
    
    const hasMatchingClass = currentTeacher?.classes.includes(student.className);
    
    // Also check if teacher teaches Hafalan Al-Quran (can access hafalan progress)
    const teachesHafalan = teacherSubjects.includes('Hafalan Al-Quran');
    const hasHafalanProgress = student.hafalanProgress.length > 0 && teachesHafalan;
    
    return hasMatchingSubject || hasMatchingClass || hasHafalanProgress;
  });

  const canAccessStudent = (studentId: string) => {
    if (user?.role !== 'teacher') return false;
    return accessibleStudents.some(student => student.id === studentId);
  };

  const canAccessGrade = (studentId: string, subject: string) => {
    if (user?.role !== 'teacher') return false;
    if (!canAccessStudent(studentId)) return false;
    
    // Teacher can only access grades for subjects they teach
    return teacherSubjects.includes(subject);
  };

  const canAccessHafalan = (studentId: string) => {
    if (user?.role !== 'teacher') return false;
    if (!canAccessStudent(studentId)) return false;
    
    // Only teachers who teach Hafalan Al-Quran can access hafalan progress
    return teacherSubjects.includes('Hafalan Al-Quran');
  };

  const getTeacherSubjects = () => {
    return teacherSubjects;
  };

  const value: TeacherStudentContextType = {
    accessibleStudents,
    canAccessStudent,
    canAccessGrade,
    canAccessHafalan,
    getTeacherSubjects,
    isLoading
  };

  return (
    <TeacherStudentContext.Provider value={value}>
      {children}
    </TeacherStudentContext.Provider>
  );
}

export function useTeacherStudent() {
  const context = useContext(TeacherStudentContext);
  if (context === undefined) {
    throw new Error('useTeacherStudent must be used within a TeacherStudentProvider');
  }
  return context;
}