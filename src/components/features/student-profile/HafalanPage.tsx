import React, { useState } from 'react';
import { BookOpen, Clock, User, CheckCircle, RotateCcw, Plus } from 'lucide-react';

export function HafalanPage() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const hafalanData = [
    {
      id: 1,
      surah: 'Al-Fatihah',
      juz: 1,
      status: 'Lancar',
      lastTest: '2024-01-15',
      examiner: 'Ustadz Ahmad',
      statusColor: 'green'
    },
    {
      id: 2,
      surah: 'Al-Baqarah',
      juz: 3,
      status: 'Lancar',
      lastTest: '2024-01-12',
      examiner: 'Ustadz Muhammad',
      statusColor: 'green'
    },
    {
      id: 3,
      surah: 'Ali Imran',
      juz: 4,
      status: 'Mengulang',
      lastTest: '2024-01-10',
      examiner: 'Ustadz Abdullah',
      statusColor: 'yellow'
    },
    {
      id: 4,
      surah: 'An-Nisa',
      juz: 5,
      status: 'Baru Disetor',
      lastTest: '2024-01-08',
      examiner: 'Ustadz Yusuf',
      statusColor: 'blue'
    },
    {
      id: 5,
      surah: 'Al-Maidah',
      juz: 6,
      status: 'Mengulang',
      lastTest: '2024-01-05',
      examiner: 'Ustadz Ahmad',
      statusColor: 'yellow'
    },
    {
      id: 6,
      surah: 'Al-Anam',
      juz: 7,
      status: 'Lancar',
      lastTest: '2024-01-03',
      examiner: 'Ustadz Muhammad',
      statusColor: 'green'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Lancar':
        return <CheckCircle className="h-4 w-4" />;
      case 'Mengulang':
        return <RotateCcw className="h-4 w-4" />;
      case 'Baru Disetor':
        return <Plus className="h-4 w-4" />;
      default:
        return <BookOpen className="h-4 w-4" />;
    }
  };

  const getStatusStyle = (statusColor: string) => {
    switch (statusColor) {
      case 'green':
        return 'bg-green-100 text-green-800';
      case 'yellow':
        return 'bg-yellow-100 text-yellow-800';
      case 'blue':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredData = selectedFilter === 'all' 
    ? hafalanData 
    : hafalanData.filter(item => item.status.toLowerCase().replace(' ', '-') === selectedFilter);

  const statusCounts = {
    all: hafalanData.length,
    lancar: hafalanData.filter(item => item.status === 'Lancar').length,
    mengulang: hafalanData.filter(item => item.status === 'Mengulang').length,
    'baru-disetor': hafalanData.filter(item => item.status === 'Baru Disetor').length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Monitoring Hafalan Al-Qur'an</h1>
        <p className="text-gray-600">Pantau perkembangan hafalan Al-Qur'an santri</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center">
            <BookOpen className="h-8 w-8 text-teal-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total Hafalan</p>
              <p className="text-2xl font-bold text-gray-900">{statusCounts.all}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center">
            <CheckCircle className="h-8 w-8 text-green-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Lancar</p>
              <p className="text-2xl font-bold text-green-600">{statusCounts.lancar}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center">
            <RotateCcw className="h-8 w-8 text-yellow-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Mengulang</p>
              <p className="text-2xl font-bold text-yellow-600">{statusCounts.mengulang}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center">
            <Plus className="h-8 w-8 text-blue-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Baru Disetor</p>
              <p className="text-2xl font-bold text-blue-600">{statusCounts['baru-disetor']}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { key: 'all', label: 'Semua', count: statusCounts.all },
              { key: 'lancar', label: 'Lancar', count: statusCounts.lancar },
              { key: 'mengulang', label: 'Mengulang', count: statusCounts.mengulang },
              { key: 'baru-disetor', label: 'Baru Disetor', count: statusCounts['baru-disetor'] },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setSelectedFilter(tab.key)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  selectedFilter === tab.key
                    ? 'border-teal-500 text-teal-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </nav>
        </div>

        {/* Hafalan List */}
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
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Terakhir Diuji
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Penguji
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <BookOpen className="h-5 w-5 text-teal-500 mr-3" />
                      <span className="text-sm font-medium text-gray-900">{item.surah}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    Juz {item.juz}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyle(item.statusColor)}`}>
                      {getStatusIcon(item.status)}
                      <span className="ml-1">{item.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-gray-400 mr-2" />
                      {new Date(item.lastTest).toLocaleDateString('id-ID', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center">
                      <User className="h-4 w-4 text-gray-400 mr-2" />
                      {item.examiner}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada data hafalan</h3>
            <p className="mt-1 text-sm text-gray-500">
              Belum ada hafalan dengan filter yang dipilih.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}