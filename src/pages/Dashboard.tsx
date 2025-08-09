import React from 'react';
import { Clock, CheckCircle, BookOpen, TrendingUp, ArrowRight, Calendar, Award } from 'lucide-react';
import { useStudentData } from '../contexts/StudentDataContext';
import { useAuth } from '../contexts/AuthContext';

interface DashboardProps {
  onNavigateToPayment: () => void;
}

export function Dashboard({ onNavigateToPayment }: DashboardProps) {
  const { getStudentByParentEmail } = useStudentData();
  const { user } = useAuth();
  
  const sisaTagihan = 13300000;
  const totalTerbayar = 0;
  
  // Get student data based on parent email
  const studentData = user?.email ? getStudentByParentEmail(user.email) : undefined;
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="bg-gradient-to-br from-teal-600 via-teal-700 to-teal-800 rounded-3xl p-8 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center mb-4">
              <Calendar size={20} className="mr-2 text-teal-200" />
              <span className="text-teal-200 font-medium text-sm">
                {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>
            <h1 className="text-3xl xl:text-4xl font-bold mb-3">Selamat Datang</h1>
            <p className="text-teal-100 text-base xl:text-lg font-medium mb-6">Portal informasi lengkap untuk memantau perkembangan santri</p>
            <div className="flex items-center text-teal-200">
              <Award size={18} className="mr-2" />
              <span className="text-sm font-medium">Tahun Ajaran 2024/2025</span>
            </div>
          </div>
          <div className="hidden lg:block ml-6">
            <div className="w-24 h-24 xl:w-32 xl:h-32 bg-white bg-opacity-15 rounded-3xl flex items-center justify-center backdrop-blur-sm">
              <BookOpen size={40} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Payment Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl shadow-xl p-6 border border-orange-100 hover:shadow-2xl transition-all duration-300">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4">
              <Clock className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Sisa Tagihan</h3>
            <p className="text-3xl font-bold text-orange-600 mb-4">
              {formatCurrency(sisaTagihan)}
            </p>
            <button
              onClick={onNavigateToPayment}
              className="w-full inline-flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl text-sm"
            >
              Bayar Sekarang
              <ArrowRight size={16} className="ml-2" />
            </button>
          </div>
        </div>

        {/* Additional Quick Stats */}
        <div className="bg-white rounded-3xl shadow-xl p-6 border border-teal-100 hover:shadow-2xl transition-all duration-300">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Terbayar</h3>
            <p className="text-3xl font-bold text-teal-600 mb-4">
              {formatCurrency(totalTerbayar)}
            </p>
            <div className="text-xs text-gray-500 bg-gray-50 rounded-lg py-2 px-3">
              Status: Cicilan Berlangsung
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 border border-blue-100 hover:shadow-2xl transition-all duration-300">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Rata-rata Nilai</h3>
            <p className="text-3xl font-bold text-blue-600 mb-4">88.8</p>
            <div className="text-xs text-gray-500 bg-gray-50 rounded-lg py-2 px-3">
              Grade: B+ (Baik)
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 border border-green-100 hover:shadow-2xl transition-all duration-300">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Hafalan</h3>
            <p className="text-3xl font-bold text-green-600 mb-4">3 Juz</p>
            <div className="text-xs text-gray-500 bg-gray-50 rounded-lg py-2 px-3">
              Progress: 10% dari 30 Juz
            </div>
          </div>
        </div>
      </div>



      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Hafalan Progress - Takes 2 columns on desktop */}
        <div className="xl:col-span-2 bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Progres Hafalan Terbaru</h3>
              <p className="text-gray-600">Update perkembangan hafalan Al-Quran</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {studentData?.hafalanProgress.slice(0, 4).map((hafalan) => {
              const colorMap = {
                lancar: { bg: 'bg-green-50', border: 'border-green-100', dot: 'bg-green-500', badge: 'bg-green-100 text-green-800', label: 'Lancar' },
                mengulang: { bg: 'bg-yellow-50', border: 'border-yellow-100', dot: 'bg-yellow-500', badge: 'bg-yellow-100 text-yellow-800', label: 'Mengulang' },
                baru_disetor: { bg: 'bg-blue-50', border: 'border-blue-100', dot: 'bg-blue-500', badge: 'bg-blue-100 text-blue-800', label: 'Baru Disetor' },
                menunggu: { bg: 'bg-purple-50', border: 'border-purple-100', dot: 'bg-purple-500', badge: 'bg-purple-100 text-purple-800', label: 'Menunggu' }
              };
              const colors = colorMap[hafalan.status];
              
              return (
                <div key={hafalan.id} className={`flex items-center justify-between p-4 ${colors.bg} rounded-2xl ${colors.border}`}>
                  <div className="flex items-center">
                    <div className={`w-3 h-3 ${colors.dot} rounded-full mr-4`}></div>
                    <div>
                      <span className="text-base text-gray-800 font-semibold">{hafalan.surah}</span>
                      <p className="text-sm text-gray-600">Juz {hafalan.juz} • {hafalan.ayahRange}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 ${colors.badge} rounded-xl text-xs font-bold`}>
                    {colors.label}
                  </span>
                </div>
              );
            }) || (
              <div className="col-span-2 text-center py-8">
                <p className="text-gray-500">Belum ada data hafalan</p>
              </div>
            )}
          </div>
        </div>

        {/* Academic Grades - Takes 1 column */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Nilai Akademik</h3>
              <p className="text-gray-600">Semester ini</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <TrendingUp className="h-7 w-7 text-white" />
            </div>
          </div>
          <div className="space-y-4">
            {studentData?.grades.slice(0, 5).map((grade) => {
              const getGradeLetter = (score: number, maxScore: number) => {
                const percentage = (score / maxScore) * 100;
                if (percentage >= 90) return 'A';
                if (percentage >= 80) return 'B+';
                if (percentage >= 70) return 'B';
                if (percentage >= 60) return 'C';
                return 'D';
              };

              const getSubjectAbbr = (subject: string) => {
                const abbr = {
                  'Fiqih': 'FQ', 'Tafsir': 'TF', 'Hadits': 'HD', 
                  'Bahasa Arab': 'AR', 'Akhlak': 'AK', 'Aqidah': 'AQ',
                  'Sejarah Islam': 'SI', 'Tajwid': 'TJ'
                };
                return abbr[subject as keyof typeof abbr] || subject.substring(0, 2).toUpperCase();
              };

              return (
                <div key={grade.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-teal-600 font-bold text-xs">{getSubjectAbbr(grade.subject)}</span>
                    </div>
                    <span className="text-sm text-gray-800 font-semibold">{grade.subject}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-bold text-teal-600">{grade.score.toFixed(2)}</span>
                    <p className="text-xs text-gray-500">{getGradeLetter(grade.score, grade.maxScore)}</p>
                  </div>
                </div>
              );
            }) || (
              <div className="text-center py-8">
                <p className="text-gray-500">Belum ada data nilai</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}