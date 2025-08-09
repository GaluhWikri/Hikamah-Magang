import React from 'react';
import { 
  Users, 
  GraduationCap, 
  UserCheck, 
  BookOpen, 
  TrendingUp,
  Calendar,
  Award,
  AlertCircle
} from 'lucide-react';
import { useTeacherData } from '../contexts/TeacherDataContext';
import { useAdminStudentData } from '../contexts/AdminStudentDataContext';
import { useHomeroomData } from '../contexts/HomeroomDataContext';

interface AdminDashboardProps {
  onNavigateToTeachers: () => void;
  onNavigateToStudents: () => void;
  onNavigateToHomeroom: () => void;
}

export function AdminDashboard({ onNavigateToTeachers, onNavigateToStudents, onNavigateToHomeroom }: AdminDashboardProps) {
  const { teachers, isLoading: teachersLoading } = useTeacherData();
  const { students, isLoading: studentsLoading } = useAdminStudentData();
  const { homeroomTeachers, isLoading: homeroomLoading } = useHomeroomData();

  const activeTeachers = teachers.filter(t => t.status === 'active');
  const activeStudents = students.filter(s => s.status === 'active');
  const activeHomerooms = homeroomTeachers.filter(h => h.status === 'active');

  const stats = [
    {
      title: 'Total Guru',
      value: teachersLoading ? '...' : activeTeachers.length.toString(),
      icon: Users,
      color: 'bg-blue-500',
      onClick: onNavigateToTeachers
    },
    {
      title: 'Total Siswa',
      value: studentsLoading ? '...' : activeStudents.length.toString(),
      icon: GraduationCap,
      color: 'bg-green-500',
      onClick: onNavigateToStudents
    },
    {
      title: 'Wali Kelas',
      value: homeroomLoading ? '...' : activeHomerooms.length.toString(),
      icon: UserCheck,
      color: 'bg-purple-500',
      onClick: onNavigateToHomeroom
    },
    {
      title: 'Mata Pelajaran',
      value: teachersLoading ? '...' : [...new Set(teachers.flatMap(t => t.subjects))].length.toString(),
      icon: BookOpen,
      color: 'bg-orange-500',
      onClick: () => {}
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'teacher',
      message: 'Ustadz Ahmad Hidayat ditambahkan sebagai guru baru',
      time: '2 jam yang lalu',
      icon: Users
    },
    {
      id: 2,
      type: 'student',
      message: 'Abdullah Malik mendaftar sebagai siswa baru',
      time: '4 jam yang lalu',
      icon: GraduationCap
    },
    {
      id: 3,
      type: 'homeroom',
      message: 'Ustadzah Khadijah ditunjuk sebagai wali kelas 1 Aliyah',
      time: '1 hari yang lalu',
      icon: UserCheck
    }
  ];

  const classDistribution = [
    { className: 'Kelas 1 Aliyah', studentCount: activeStudents.filter(s => s.className === 'Kelas 1 Aliyah').length },
    { className: 'Kelas 2 Aliyah', studentCount: activeStudents.filter(s => s.className === 'Kelas 2 Aliyah').length },
    { className: 'Kelas 3 Aliyah', studentCount: activeStudents.filter(s => s.className === 'Kelas 3 Aliyah').length }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Admin</h1>
        <p className="text-gray-600 mt-2">Selamat datang di panel administrasi sistem monitoring santri</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div 
              key={index}
              onClick={stat.onClick}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Aktivitas Terbaru</h3>
            <TrendingUp className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {recentActivities.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Class Distribution */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Distribusi Siswa per Kelas</h3>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {classDistribution.map((classData, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="font-medium text-gray-900">{classData.className}</span>
                </div>
                <span className="text-2xl font-bold text-gray-900">{classData.studentCount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Aksi Cepat</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={onNavigateToTeachers}
            className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-left"
          >
            <Users className="w-8 h-8 text-blue-600" />
            <div>
              <h4 className="font-semibold text-gray-900">Kelola Guru</h4>
              <p className="text-sm text-gray-600">Tambah, edit, atau hapus data guru</p>
            </div>
          </button>

          <button 
            onClick={onNavigateToStudents}
            className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-left"
          >
            <GraduationCap className="w-8 h-8 text-green-600" />
            <div>
              <h4 className="font-semibold text-gray-900">Kelola Siswa</h4>
              <p className="text-sm text-gray-600">Tambah, edit, atau hapus data siswa</p>
            </div>
          </button>

          <button 
            onClick={onNavigateToHomeroom}
            className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-left"
          >
            <UserCheck className="w-8 h-8 text-purple-600" />
            <div>
              <h4 className="font-semibold text-gray-900">Kelola Wali Kelas</h4>
              <p className="text-sm text-gray-600">Atur penugasan wali kelas</p>
            </div>
          </button>
        </div>
      </div>

      {/* System Status */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900">Status Sistem</h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-600 font-medium">Semua sistem berjalan normal</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
            <Award className="w-5 h-5 text-green-600" />
            <div>
              <p className="font-medium text-gray-900">Database</p>
              <p className="text-sm text-green-600">Terhubung</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
            <Award className="w-5 h-5 text-green-600" />
            <div>
              <p className="font-medium text-gray-900">Server</p>
              <p className="text-sm text-green-600">Online</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
            <Award className="w-5 h-5 text-green-600" />
            <div>
              <p className="font-medium text-gray-900">Backup</p>
              <p className="text-sm text-green-600">Terbaru</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}