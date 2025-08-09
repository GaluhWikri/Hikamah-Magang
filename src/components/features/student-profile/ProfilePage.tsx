import React from 'react';
import { User, Mail, Phone, MapPin, Calendar, BookOpen, Users } from 'lucide-react';

export function ProfilePage() {
  const studentData = {
    nama: 'Ahmad Fadil Rahman',
    nisn: '0123456789',
    kelas: '3 Aliyah',
    angkatan: '2022',
    tanggalLahir: '2005-08-15',
    tempatLahir: 'Jakarta',
    alamat: 'Jl. Raya Pesantren No. 123, Jakarta Selatan',
    telepon: '0812-3456-7890',
    email: 'ahmad.fadil@gmail.com',
    tanggalMasuk: '2022-07-01',
    status: 'Aktif'
  };

  const waliData = {
    namaAyah: 'Abdul Rahman',
    pekerjaanAyah: 'Pegawai Negeri Sipil',
    namaIbu: 'Siti Aminah',
    pekerjaanIbu: 'Ibu Rumah Tangga',
    alamatOrtu: 'Jl. Raya Pesantren No. 123, Jakarta Selatan',
    teleponOrtu: '0812-9876-5432',
    emailOrtu: 'abdulrahman@gmail.com'
  };

  const InfoCard = ({ title, children, icon: Icon }: { title: string; children: React.ReactNode; icon: any }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <Icon className="h-5 w-5 text-teal-500 mr-2" />
          {title}
        </h3>
      </div>
      <div className="px-6 py-4">
        {children}
      </div>
    </div>
  );

  const InfoRow = ({ label, value }: { label: string; value: string }) => (
    <div className="py-3 border-b border-gray-100 last:border-b-0">
      <div className="flex flex-col sm:flex-row sm:items-center">
        <dt className="text-sm font-medium text-gray-500 sm:w-1/3">{label}</dt>
        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:w-2/3">{value}</dd>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Data Siswa & Wali</h1>
        <p className="text-gray-600">Informasi lengkap siswa dan orang tua/wali</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Student Information */}
        <InfoCard title="Data Siswa" icon={User}>
          <dl className="divide-y divide-gray-100">
            <InfoRow label="Nama Lengkap" value={studentData.nama} />
            <InfoRow label="NISN" value={studentData.nisn} />
            <InfoRow label="Kelas" value={studentData.kelas} />
            <InfoRow label="Angkatan" value={studentData.angkatan} />
            <InfoRow 
              label="Tempat, Tanggal Lahir" 
              value={`${studentData.tempatLahir}, ${new Date(studentData.tanggalLahir).toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}`} 
            />
            <InfoRow label="Alamat" value={studentData.alamat} />
            <InfoRow label="Telepon" value={studentData.telepon} />
            <InfoRow label="Email" value={studentData.email} />
            <InfoRow 
              label="Tanggal Masuk" 
              value={new Date(studentData.tanggalMasuk).toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })} 
            />
            <InfoRow label="Status" value={studentData.status} />
          </dl>
        </InfoCard>

        {/* Parent/Guardian Information */}
        <InfoCard title="Data Wali/Orang Tua" icon={Users}>
          <dl className="divide-y divide-gray-100">
            <InfoRow label="Nama Ayah" value={waliData.namaAyah} />
            <InfoRow label="Pekerjaan Ayah" value={waliData.pekerjaanAyah} />
            <InfoRow label="Nama Ibu" value={waliData.namaIbu} />
            <InfoRow label="Pekerjaan Ibu" value={waliData.pekerjaanIbu} />
            <InfoRow label="Alamat" value={waliData.alamatOrtu} />
            <InfoRow label="Telepon" value={waliData.teleponOrtu} />
            <InfoRow label="Email" value={waliData.emailOrtu} />
          </dl>
        </InfoCard>
      </div>

      {/* Additional Information Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <BookOpen className="h-8 w-8 text-teal-500" />
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Status Akademik</h3>
              <p className="text-sm text-gray-600 mt-1">Kelas 3 Aliyah</p>
              <p className="text-sm text-teal-600 font-medium">Aktif</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <Calendar className="h-8 w-8 text-blue-500" />
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Masa Studi</h3>
              <p className="text-sm text-gray-600 mt-1">Mulai: Juli 2022</p>
              <p className="text-sm text-blue-600 font-medium">2.5 tahun</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <MapPin className="h-8 w-8 text-green-500" />
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Asal Daerah</h3>
              <p className="text-sm text-gray-600 mt-1">Jakarta</p>
              <p className="text-sm text-green-600 font-medium">Indonesia</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-teal-50 border border-teal-200 rounded-lg p-6">
        <div className="flex items-start">
          <Phone className="h-6 w-6 text-teal-500 mt-0.5" />
          <div className="ml-4">
            <h3 className="text-lg font-medium text-teal-900">Kontak Darurat</h3>
            <p className="text-sm text-teal-700 mt-1">
              Jika ada keperluan mendesak, dapat menghubungi:
            </p>
            <div className="mt-3 space-y-1">
              <p className="text-sm">
                <span className="font-medium">Orang Tua:</span> {waliData.teleponOrtu}
              </p>
              <p className="text-sm">
                <span className="font-medium">Siswa:</span> {studentData.telepon}
              </p>
              <p className="text-sm">
                <span className="font-medium">Email:</span> {waliData.emailOrtu}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}