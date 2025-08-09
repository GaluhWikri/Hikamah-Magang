import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  Users,
  GraduationCap,
  Calendar,
  Filter,
  X,
  User,
  BookOpen,
  Award,
  Mail,
  Phone
} from 'lucide-react';
import { useHomeroomData, HomeroomTeacher } from '../contexts/HomeroomDataContext';
import { useTeacherData } from '../contexts/TeacherDataContext';
import { useAdminStudentData } from '../contexts/AdminStudentDataContext';

interface HomeroomFormData {
  teacherId: string;
  teacherName: string;
  className: string;
  academicYear: string;
  studentCount: number;
  assignedDate: string;
  status: 'active' | 'inactive';
}

export function HomeroomManagementPage() {
  const { homeroomTeachers, isLoading, addHomeroomTeacher, updateHomeroomTeacher, deleteHomeroomTeacher } = useHomeroomData();
  const { teachers } = useTeacherData();
  const { students } = useAdminStudentData();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const [filterClass, setFilterClass] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [editingHomeroom, setEditingHomeroom] = useState<HomeroomTeacher | null>(null);
  const [viewingHomeroom, setViewingHomeroom] = useState<HomeroomTeacher | null>(null);
  const [formData, setFormData] = useState<HomeroomFormData>({
    teacherId: '',
    teacherName: '',
    className: '',
    academicYear: '2023/2024',
    studentCount: 0,
    assignedDate: '',
    status: 'active'
  });

  const availableClasses = [
    'Kelas 1 Aliyah', 'Kelas 2 Aliyah', 'Kelas 3 Aliyah'
  ];

  const availableTeachers = teachers.filter(teacher => 
    teacher.status === 'active' && 
    !homeroomTeachers.some(ht => ht.teacherId === teacher.id && ht.status === 'active' && ht.id !== editingHomeroom?.id)
  );

  const filteredHomeroomTeachers = homeroomTeachers.filter(homeroom => {
    const matchesSearch = homeroom.teacherName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         homeroom.className.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || homeroom.status === filterStatus;
    const matchesClass = filterClass === 'all' || homeroom.className === filterClass;
    return matchesSearch && matchesStatus && matchesClass;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedTeacher = teachers.find(t => t.id === formData.teacherId);
    if (!selectedTeacher) return;

    const homeroomData = {
      ...formData,
      teacherName: selectedTeacher.name,
      studentCount: students.filter(s => s.className === formData.className && s.status === 'active').length
    };
    
    if (editingHomeroom) {
      updateHomeroomTeacher(editingHomeroom.id, homeroomData);
    } else {
      addHomeroomTeacher(homeroomData);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      teacherId: '',
      teacherName: '',
      className: '',
      academicYear: '2023/2024',
      studentCount: 0,
      assignedDate: '',
      status: 'active'
    });
    setEditingHomeroom(null);
    setShowModal(false);
  };

  const handleView = (homeroom: HomeroomTeacher) => {
    setViewingHomeroom(homeroom);
  };

  const handleEdit = (homeroom: HomeroomTeacher) => {
    setEditingHomeroom(homeroom);
    setFormData({
      teacherId: homeroom.teacherId,
      teacherName: homeroom.teacherName,
      className: homeroom.className,
      academicYear: homeroom.academicYear,
      studentCount: homeroom.studentCount,
      assignedDate: homeroom.assignedDate,
      status: homeroom.status
    });
    setShowModal(true);
  };

  const handleDelete = (homeroom: HomeroomTeacher) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus penugasan wali kelas ${homeroom.teacherName} untuk ${homeroom.className}?`)) {
      deleteHomeroomTeacher(homeroom.id);
    }
  };

  const handleTeacherChange = (teacherId: string) => {
    const selectedTeacher = teachers.find(t => t.id === teacherId);
    setFormData(prev => ({
      ...prev,
      teacherId,
      teacherName: selectedTeacher?.name || ''
    }));
  };

  const handleClassChange = (className: string) => {
    const studentCount = students.filter(s => s.className === className && s.status === 'active').length;
    setFormData(prev => ({
      ...prev,
      className,
      studentCount
    }));
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">Memuat data wali kelas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manajemen Wali Kelas</h1>
          <p className="text-gray-600 mt-2">Kelola penugasan wali kelas untuk setiap kelas</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="mt-4 sm:mt-0 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Tambah Wali Kelas</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Wali Kelas Aktif</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {homeroomTeachers.filter(h => h.status === 'active').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Kelas</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {availableClasses.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Rata-rata Siswa per Kelas</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {homeroomTeachers.length > 0 
                  ? Math.round(homeroomTeachers.reduce((sum, h) => sum + h.studentCount, 0) / homeroomTeachers.length)
                  : 0
                }
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Cari berdasarkan nama guru atau kelas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Class Filter */}
          <div className="flex items-center space-x-2">
            <GraduationCap className="w-5 h-5 text-gray-400" />
            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Semua Kelas</option>
              {availableClasses.map(className => (
                <option key={className} value={className}>{className}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as 'all' | 'active' | 'inactive')}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Semua Status</option>
              <option value="active">Aktif</option>
              <option value="inactive">Tidak Aktif</option>
            </select>
          </div>
        </div>
      </div>

      {/* Homeroom Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Wali Kelas
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Kelas
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Jumlah Siswa
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tahun Ajaran
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredHomeroomTeachers.map((homeroom) => (
                <tr key={homeroom.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold">
                          {homeroom.teacherName.split(' ').map(n => n[0]).join('').substring(0, 2)}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{homeroom.teacherName}</div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          Ditugaskan: {new Date(homeroom.assignedDate).toLocaleDateString('id-ID')}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <GraduationCap className="w-5 h-5 text-blue-600 mr-2" />
                      <span className="text-sm font-medium text-gray-900">{homeroom.className}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Users className="w-5 h-5 text-green-600 mr-2" />
                      <span className="text-sm font-medium text-gray-900">{homeroom.studentCount} siswa</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      <BookOpen className="w-3 h-3 mr-1" />
                      {homeroom.academicYear}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      homeroom.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {homeroom.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleView(homeroom)}
                        className="text-green-600 hover:text-green-900 p-1 rounded"
                        title="Lihat Detail"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleEdit(homeroom)}
                        className="text-blue-600 hover:text-blue-900 p-1 rounded"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(homeroom)}
                        className="text-red-600 hover:text-red-900 p-1 rounded"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredHomeroomTeachers.length === 0 && (
          <div className="text-center py-12">
            <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Tidak ada data wali kelas yang ditemukan</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  {editingHomeroom ? 'Edit Wali Kelas' : 'Tambah Wali Kelas Baru'}
                </h3>
                <button
                  onClick={resetForm}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pilih Guru
                  </label>
                  <select
                    required
                    value={formData.teacherId}
                    onChange={(e) => handleTeacherChange(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Pilih Guru</option>
                    {availableTeachers.map(teacher => (
                      <option key={teacher.id} value={teacher.id}>
                        {teacher.name} - {teacher.subjects.join(', ')}
                      </option>
                    ))}
                    {editingHomeroom && (
                      <option value={editingHomeroom.teacherId}>
                        {editingHomeroom.teacherName} (Current)
                      </option>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Kelas
                  </label>
                  <select
                    required
                    value={formData.className}
                    onChange={(e) => handleClassChange(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Pilih Kelas</option>
                    {availableClasses.map(className => (
                      <option key={className} value={className}>{className}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tahun Ajaran
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.academicYear}
                    onChange={(e) => setFormData(prev => ({ ...prev, academicYear: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Contoh: 2023/2024"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tanggal Penugasan
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.assignedDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, assignedDate: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as 'active' | 'inactive' }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="active">Aktif</option>
                    <option value="inactive">Tidak Aktif</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Jumlah Siswa (Otomatis)
                  </label>
                  <input
                    type="number"
                    value={formData.studentCount}
                    readOnly
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 text-gray-600"
                  />
                </div>
              </div>

              {formData.className && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center">
                    <Award className="w-5 h-5 text-blue-600 mr-2" />
                    <span className="text-sm font-medium text-blue-900">
                      Informasi Kelas
                    </span>
                  </div>
                  <p className="text-sm text-blue-700 mt-2">
                    Kelas {formData.className} saat ini memiliki {formData.studentCount} siswa aktif.
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingHomeroom ? 'Simpan Perubahan' : 'Tambah Wali Kelas'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail View Modal */}
      {viewingHomeroom && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  Detail Wali Kelas
                </h3>
                <button
                  onClick={() => setViewingHomeroom(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Homeroom Profile */}
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">
                    {viewingHomeroom.teacherName.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900">{viewingHomeroom.teacherName}</h4>
                  <p className="text-gray-600">Wali Kelas {viewingHomeroom.className}</p>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    viewingHomeroom.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {viewingHomeroom.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                  </span>
                </div>
              </div>

              {/* Class Information */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h5 className="font-medium text-gray-900 mb-3">Informasi Kelas</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <GraduationCap className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-sm text-blue-600">Kelas</p>
                      <p className="font-medium text-gray-900">{viewingHomeroom.className}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-sm text-green-600">Jumlah Siswa</p>
                      <p className="font-medium text-gray-900">{viewingHomeroom.studentCount} siswa</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-sm text-purple-600">Tahun Ajaran</p>
                      <p className="font-medium text-gray-900">{viewingHomeroom.academicYear}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-orange-600" />
                    <div>
                      <p className="text-sm text-orange-600">Tanggal Penugasan</p>
                      <p className="font-medium text-gray-900">
                        {new Date(viewingHomeroom.assignedDate).toLocaleDateString('id-ID')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Students List */}
              <div className="bg-green-50 p-4 rounded-lg">
                <h5 className="font-medium text-gray-900 mb-3">Daftar Siswa</h5>
                <div className="max-h-40 overflow-y-auto space-y-2">
                  {students
                    .filter(student => student.className === viewingHomeroom.className && student.status === 'active')
                    .map((student, index) => (
                      <div key={student.id} className="flex items-center justify-between p-2 bg-white rounded-lg border">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                            <span className="text-white font-semibold text-xs">
                              {student.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{student.name}</p>
                            <p className="text-xs text-gray-500">NIS: {student.nis}</p>
                          </div>
                        </div>
                        <span className="text-xs text-gray-500">#{index + 1}</span>
                      </div>
                    ))
                  }
                </div>
              </div>

              {/* Teacher Details */}
              {(() => {
                const teacherDetails = teachers.find(t => t.id === viewingHomeroom.teacherId);
                return teacherDetails ? (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h5 className="font-medium text-gray-900 mb-3">Detail Guru</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-500">Email</p>
                          <p className="font-medium text-gray-900">{teacherDetails.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-500">Telepon</p>
                          <p className="font-medium text-gray-900">{teacherDetails.phone}</p>
                        </div>
                      </div>
                      <div className="md:col-span-2">
                        <p className="text-sm text-gray-500 mb-2">Mata Pelajaran yang Diajar</p>
                        <div className="flex flex-wrap gap-1">
                          {teacherDetails.subjects.map((subject, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                            >
                              {subject}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null;
              })()}

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setViewingHomeroom(null)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Tutup
                </button>
                <button
                  onClick={() => {
                    handleEdit(viewingHomeroom);
                    setViewingHomeroom(null);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit Data</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}