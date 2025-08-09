import React from 'react';
import { Copy, CheckCircle, Clock, CreditCard } from 'lucide-react';

interface BillingItem {
  no: number;
  nama: string;
  jumlah: number;
  status?: 'paid' | 'unpaid' | 'pending';
}

interface PaymentPageProps {
  onOpenPaymentModal: (bills: BillingItem[]) => void;
}

export function PaymentPage({ onOpenPaymentModal }: PaymentPageProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  const tagihan: BillingItem[] = [
    { no: 1, nama: 'Sumbangan Pembangunan', jumlah: 5000000, status: 'paid' },
    { no: 2, nama: 'Uang Buku', jumlah: 1500000, status: 'pending' },
    { no: 3, nama: 'Seragam', jumlah: 800000, status: 'unpaid' },
    { no: 4, nama: 'SPP September', jumlah: 750000, status: 'unpaid' },
    { no: 5, nama: 'SPP Oktober', jumlah: 750000, status: 'unpaid' },
    { no: 6, nama: 'SPP November', jumlah: 750000, status: 'unpaid' },
    { no: 7, nama: 'SPP Desember', jumlah: 750000, status: 'unpaid' },
    { no: 8, nama: 'Uang Kegiatan', jumlah: 2000000, status: 'unpaid' },
    { no: 9, nama: 'Uang Praktikum', jumlah: 1000000, status: 'unpaid' },
  ];

  const totalTagihan = tagihan.reduce((sum, item) => sum + item.jumlah, 0);
  const sudahDibayar = tagihan
    .filter(item => item.status === 'paid')
    .reduce((sum, item) => sum + item.jumlah, 0);
  const sisaPembayaran = totalTagihan - sudahDibayar;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Pembayaran Semester</h1>
        <p className="text-gray-600">Nafaqah Santri - Tahun Ajaran 2024/2025</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Payment Details */}
        <div className="xl:col-span-2 space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center">
                <CreditCard className="h-5 w-5 text-blue-500 mr-2" />
                <span className="text-sm font-medium text-blue-700">Total Tagihan</span>
              </div>
              <p className="text-xl font-bold text-blue-800 mt-1">
                {formatCurrency(totalTagihan)}
              </p>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                <span className="text-sm font-medium text-green-700">Sudah Dibayar</span>
              </div>
              <p className="text-xl font-bold text-green-800 mt-1">
                {formatCurrency(sudahDibayar)}
              </p>
            </div>
            
            <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-orange-500 mr-2" />
                <span className="text-sm font-medium text-orange-700">Sisa Pembayaran</span>
              </div>
              <p className="text-xl font-bold text-orange-800 mt-1">
                {formatCurrency(sisaPembayaran)}
              </p>
            </div>
          </div>

          {/* Payment Table */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Rincian Tagihan</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      No
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nama Tagihan
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Jumlah
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {tagihan.map((item) => (
                    <tr key={item.no} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.no}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.nama}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right font-medium">
                        {formatCurrency(item.jumlah)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.status === 'paid' 
                            ? 'bg-green-100 text-green-800'
                            : item.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {item.status === 'paid' ? 'Sudah Bayar' : 
                           item.status === 'pending' ? 'Menunggu Verifikasi' : 'Belum Bayar'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Payment Information Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Pembayaran</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Narahubung Bendahara
                </label>
                <p className="text-sm text-gray-900">Ustadz Muhammad Yusuf</p>
                <p className="text-sm text-gray-600">0812-3456-7890</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rekening Pembayaran
                </label>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Bank BCA</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-900 font-mono">1234567890</span>
                    <button
                      onClick={() => copyToClipboard('1234567890')}
                      className="p-1 text-teal-600 hover:text-teal-700"
                      title="Copy nomor rekening"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                  <p className="text-xs text-gray-600">a.n. Yayasan Pondok Pesantren Al-Hikmah</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rekening Alternatif
                </label>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Bank Mandiri</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-900 font-mono">9876543210</span>
                    <button
                      onClick={() => copyToClipboard('9876543210')}
                      className="p-1 text-teal-600 hover:text-teal-700"
                      title="Copy nomor rekening"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                  <p className="text-xs text-gray-600">a.n. Yayasan Pondok Pesantren Al-Hikmah</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => onOpenPaymentModal(tagihan)}
              className="w-full mt-6 bg-teal-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-teal-700 transition-colors"
            >
              Konfirmasi Pembayaran
            </button>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Riwayat Konfirmasi</h3>
            <div className="text-sm text-gray-500 text-center py-8">
              Belum ada riwayat pembayaran
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}