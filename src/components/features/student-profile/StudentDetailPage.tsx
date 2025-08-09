import React, { useState } from 'react';
import { 
  ArrowLeft,
  User,
  Award,
  BookOpen,
  Mail,
  Phone,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle,
  Clock,
  AlertCircle,
  RotateCcw,
  Edit
} from 'lucide-react';
import { useAdminStudentData, AdminStudent } from '../../../contexts/AdminStudentDataContext';

interface StudentDetailPageProps {
  studentId: string;
  onBack: () => void;
  onEdit: (student: AdminStudent) => void;
}

export function StudentDetailPage({ studentId, onBack, onEdit }: StudentDetailPageProps) {
  const { students } = useAdminStudentData();
  const [activeTab, setActiveTab] = useState<'profile' | 'grades' | 'hafalan'>('profile');
  
  const student = students.find(s => s.id === studentId);

  if (!student) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Siswa Tidak Ditemukan</h2>
          <button
            onClick={onBack}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header with Back Button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
            title="Kembali ke Manajemen Siswa"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Detail Siswa</h1>
            <p className="text-gray-600">Informasi lengkap dan progress akademik siswa</p>
          </div>
        </div>
        <button
          onClick={() => onEdit(student)}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Edit className="w-4 h-4 mr-2" />
          Edit Data
        </button>
      </div>

      {/* Student Header Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-2xl">
              {student.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
            </span>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900">{student.name}</h2>
            <p className="text-gray-600 text-lg">NIS: {student.nis}</p>
            <p className="text-gray-600">Kelas: {student.className}</p>
            <div className="mt-2">
              <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                student.status === 'active' 
                  ? 'bg-green-100 text-green-800'
                  : student.status === 'graduated'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {student.status === 'active' ? 'Aktif' : 
                 student.status === 'graduated' ? 'Lulus' : 'Tidak Aktif'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('profile')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'profile'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <User className="w-4 h-4 inline mr-2" />
              Profile
            </button>
            <button
              onClick={() => setActiveTab('grades')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'grades'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Award className="w-4 h-4 inline mr-2" />
              Nilai
            </button>
            <button
              onClick={() => setActiveTab('hafalan')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'hafalan'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <BookOpen className="w-4 h-4 inline mr-2" />
              Hafalan
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'profile' && (
            <div className="overflow-hidden">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Informasi Profile Siswa</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 w-1/3">Nama Lengkap</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.name}</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">NIS</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.nis}</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Kelas</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.className}</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Wali Kelas</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.homeroomTeacher || '-'}</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Tanggal Lahir</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(student.birthDate).toLocaleDateString('id-ID')}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Tanggal Masuk</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(student.enrollmentDate).toLocaleDateString('id-ID')}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Alamat</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{student.address}</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Nama Orang Tua/Wali</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.parentName}</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Telepon Orang Tua/Wali</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.parentPhone}</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Email Orang Tua/Wali</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.parentEmail}</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Status</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          student.status === 'active' 
                            ? 'bg-green-100 text-green-800'
                            : student.status === 'graduated'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {student.status === 'active' ? 'Aktif' : 
                           student.status === 'graduated' ? 'Lulus' : 'Tidak Aktif'}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">Mata Pelajaran</td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        <div className="flex flex-wrap gap-1">
                          {student.subjects.map((subject, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                            >
                              {subject}
                            </span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'grades' && (
            <div className="overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Nilai Mata Pelajaran</h3>
                {student.grades && student.grades.length > 0 && (
                  <span className="text-sm text-gray-600">
                    Rata-rata: {(student.grades.reduce((sum, grade) => sum + (grade.score / grade.maxScore * 100), 0) / student.grades.length).toFixed(2)}%
                  </span>
                )}
              </div>
              {student.grades && student.grades.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Mata Pelajaran
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Nilai
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Grade
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Persentase
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Semester
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Tanggal
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {student.grades.map((grade) => {
                        const percentage = ((grade.score / grade.maxScore) * 100);
                        const getGradeLetter = (score: number) => {
                          if (score >= 90) return 'A';
                          if (score >= 80) return 'B';
                          if (score >= 70) return 'C';
                          return 'D';
                        };
                        const getGradeColor = (score: number) => {
                          if (score >= 90) return 'text-green-600 bg-green-100';
                          if (score >= 80) return 'text-blue-600 bg-blue-100';
                          if (score >= 70) return 'text-yellow-600 bg-yellow-100';
                          return 'text-red-600 bg-red-100';
                        };

                        return (
                          <tr key={grade.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {grade.subject}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {grade.score.toFixed(2)}/{grade.maxScore.toFixed(2)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getGradeColor(percentage)}`}>
                                {getGradeLetter(percentage)}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {percentage.toFixed(2)}%
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {grade.semester}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {new Date(grade.date).toLocaleDateString('id-ID')}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="px-6 py-8 text-center text-gray-500">
                  Belum ada data nilai
                </div>
              )}
            </div>
          )}

          {activeTab === 'hafalan' && (
            <div className="overflow-hidden">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Progress Hafalan Al-Quran</h3>
              {student.hafalanProgress && student.hafalanProgress.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Surah
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Juz
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Ayat
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Catatan
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Tanggal
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {student.hafalanProgress.map((hafalan) => {
                        const getStatusIcon = (status: string) => {
                          switch (status) {
                            case 'lancar': return <CheckCircle className="w-4 h-4 text-green-600" />;
                            case 'mengulang': return <RotateCcw className="w-4 h-4 text-yellow-600" />;
                            case 'baru_disetor': return <Clock className="w-4 h-4 text-blue-600" />;
                            case 'menunggu': return <AlertCircle className="w-4 h-4 text-gray-600" />;
                            default: return <BookOpen className="w-4 h-4 text-gray-600" />;
                          }
                        };
                        
                        const getStatusColor = (status: string) => {
                          switch (status) {
                            case 'lancar': return 'bg-green-100 text-green-800';
                            case 'mengulang': return 'bg-yellow-100 text-yellow-800';
                            case 'baru_disetor': return 'bg-blue-100 text-blue-800';
                            case 'menunggu': return 'bg-gray-100 text-gray-800';
                            default: return 'bg-gray-100 text-gray-800';
                          }
                        };
                        
                        const getStatusText = (status: string) => {
                          switch (status) {
                            case 'lancar': return 'Lancar';
                            case 'mengulang': return 'Mengulang';
                            case 'baru_disetor': return 'Baru Disetor';
                            case 'menunggu': return 'Menunggu';
                            default: return status;
                          }
                        };

                        return (
                          <tr key={hafalan.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {hafalan.surah}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              Juz {hafalan.juz}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {hafalan.ayahRange}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(hafalan.status)}`}>
                                {getStatusIcon(hafalan.status)}
                                <span className="ml-1">{getStatusText(hafalan.status)}</span>
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">
                              {hafalan.notes || '-'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {new Date(hafalan.date).toLocaleDateString('id-ID')}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="px-6 py-8 text-center text-gray-500">
                  Belum ada data hafalan
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
