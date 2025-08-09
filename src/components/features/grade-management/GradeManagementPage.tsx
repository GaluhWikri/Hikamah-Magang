import React, { useState } from 'react';
import { ArrowLeft, Plus, Edit, Trash2, Save, X, User, BookOpen, Filter } from 'lucide-react';
import { useStudentData } from '../../../contexts/StudentDataContext';
import { useAuth } from '../../../contexts/AuthContext';
import type { Grade } from '../../../contexts/StudentDataContext';

export function GradeManagementPage() {
  const { students, addGrade, updateGrade, deleteGrade } = useStudentData();
  const { user } = useAuth();
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingGrade, setEditingGrade] = useState<Grade | null>(null);

  const subjects = [
    'Fiqih', 'Tafsir', 'Hadits', 'Bahasa Arab', 'Akhlak', 
    'Sejarah Islam', 'Aqidah', 'Tajwid', 'Matematika', 'Bahasa Indonesia'
  ];

  const selectedStudentData = students.find(s => s.id === selectedStudent);
  const allGrades = students.flatMap(student => 
    student.grades.map(grade => ({ ...grade, studentName: student.name, studentId: student.id }))
  );

  // Get unique subjects from all grades
  const availableSubjects = [...new Set(allGrades.map(grade => grade.subject))].sort();

  // Filter grades based on selected filters
  const filteredGrades = allGrades.filter(grade => {
    const matchesStudent = !selectedStudent || grade.studentId === selectedStudent;
    const matchesSubject = !selectedSubject || grade.subject === selectedSubject;
    return matchesStudent && matchesSubject;
  });

  // Get statistics for selected subject
  const subjectStats = selectedSubject ? {
    totalGrades: filteredGrades.length,
    averageScore: filteredGrades.length > 0 
      ? filteredGrades.reduce((sum, grade) => sum + (grade.score / grade.maxScore * 100), 0) / filteredGrades.length
      : 0,
    highestScore: filteredGrades.length > 0 
      ? Math.max(...filteredGrades.map(grade => grade.score / grade.maxScore * 100))
      : 0,
    lowestScore: filteredGrades.length > 0 
      ? Math.min(...filteredGrades.map(grade => grade.score / grade.maxScore * 100))
      : 0
  } : null;

  const getGradeLetter = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 90) return 'A';
    if (percentage >= 80) return 'B+';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    return 'D';
  };

  const GradeModal = ({ grade, onSave, onClose }: { 
    grade?: Grade | null; 
    onSave: (data: any) => void; 
    onClose: () => void; 
  }) => {
    const [formData, setFormData] = useState({
      studentId: selectedStudent || '',
      subject: grade?.subject || '',
      score: grade?.score?.toString() || '',
      maxScore: grade?.maxScore?.toString() || '100',
      semester: grade?.semester || '2024/2025 Ganjil'
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSave({
        ...formData,
        score: parseFloat(formData.score),
        maxScore: parseFloat(formData.maxScore),
        date: new Date().toISOString().split('T')[0],
        teacherId: user?.id || ''
      });
    };

    return (
      <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h3 className="text-xl font-bold text-gray-900">
              {grade ? 'Edit Nilai' : 'Tambah Nilai'}
            </h3>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X size={20} className="text-gray-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Siswa</label>
              <select
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">-- Pilih Siswa --</option>
                {students.map(student => (
                  <option key={student.id} value={student.id}>
                    {student.name} - {student.className}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Mata Pelajaran</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">-- Pilih Mata Pelajaran --</option>
                {subjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nilai</label>
                <input
                  type="number"
                  min="0"
                  max={formData.maxScore}
                  step="0.1"
                  value={formData.score}
                  onChange={(e) => setFormData({ ...formData, score: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Contoh: 87.5"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nilai Max</label>
                <input
                  type="number"
                  min="1"
                  value={formData.maxScore}
                  onChange={(e) => setFormData({ ...formData, maxScore: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Semester</label>
              <select
                value={formData.semester}
                onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="2024/2025 Ganjil">2024/2025 Ganjil</option>
                <option value="2024/2025 Genap">2024/2025 Genap</option>
              </select>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-xl hover:bg-blue-700 flex items-center justify-center"
              >
                <Save className="w-4 h-4 mr-2" />
                Simpan
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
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
            <h1 className="text-2xl font-bold text-gray-900">Kelola Nilai Siswa</h1>
            <p className="text-gray-600">Manajemen nilai mata pelajaran dalam bentuk tabel</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Tambah Nilai
        </button>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Student Filter */}
          <div className="flex items-center gap-4">
            <User className="text-gray-400" size={20} />
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Filter berdasarkan siswa"
            >
              <option value="">-- Semua Siswa --</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>
                  {student.name} - {student.className}
                </option>
              ))}
            </select>
          </div>

          {/* Subject Filter */}
          <div className="flex items-center gap-4">
            <Filter className="text-gray-400" size={20} />
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Filter berdasarkan mata pelajaran"
            >
              <option value="">-- Semua Mata Pelajaran --</option>
              {availableSubjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Clear Filters */}
        {(selectedStudent || selectedSubject) && (
          <div className="mt-4 flex justify-end">
            <button
              onClick={() => {
                setSelectedStudent('');
                setSelectedSubject('');
              }}
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>

      {/* Subject Statistics */}
      {selectedSubject && subjectStats && (
        <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
          <div className="flex items-center mb-6">
            <BookOpen className="w-6 h-6 text-blue-600 mr-3" />
            <h3 className="text-xl font-bold text-gray-900">Statistik {selectedSubject}</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-100">
              <div className="text-2xl font-bold text-blue-600 mb-1">{subjectStats.totalGrades}</div>
              <div className="text-sm text-blue-700 font-medium">Total Nilai</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-xl border border-green-100">
              <div className="text-2xl font-bold text-green-600 mb-1">{subjectStats.averageScore.toFixed(1)}%</div>
              <div className="text-sm text-green-700 font-medium">Rata-rata</div>
            </div>
            <div className="text-center p-4 bg-emerald-50 rounded-xl border border-emerald-100">
              <div className="text-2xl font-bold text-emerald-600 mb-1">{subjectStats.highestScore.toFixed(1)}%</div>
              <div className="text-sm text-emerald-700 font-medium">Nilai Tertinggi</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-xl border border-orange-100">
              <div className="text-2xl font-bold text-orange-600 mb-1">{subjectStats.lowestScore.toFixed(1)}%</div>
              <div className="text-sm text-orange-700 font-medium">Nilai Terendah</div>
            </div>
          </div>
        </div>
      )}

      {/* Grades Table */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Siswa</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Mata Pelajaran</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-900">Nilai</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-900">Grade</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Semester</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Tanggal</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-900">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredGrades.map((grade, index) => (
                <tr key={`${grade.studentId}-${grade.id}`} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                  <td className="py-4 px-6">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-blue-600 font-bold text-xs">
                          {grade.studentName.charAt(0)}
                        </span>
                      </div>
                      <span className="font-semibold text-gray-900">{grade.studentName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center">
                      <BookOpen className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-gray-900">{grade.subject}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="font-bold text-lg text-blue-600">
                      {grade.score.toFixed(2)}/{grade.maxScore.toFixed(2)}
                    </span>
                    <div className="text-xs text-gray-500">
                      {((grade.score / grade.maxScore) * 100).toFixed(2)}%
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      getGradeLetter(grade.score, grade.maxScore) === 'A' ? 'bg-green-100 text-green-800' :
                      getGradeLetter(grade.score, grade.maxScore) === 'B+' || getGradeLetter(grade.score, grade.maxScore) === 'B' ? 'bg-blue-100 text-blue-800' :
                      getGradeLetter(grade.score, grade.maxScore) === 'C' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {getGradeLetter(grade.score, grade.maxScore)}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-700">{grade.semester}</td>
                  <td className="py-4 px-6 text-gray-600 text-sm">
                    {new Date(grade.date).toLocaleDateString('id-ID')}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => setEditingGrade(grade)}
                        className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                        title="Edit Nilai"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Hapus nilai ${grade.subject} untuk ${grade.studentName}?`)) {
                            deleteGrade(grade.studentId, grade.id);
                          }
                        }}
                        className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                        title="Hapus Nilai"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredGrades.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-gray-500">
                {selectedSubject || selectedStudent 
                  ? 'Tidak ada data nilai untuk filter yang dipilih' 
                  : 'Belum ada data nilai'
                }
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showAddModal && (
        <GradeModal
          onSave={(data) => {
            addGrade(data.studentId, data);
            setShowAddModal(false);
          }}
          onClose={() => setShowAddModal(false)}
        />
      )}

      {editingGrade && (
        <GradeModal
          grade={editingGrade}
          onSave={(data) => {
            updateGrade(editingGrade.studentId, editingGrade.id, data);
            setEditingGrade(null);
          }}
          onClose={() => setEditingGrade(null)}
        />
      )}
    </div>
  );
}