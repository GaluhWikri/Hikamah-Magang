import React, { useState } from 'react';
import { Users, BookOpen, TrendingUp, Plus, Search, Filter, Calendar, Edit, Trash2, Eye, UserPlus, Lock } from 'lucide-react';
import { useStudentData } from '../contexts/StudentDataContext';
import { useTeacherStudent } from '../contexts/TeacherStudentContext';
import { useAuth } from '../contexts/AuthContext';
import { StudentModal } from '../components/features/student-profile/StudentModal';
import type { Student } from '../contexts/StudentDataContext';

interface TeacherDashboardProps {
  onNavigateToGradeEntry?: () => void;
  onNavigateToHafalanEntry?: () => void;
}

export function TeacherDashboard({ onNavigateToGradeEntry, onNavigateToHafalanEntry }: TeacherDashboardProps = {}) {
  const { addStudent, deleteStudent } = useStudentData();
  const { accessibleStudents, getTeacherSubjects, canAccessStudent, canAccessGrade, canAccessHafalan, isLoading } = useTeacherStudent();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('table');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState('');

  const teacherSubjects = getTeacherSubjects();

  const filteredStudents = accessibleStudents.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.className.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === 'all' || student.className === selectedClass;
    const matchesSubject = !selectedSubjectFilter || 
                          student.grades.some(grade => grade.subject === selectedSubjectFilter && canAccessGrade(student.id, grade.subject));
    return matchesSearch && matchesClass && matchesSubject;
  });

  const classes = [...new Set(accessibleStudents.map(s => s.className))];
  const allSubjects = teacherSubjects.sort();
  
  const totalStudents = accessibleStudents.length;
  const averageGrade = accessibleStudents.reduce((acc, student) => {
    const relevantGrades = selectedSubjectFilter 
      ? student.grades.filter(grade => grade.subject === selectedSubjectFilter && canAccessGrade(student.id, grade.subject))
      : student.grades.filter(grade => canAccessGrade(student.id, grade.subject));
    const avg = relevantGrades.length > 0 
      ? relevantGrades.reduce((sum, grade) => sum + grade.score, 0) / relevantGrades.length 
      : 0;
    return acc + avg;
  }, 0) / (totalStudents || 1);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Memuat data siswa...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-3xl p-8 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center mb-4">
              <Calendar size={20} className="mr-2 text-blue-200" />
              <span className="text-blue-200 font-medium text-sm">
                {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>
            <h1 className="text-3xl xl:text-4xl font-bold mb-3">Dashboard Guru</h1>
            <p className="text-blue-100 text-base xl:text-lg font-medium mb-6">Kelola nilai dan hafalan siswa yang Anda ajar</p>
            <div className="flex items-center text-blue-200 mb-3">
              <BookOpen size={18} className="mr-2" />
              <span className="text-sm font-medium">
                Mata Pelajaran: {teacherSubjects.length > 0 ? teacherSubjects.join(', ') : 'Belum ada'}
              </span>
            </div>
            <div className="flex items-center text-blue-200">
              <Lock size={16} className="mr-2" />
              <span className="text-xs">Akses terbatas pada siswa yang mengambil mata pelajaran Anda</span>
            </div>
          </div>
          <div className="hidden lg:block ml-6">
            <div className="w-24 h-24 xl:w-32 xl:h-32 bg-white bg-opacity-15 rounded-3xl flex items-center justify-center backdrop-blur-sm">
              <Users size={40} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl shadow-xl p-6 border border-blue-100 hover:shadow-2xl transition-all duration-300">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Total Siswa</h3>
            <p className="text-3xl font-bold text-blue-600 mb-4">{totalStudents}</p>
            <div className="text-xs text-gray-500 bg-gray-50 rounded-lg py-2 px-3">
              Aktif Semester Ini
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 border border-green-100 hover:shadow-2xl transition-all duration-300">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Rata-rata Nilai</h3>
            <p className="text-3xl font-bold text-green-600 mb-4">{averageGrade.toFixed(1)}</p>
            <div className="text-xs text-gray-500 bg-gray-50 rounded-lg py-2 px-3">
              Semua Mata Pelajaran
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 border border-purple-100 hover:shadow-2xl transition-all duration-300">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Progress Hafalan</h3>
            <p className="text-3xl font-bold text-purple-600 mb-4">75%</p>
            <div className="text-xs text-gray-500 bg-gray-50 rounded-lg py-2 px-3">
              Target Semester
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Cari siswa berdasarkan nama atau kelas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          {/* Class Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full pl-10 pr-8 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              aria-label="Filter berdasarkan kelas"
            >
              <option value="all">Semua Kelas</option>
              {classes.map(className => (
                <option key={className} value={className}>{className}</option>
              ))}
            </select>
          </div>

          {/* Subject Filter */}
          <div className="relative">
            <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={selectedSubjectFilter}
              onChange={(e) => setSelectedSubjectFilter(e.target.value)}
              className="w-full pl-10 pr-8 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              aria-label="Filter berdasarkan mata pelajaran"
            >
              <option value="">Semua Mata Pelajaran</option>
              {allSubjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Clear Filters */}
        {(searchTerm || selectedClass !== 'all' || selectedSubjectFilter) && (
          <div className="flex justify-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedClass('all');
                setSelectedSubjectFilter('');
              }}
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              Reset Semua Filter
            </button>
          </div>
        )}

        {/* Active Filters Info */}
        {selectedSubjectFilter && (
          <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <BookOpen className="w-5 h-5 text-blue-600 mr-2" />
                <span className="text-blue-800 font-medium">
                  Filter aktif: Mata Pelajaran "{selectedSubjectFilter}"
                </span>
              </div>
              <div className="text-sm text-blue-600">
                {filteredStudents.length} siswa ditemukan
              </div>
            </div>
          </div>
        )}

        {/* Add Student Button */}
        <div className="flex justify-end mb-4 mt-6">
          <button
            onClick={() => setShowAddStudentModal(true)}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Tambah Siswa
          </button>
        </div>

        {/* Students Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Siswa</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Kelas</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">NISN</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-900">Rata-rata Nilai</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-900">Hafalan Lancar</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-900">Total Nilai</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-900">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student, index) => {
                const relevantGrades = selectedSubjectFilter 
                  ? student.grades.filter(grade => grade.subject === selectedSubjectFilter)
                  : student.grades;
                const averageScore = relevantGrades.length > 0 
                  ? relevantGrades.reduce((sum, grade) => sum + grade.score, 0) / relevantGrades.length 
                  : 0;
                const hafalanCount = student.hafalanProgress.filter(h => h.status === 'lancar').length;
                
                return (
                  <tr key={student.id} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mr-3">
                          <span className="text-blue-600 font-bold text-sm">
                            {student.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{student.name}</p>
                          <p className="text-sm text-gray-500">{student.parentEmail}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-900">{student.className}</td>
                    <td className="py-4 px-6 text-gray-600 font-mono text-sm">{student.nisn}</td>
                    <td className="py-4 px-6 text-center">
                      <span className={`font-bold text-lg ${
                        averageScore >= 90 ? 'text-green-600' :
                        averageScore >= 80 ? 'text-blue-600' :
                        averageScore >= 70 ? 'text-yellow-600' :
                        averageScore >= 60 ? 'text-orange-600' : 'text-red-600'
                      }`}>
                        {averageScore > 0 ? averageScore.toFixed(1) : '-'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="font-bold text-lg text-green-600">{hafalanCount}</span>
                      <span className="text-sm text-gray-500 ml-1">Juz</span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="font-semibold text-gray-700">{relevantGrades.length}</span>
                      <span className="text-sm text-gray-500 ml-1">
                        {selectedSubjectFilter ? `nilai ${selectedSubjectFilter}` : 'nilai'}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => setSelectedStudent(student)}
                          className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                          title="Lihat Detail"
                        >
                          <Eye size={16} />
                        </button>
                        <button 
                          onClick={onNavigateToGradeEntry}
                          className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                          title="Input Nilai"
                        >
                          <TrendingUp size={16} />
                        </button>
                        <button 
                          onClick={onNavigateToHafalanEntry}
                          className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                          title="Input Hafalan"
                        >
                          <BookOpen size={16} />
                        </button>
                        <button 
                          onClick={() => {
                            if (confirm(`Apakah Anda yakin ingin menghapus siswa ${student.name}?`)) {
                              deleteStudent(student.id);
                            }
                          }}
                          className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                          title="Hapus Siswa"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredStudents.length === 0 && (
            <div className="text-center py-12">
              <Users className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-gray-500">Tidak ada siswa yang ditemukan</p>
            </div>
          )}
        </div>
      </div>

      {/* Student Modal */}
      <StudentModal
        isOpen={showAddStudentModal}
        onClose={() => setShowAddStudentModal(false)}
        onSave={(studentData) => {
          addStudent(studentData);
          setShowAddStudentModal(false);
        }}
        title="Tambah Siswa Baru"
      />

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                  <span className="text-blue-600 font-bold text-lg">
                    {selectedStudent.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedStudent.name}</h2>
                  <p className="text-gray-600">{selectedStudent.className} • NISN: {selectedStudent.nisn}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedStudent(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Eye size={20} className="text-gray-500" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Grades Section */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Nilai Akademik</h3>
                <div className="space-y-3">
                  {selectedStudent.grades.length > 0 ? (
                    selectedStudent.grades.map(grade => (
                      <div key={grade.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <div>
                          <p className="font-semibold text-gray-900">{grade.subject}</p>
                          <p className="text-sm text-gray-500">{grade.semester}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-blue-600">{grade.score.toFixed(2)}/{grade.maxScore.toFixed(2)}</p>
                          <p className="text-xs text-gray-500">{new Date(grade.date).toLocaleDateString('id-ID')}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center py-8">Belum ada nilai</p>
                  )}
                </div>
              </div>

              {/* Hafalan Section */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress Hafalan</h3>
                <div className="space-y-3">
                  {selectedStudent.hafalanProgress.length > 0 ? (
                    selectedStudent.hafalanProgress.map(hafalan => (
                      <div key={hafalan.id} className="p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-semibold text-gray-900">{hafalan.surah}</p>
                          <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                            hafalan.status === 'lancar' ? 'bg-green-100 text-green-800' :
                            hafalan.status === 'mengulang' ? 'bg-yellow-100 text-yellow-800' :
                            hafalan.status === 'baru_disetor' ? 'bg-blue-100 text-blue-800' :
                            'bg-purple-100 text-purple-800'
                          }`}>
                            {hafalan.status === 'lancar' ? 'Lancar' :
                             hafalan.status === 'mengulang' ? 'Mengulang' :
                             hafalan.status === 'baru_disetor' ? 'Baru Disetor' : 'Menunggu'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">Juz {hafalan.juz} • {hafalan.ayahRange}</p>
                        {hafalan.notes && (
                          <p className="text-xs text-gray-500 mt-1">{hafalan.notes}</p>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center py-8">Belum ada data hafalan</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}