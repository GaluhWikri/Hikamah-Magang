import React, { useState } from 'react';
import { ArrowLeft, Plus, Edit, Trash2, Save, X, User, BookOpen } from 'lucide-react';
import { useStudentData } from '../../../contexts/StudentDataContext';
import { useAuth } from '../../../contexts/AuthContext';
import type { HafalanProgress } from '../../../contexts/StudentDataContext';

export function HafalanManagementPage() {
  const { students, updateHafalan, updateHafalanById, deleteHafalan } = useStudentData();
  const { user } = useAuth();
  const [selectedStudent, setSelectedStudent] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingHafalan, setEditingHafalan] = useState<HafalanProgress & { studentId: string } | null>(null);

  const surahs = [
    'Al-Fatihah', 'Al-Baqarah', 'Ali Imran', 'An-Nisa', 'Al-Maidah', 'Al-Anam',
    'Al-Araf', 'Al-Anfal', 'At-Taubah', 'Yunus', 'Hud', 'Yusuf', 'Ar-Rad',
    'Ibrahim', 'Al-Hijr', 'An-Nahl', 'Al-Isra', 'Al-Kahf', 'Maryam', 'Taha',
    'Al-Anbiya', 'Al-Hajj', 'Al-Mukminun', 'An-Nur', 'Al-Furqan', 'Ash-Shuara',
    'An-Naml', 'Al-Qasas', 'Al-Ankabut', 'Ar-Rum'
  ];

  const statusOptions = [
    { value: 'lancar', label: 'Lancar', color: 'green' },
    { value: 'mengulang', label: 'Mengulang', color: 'yellow' },
    { value: 'baru_disetor', label: 'Baru Disetor', color: 'blue' },
    { value: 'menunggu', label: 'Menunggu', color: 'purple' }
  ];

  const selectedStudentData = students.find(s => s.id === selectedStudent);
  const allHafalan = students.flatMap(student => 
    student.hafalanProgress.map(hafalan => ({ ...hafalan, studentName: student.name, studentId: student.id }))
  );

  const HafalanModal = ({ hafalan, onSave, onClose }: { 
    hafalan?: (HafalanProgress & { studentId: string }) | null; 
    onSave: (data: any) => void; 
    onClose: () => void; 
  }) => {
    const [formData, setFormData] = useState({
      studentId: selectedStudent || hafalan?.studentId || '',
      surah: hafalan?.surah || '',
      juz: hafalan?.juz?.toString() || '',
      ayahRange: hafalan?.ayahRange || '',
      status: hafalan?.status || 'baru_disetor',
      notes: hafalan?.notes || ''
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSave({
        ...formData,
        juz: parseInt(formData.juz),
        date: new Date().toISOString().split('T')[0],
        teacherId: user?.id || ''
      });
    };

    return (
      <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h3 className="text-xl font-bold text-gray-900">
              {hafalan ? 'Edit Hafalan' : 'Tambah Hafalan'}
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
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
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

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Surah</label>
                <select
                  value={formData.surah}
                  onChange={(e) => setFormData({ ...formData, surah: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                >
                  <option value="">-- Pilih Surah --</option>
                  {surahs.map(surah => (
                    <option key={surah} value={surah}>{surah}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Juz</label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={formData.juz}
                  onChange={(e) => setFormData({ ...formData, juz: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Range Ayat/Halaman</label>
              <input
                type="text"
                value={formData.ayahRange}
                onChange={(e) => setFormData({ ...formData, ayahRange: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Contoh: Ayat 1-20 atau Halaman 1-5"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Status Hafalan</label>
              <div className="grid grid-cols-2 gap-3">
                {statusOptions.map(option => (
                  <label key={option.value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value={option.value}
                      checked={formData.status === option.value}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                      className="sr-only"
                    />
                    <div className={`p-3 rounded-xl border-2 text-center transition-all duration-200 ${
                      formData.status === option.value
                        ? `border-${option.color}-500 bg-${option.color}-50 text-${option.color}-700`
                        : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                    }`}>
                      <p className="text-sm font-medium">{option.label}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Catatan</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                placeholder="Tambahkan catatan..."
              />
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
                className="flex-1 bg-green-600 text-white px-4 py-3 rounded-xl hover:bg-green-700 flex items-center justify-center"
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
            <h1 className="text-2xl font-bold text-gray-900">Kelola Hafalan Al-Quran</h1>
            <p className="text-gray-600">Manajemen progress hafalan siswa dalam bentuk tabel</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Tambah Hafalan
        </button>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
        <div className="flex items-center gap-4">
          <User className="text-gray-400" size={20} />
          <select
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">-- Semua Siswa --</option>
            {students.map(student => (
              <option key={student.id} value={student.id}>
                {student.name} - {student.className}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Hafalan Table */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Siswa</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Surah</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-900">Juz</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Range</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-900">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Catatan</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Tanggal</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-900">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {(selectedStudent ? selectedStudentData?.hafalanProgress.map(hafalan => ({
                ...hafalan, 
                studentName: selectedStudentData.name, 
                studentId: selectedStudentData.id
              })) || [] : allHafalan).map((hafalan, index) => (
                <tr key={`${hafalan.studentId}-${hafalan.id}`} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                  <td className="py-4 px-6">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-green-600 font-bold text-xs">
                          {hafalan.studentName.charAt(0)}
                        </span>
                      </div>
                      <span className="font-semibold text-gray-900">{hafalan.studentName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center">
                      <BookOpen className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-gray-900">{hafalan.surah}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="font-bold text-lg text-green-600">{hafalan.juz}</span>
                  </td>
                  <td className="py-4 px-6 text-gray-700">{hafalan.ayahRange}</td>
                  <td className="py-4 px-6 text-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      hafalan.status === 'lancar' ? 'bg-green-100 text-green-800' :
                      hafalan.status === 'mengulang' ? 'bg-yellow-100 text-yellow-800' :
                      hafalan.status === 'baru_disetor' ? 'bg-blue-100 text-blue-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {hafalan.status === 'lancar' ? 'Lancar' :
                       hafalan.status === 'mengulang' ? 'Mengulang' :
                       hafalan.status === 'baru_disetor' ? 'Baru Disetor' : 'Menunggu'}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="max-w-xs">
                      <p className="text-sm text-gray-600 truncate" title={hafalan.notes}>
                        {hafalan.notes || '-'}
                      </p>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600 text-sm">
                    {new Date(hafalan.date).toLocaleDateString('id-ID')}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => setEditingHafalan({ ...hafalan, studentId: hafalan.studentId })}
                        className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                        title="Edit Hafalan"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Hapus hafalan ${hafalan.surah} untuk ${hafalan.studentName}?`)) {
                            deleteHafalan(hafalan.studentId, hafalan.id);
                          }
                        }}
                        className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                        title="Hapus Hafalan"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {(selectedStudent ? selectedStudentData?.hafalanProgress.length === 0 : allHafalan.length === 0) && (
            <div className="text-center py-12">
              <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-gray-500">Belum ada data hafalan</p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showAddModal && (
        <HafalanModal
          onSave={(data) => {
            updateHafalan(data.studentId, data);
            setShowAddModal(false);
          }}
          onClose={() => setShowAddModal(false)}
        />
      )}

      {editingHafalan && (
        <HafalanModal
          hafalan={editingHafalan}
          onSave={(data) => {
            updateHafalanById(editingHafalan.studentId, editingHafalan.id, data);
            setEditingHafalan(null);
          }}
          onClose={() => setEditingHafalan(null)}
        />
      )}
    </div>
  );
}