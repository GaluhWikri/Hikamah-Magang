import React, { useState } from 'react';
import { GraduationCap, Download, Filter, TrendingUp, Award } from 'lucide-react';

export function GradesPage() {
  const [selectedSemester, setSelectedSemester] = useState('2024-1');

  const gradesData = {
    '2024-1': [
      { mataPelajaran: 'Fiqih', tugas: 88, uts: 85, uas: 90, nilaiAkhir: 88 },
      { mataPelajaran: 'Tafsir', tugas: 92, uts: 88, uas: 85, nilaiAkhir: 88 },
      { mataPelajaran: 'Hadits', tugas: 90, uts: 95, uas: 88, nilaiAkhir: 92 },
      { mataPelajaran: 'Bahasa Arab', tugas: 82, uts: 85, uas: 88, nilaiAkhir: 85 },
      { mataPelajaran: 'Akhlak', tugas: 95, uts: 92, uas: 95, nilaiAkhir: 94 },
      { mataPelajaran: 'Sejarah Islam', tugas: 88, uts: 90, uas: 85, nilaiAkhir: 87 },
      { mataPelajaran: 'Matematika', tugas: 78, uts: 82, uas: 85, nilaiAkhir: 82 },
      { mataPelajaran: 'Bahasa Indonesia', tugas: 85, uts: 88, uas: 90, nilaiAkhir: 88 },
    ],
    '2023-2': [
      { mataPelajaran: 'Fiqih', tugas: 85, uts: 88, uas: 85, nilaiAkhir: 86 },
      { mataPelajaran: 'Tafsir', tugas: 90, uts: 85, uas: 88, nilaiAkhir: 87 },
      { mataPelajaran: 'Hadits', tugas: 88, uts: 90, uas: 92, nilaiAkhir: 90 },
      { mataPelajaran: 'Bahasa Arab', tugas: 80, uts: 82, uas: 85, nilaiAkhir: 82 },
      { mataPelajaran: 'Akhlak', tugas: 92, uts: 95, uas: 90, nilaiAkhir: 92 },
      { mataPelajaran: 'Sejarah Islam', tugas: 85, uts: 88, uas: 82, nilaiAkhir: 85 },
      { mataPelajaran: 'Matematika', tugas: 75, uts: 78, uas: 82, nilaiAkhir: 78 },
      { mataPelajaran: 'Bahasa Indonesia', tugas: 82, uts: 85, uas: 88, nilaiAkhir: 85 },
    ]
  };

  const currentGrades = gradesData[selectedSemester as keyof typeof gradesData] || [];
  
  const rataRata = currentGrades.length > 0 
    ? Math.round(currentGrades.reduce((sum, grade) => sum + grade.nilaiAkhir, 0) / currentGrades.length)
    : 0;

  const nilaiTertinggi = currentGrades.length > 0 
    ? Math.max(...currentGrades.map(grade => grade.nilaiAkhir))
    : 0;

  const getGradeColor = (nilai: number) => {
    if (nilai >= 90) return 'text-green-600';
    if (nilai >= 80) return 'text-blue-600';
    if (nilai >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getGradeLabel = (nilai: number) => {
    if (nilai >= 90) return 'A';
    if (nilai >= 80) return 'B';
    if (nilai >= 70) return 'C';
    return 'D';
  };

  const handleDownloadRapor = () => {
    // Implement PDF download functionality here
    console.log('Downloading rapor for semester:', selectedSemester);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nilai Siswa</h1>
          <p className="text-gray-600">Pantau perkembangan nilai akademik siswa</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            >
              <option value="2024-1">Semester 1 - 2024/2025</option>
              <option value="2023-2">Semester 2 - 2023/2024</option>
            </select>
          </div>
          
          <button
            onClick={handleDownloadRapor}
            className="inline-flex items-center px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
          >
            <Download className="h-4 w-4 mr-2" />
            Unduh Rapor
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-blue-500" />
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Rata-rata Nilai</h3>
              <p className="text-3xl font-bold text-blue-600 mt-1">{rataRata}</p>
              <p className="text-sm text-gray-500">Grade {getGradeLabel(rataRata)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <Award className="h-8 w-8 text-green-500" />
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Nilai Tertinggi</h3>
              <p className="text-3xl font-bold text-green-600 mt-1">{nilaiTertinggi}</p>
              <p className="text-sm text-gray-500">Grade {getGradeLabel(nilaiTertinggi)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <GraduationCap className="h-8 w-8 text-teal-500" />
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Mata Pelajaran</h3>
              <p className="text-3xl font-bold text-teal-600 mt-1">{currentGrades.length}</p>
              <p className="text-sm text-gray-500">Total mapel</p>
            </div>
          </div>
        </div>
      </div>

      {/* Grades Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Daftar Nilai - {selectedSemester === '2024-1' ? 'Semester 1 2024/2025' : 'Semester 2 2023/2024'}
          </h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mata Pelajaran
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tugas
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  UTS
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  UAS
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nilai Akhir
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Grade
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentGrades.map((grade, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <GraduationCap className="h-5 w-5 text-teal-500 mr-3" />
                      <span className="text-sm font-medium text-gray-900">{grade.mataPelajaran}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`text-sm font-medium ${getGradeColor(grade.tugas)}`}>
                      {parseFloat(grade.tugas).toFixed(2)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`text-sm font-medium ${getGradeColor(grade.uts)}`}>
                      {parseFloat(grade.uts).toFixed(2)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`text-sm font-medium ${getGradeColor(grade.uas)}`}>
                      {parseFloat(grade.uas).toFixed(2)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`text-lg font-bold ${getGradeColor(grade.nilaiAkhir)}`}>
                      {parseFloat(grade.nilaiAkhir).toFixed(2)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      grade.nilaiAkhir >= 90 
                        ? 'bg-green-100 text-green-800'
                        : grade.nilaiAkhir >= 80
                        ? 'bg-blue-100 text-blue-800'
                        : grade.nilaiAkhir >= 70
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {getGradeLabel(grade.nilaiAkhir)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {currentGrades.length === 0 && (
          <div className="text-center py-12">
            <GraduationCap className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada data nilai</h3>
            <p className="mt-1 text-sm text-gray-500">
              Belum ada nilai untuk semester yang dipilih.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}