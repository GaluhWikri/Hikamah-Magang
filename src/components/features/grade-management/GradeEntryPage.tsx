import React, { useState } from 'react';
import { Save, ArrowLeft, Calculator, Calendar, User, Lock } from 'lucide-react';
import { useStudentData } from '../../../contexts/StudentDataContext';
import { useTeacherStudent } from '../../../contexts/TeacherStudentContext';
import { useAuth } from '../../../contexts/AuthContext';

export function GradeEntryPage() {
  const { addGrade } = useStudentData();
  const { accessibleStudents, getTeacherSubjects, canAccessGrade, isLoading } = useTeacherStudent();
  const { user } = useAuth();
  const [selectedStudent, setSelectedStudent] = useState('');
  const [subject, setSubject] = useState('');
  const [score, setScore] = useState('');
  const [maxScore, setMaxScore] = useState('100');
  const [semester, setSemester] = useState('2024/2025 Ganjil');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const teacherSubjects = getTeacherSubjects();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent || !subject || !score) {
      setMessage('Semua field harus diisi');
      return;
    }

    // Check if teacher can access this student and subject
    if (!canAccessGrade(selectedStudent, subject)) {
      setMessage('Anda tidak memiliki akses untuk memberikan nilai mata pelajaran ini');
      return;
    }

    setIsSubmitting(true);
    try {
      addGrade(selectedStudent, {
        subject,
        score: parseFloat(score),
        maxScore: parseFloat(maxScore),
        date: new Date().toISOString().split('T')[0],
        semester,
        teacherId: user?.id || ''
      });

      setMessage('Nilai berhasil disimpan!');
      setSelectedStudent('');
      setSubject('');
      setScore('');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Gagal menyimpan nilai');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedStudentData = accessibleStudents.find(s => s.id === selectedStudent);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <button 
            onClick={() => window.history.back()}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 mr-4"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Input Nilai Siswa</h1>
            <p className="text-gray-600">Masukkan nilai mata pelajaran untuk siswa</p>
          </div>
        </div>
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
          <Calculator className="h-8 w-8 text-white" />
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          {message && (
            <div className={`p-4 rounded-lg ${
              message.includes('berhasil') 
                ? 'bg-green-50 text-green-700 border border-green-200' 
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              {message}
            </div>
          )}

          {/* Student Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <User className="inline w-4 h-4 mr-2" />
              Pilih Siswa
            </label>
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="Pilih siswa"
              required
            >
              <option value="">-- Pilih Siswa --</option>
              {accessibleStudents.map(student => (
                <option key={student.id} value={student.id}>
                  {student.name} - {student.className}
                </option>
              ))}
            </select>
            {accessibleStudents.length === 0 && (
              <div className="mt-2 flex items-center text-amber-600 text-sm">
                <Lock className="w-4 h-4 mr-2" />
                Tidak ada siswa yang dapat diakses. Pastikan Anda mengajar mata pelajaran tertentu.
              </div>
            )}
          </div>

          {/* Subject Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Mata Pelajaran
            </label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="Pilih mata pelajaran"
              required
            >
              <option value="">-- Pilih Mata Pelajaran --</option>
              {teacherSubjects.map(subj => (
                <option key={subj} value={subj}>{subj}</option>
              ))}
            </select>
            {teacherSubjects.length === 0 && (
              <div className="mt-2 flex items-center text-amber-600 text-sm">
                <Lock className="w-4 h-4 mr-2" />
                Tidak ada mata pelajaran yang dapat diajar. Hubungi admin untuk pengaturan.
              </div>
            )}
          </div>

          {/* Score Input */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nilai
              </label>
              <input
                type="number"
                min="0"
                max={maxScore}
                step="0.1"
                value={score}
                onChange={(e) => setScore(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Masukkan nilai (contoh: 87.5)"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nilai Maksimal
              </label>
              <input
                type="number"
                min="1"
                value={maxScore}
                onChange={(e) => setMaxScore(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Semester */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <Calendar className="inline w-4 h-4 mr-2" />
              Semester
            </label>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="2024/2025 Ganjil">2024/2025 Ganjil</option>
              <option value="2024/2025 Genap">2024/2025 Genap</option>
            </select>
          </div>

          {/* Grade Preview */}
          {score && maxScore && (
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200">
              <h3 className="text-lg font-semibold text-blue-900 mb-4">Preview Nilai</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-sm text-blue-600 mb-1">Nilai</p>
                  <p className="text-2xl font-bold text-blue-900">{score}/{maxScore}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-blue-600 mb-1">Persentase</p>
                  <p className="text-2xl font-bold text-blue-900">
                    {((parseInt(score) / parseInt(maxScore)) * 100).toFixed(1)}%
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-blue-600 mb-1">Grade</p>
                  <p className="text-2xl font-bold text-blue-900">
                    {(() => {
                      const percentage = (parseInt(score) / parseInt(maxScore)) * 100;
                      if (percentage >= 90) return 'A';
                      if (percentage >= 80) return 'B';
                      if (percentage >= 70) return 'C';
                      if (percentage >= 60) return 'D';
                      return 'E';
                    })()}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Menyimpan...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  Simpan Nilai
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Student Info */}
      {selectedStudentData && (
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Informasi Siswa</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Nama Lengkap</p>
              <p className="text-lg font-semibold text-gray-900">{selectedStudentData.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Kelas</p>
              <p className="text-lg font-semibold text-gray-900">{selectedStudentData.className}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">NISN</p>
              <p className="text-lg font-semibold text-gray-900">{selectedStudentData.nisn}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Rata-rata Nilai Saat Ini</p>
              <p className="text-lg font-semibold text-blue-600">
                {selectedStudentData.grades.length > 0 
                  ? (selectedStudentData.grades.reduce((sum, g) => sum + g.score, 0) / selectedStudentData.grades.length).toFixed(1)
                  : 'Belum ada nilai'
                }
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}