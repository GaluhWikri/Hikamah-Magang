import React, { useState } from 'react';
import { Save, ArrowLeft, BookOpen, User, Calendar } from 'lucide-react';
import { useStudentData } from '../../../contexts/StudentDataContext';
import { useAuth } from '../../../contexts/AuthContext';

export function HafalanEntryPage() {
  const { students, updateHafalan } = useStudentData();
  const { user } = useAuth();
  const [selectedStudent, setSelectedStudent] = useState('');
  const [surah, setSurah] = useState('');
  const [juz, setJuz] = useState('');
  const [ayahRange, setAyahRange] = useState('');
  const [status, setStatus] = useState<'lancar' | 'mengulang' | 'baru_disetor' | 'menunggu'>('baru_disetor');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent || !surah || !juz || !ayahRange) {
      setMessage('Semua field harus diisi');
      return;
    }

    setIsSubmitting(true);
    try {
      updateHafalan(selectedStudent, {
        surah,
        juz: parseInt(juz),
        ayahRange,
        status,
        date: new Date().toISOString().split('T')[0],
        teacherId: user?.id || '',
        notes
      });

      setMessage('Data hafalan berhasil disimpan!');
      setSelectedStudent('');
      setSurah('');
      setJuz('');
      setAyahRange('');
      setNotes('');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Gagal menyimpan data hafalan');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedStudentData = students.find(s => s.id === selectedStudent);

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
            <h1 className="text-2xl font-bold text-gray-900">Input Hafalan Al-Quran</h1>
            <p className="text-gray-600">Kelola progress hafalan siswa</p>
          </div>
        </div>
        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
          <BookOpen className="h-8 w-8 text-white" />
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
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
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

          {/* Surah and Juz */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <BookOpen className="inline w-4 h-4 mr-2" />
                Nama Surah
              </label>
              <select
                value={surah}
                onChange={(e) => setSurah(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              >
                <option value="">-- Pilih Surah --</option>
                {surahs.map(surahName => (
                  <option key={surahName} value={surahName}>{surahName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Juz
              </label>
              <input
                type="number"
                min="1"
                max="30"
                value={juz}
                onChange={(e) => setJuz(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Nomor Juz (1-30)"
                required
              />
            </div>
          </div>

          {/* Ayah Range */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Range Ayat/Halaman
            </label>
            <input
              type="text"
              value={ayahRange}
              onChange={(e) => setAyahRange(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Contoh: Ayat 1-20 atau Halaman 1-5"
              required
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Status Hafalan
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {statusOptions.map(option => (
                <label key={option.value} className="cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value={option.value}
                    checked={status === option.value}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="sr-only"
                  />
                  <div className={`p-4 rounded-xl border-2 text-center transition-all duration-200 ${
                    status === option.value
                      ? `border-${option.color}-500 bg-${option.color}-50 text-${option.color}-700`
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                  }`}>
                    <div className={`w-8 h-8 rounded-full mx-auto mb-2 ${
                      status === option.value ? `bg-${option.color}-500` : 'bg-gray-300'
                    }`}></div>
                    <p className="text-sm font-medium">{option.label}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Catatan (Opsional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              placeholder="Tambahkan catatan tentang progress hafalan siswa..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Menyimpan...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  Simpan Data Hafalan
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Student Hafalan History */}
      {selectedStudentData && (
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Riwayat Hafalan</h3>
          <div className="space-y-4">
            {selectedStudentData.hafalanProgress.length > 0 ? (
              selectedStudentData.hafalanProgress.map(hafalan => (
                <div key={hafalan.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-4 ${
                      hafalan.status === 'lancar' ? 'bg-green-500' :
                      hafalan.status === 'mengulang' ? 'bg-yellow-500' :
                      hafalan.status === 'baru_disetor' ? 'bg-blue-500' : 'bg-purple-500'
                    }`}></div>
                    <div>
                      <p className="font-semibold text-gray-900">{hafalan.surah}</p>
                      <p className="text-sm text-gray-600">Juz {hafalan.juz} • {hafalan.ayahRange}</p>
                      {hafalan.notes && (
                        <p className="text-xs text-gray-500 mt-1">{hafalan.notes}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      hafalan.status === 'lancar' ? 'bg-green-100 text-green-800' :
                      hafalan.status === 'mengulang' ? 'bg-yellow-100 text-yellow-800' :
                      hafalan.status === 'baru_disetor' ? 'bg-blue-100 text-blue-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {hafalan.status === 'lancar' ? 'Lancar' :
                       hafalan.status === 'mengulang' ? 'Mengulang' :
                       hafalan.status === 'baru_disetor' ? 'Baru Disetor' : 'Menunggu'}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(hafalan.date).toLocaleDateString('id-ID')}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-8">Belum ada data hafalan</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}