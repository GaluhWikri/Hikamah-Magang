import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Search, 
  Filter,
  DollarSign,
  User,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';
import { usePaymentData, type Payment } from '../../../contexts/PaymentDataContext';
import { useStudentData } from '../../../contexts/StudentDataContext';
import { useAuth } from '../../../contexts/AuthContext';

export function PaymentManagementPage() {
  const { payments, addPayment, updatePayment, deletePayment, validatePayment } = usePaymentData();
  const { students } = useStudentData();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState<Payment['status'] | 'all'>('all');
  const [selectedPaymentType, setSelectedPaymentType] = useState<Payment['paymentType'] | 'all'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingPayment, setEditingPayment] = useState<Payment | null>(null);

  const paymentTypes: Payment['paymentType'][] = ['SPP', 'Daftar Ulang', 'Seragam', 'Buku', 'Kegiatan', 'Lainnya'];
  const paymentMethods: Payment['paymentMethod'][] = ['Transfer Bank', 'Cash', 'E-Wallet', 'Virtual Account'];
  const classes = [...new Set(payments.map(p => p.className))].sort();

  // Filter payments
  const filteredPayments = useMemo(() => {
    return payments.filter(payment => {
      const matchesSearch = 
        payment.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.className.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.nisn.includes(searchTerm) ||
        payment.parentName.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesClass = selectedClass === 'all' || payment.className === selectedClass;
      const matchesStatus = selectedStatus === 'all' || payment.status === selectedStatus;
      const matchesType = selectedPaymentType === 'all' || payment.paymentType === selectedPaymentType;
      
      return matchesSearch && matchesClass && matchesStatus && matchesType;
    });
  }, [payments, searchTerm, selectedClass, selectedStatus, selectedPaymentType]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: Payment['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Payment['status']) => {
    switch (status) {
      case 'pending': return <Clock size={16} className="text-yellow-600" />;
      case 'confirmed': return <CheckCircle size={16} className="text-green-600" />;
      case 'rejected': return <XCircle size={16} className="text-red-600" />;
      case 'completed': return <CheckCircle size={16} className="text-blue-600" />;
      default: return <AlertCircle size={16} className="text-gray-600" />;
    }
  };

  const PaymentModal = ({ payment, onSave, onClose }: { 
    payment?: Payment | null; 
    onSave: (data: any) => void; 
    onClose: () => void; 
  }) => {
    const [formData, setFormData] = useState({
      studentId: payment?.studentId || '',
      amount: payment?.amount?.toString() || '',
      paymentType: payment?.paymentType || 'SPP' as Payment['paymentType'],
      paymentMethod: payment?.paymentMethod || 'Transfer Bank' as Payment['paymentMethod'],
      status: payment?.status || 'pending' as Payment['status'],
      notes: payment?.notes || '',
      dueDate: payment?.dueDate || '',
      academicYear: payment?.academicYear || '2024/2025',
      semester: payment?.semester || 'Ganjil' as Payment['semester']
    });

    const selectedStudentData = students.find(s => s.id === formData.studentId);

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!selectedStudentData) return;

      const paymentData = {
        ...formData,
        amount: parseInt(formData.amount),
        studentName: selectedStudentData.name,
        className: selectedStudentData.className,
        nisn: selectedStudentData.nisn,
        parentName: selectedStudentData.name, // Assuming parent name same as student for now
        parentEmail: selectedStudentData.parentEmail
      };

      onSave(paymentData);
    };

    return (
      <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h3 className="text-xl font-bold text-gray-900">
              {payment ? 'Edit Pembayaran' : 'Tambah Pembayaran'}
            </h3>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X size={20} className="text-gray-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Student Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Siswa</label>
              <select
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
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

            {/* Payment Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Jenis Pembayaran</label>
                <select
                  value={formData.paymentType}
                  onChange={(e) => setFormData({ ...formData, paymentType: e.target.value as Payment['paymentType'] })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                >
                  {paymentTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Metode Pembayaran</label>
                <select
                  value={formData.paymentMethod}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as Payment['paymentMethod'] })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                >
                  {paymentMethods.map(method => (
                    <option key={method} value={method}>{method}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Amount and Due Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Jumlah (Rp)</label>
                <input
                  type="number"
                  min="0"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Masukkan jumlah"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Jatuh Tempo</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
            </div>

            {/* Academic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Tahun Ajaran</label>
                <input
                  type="text"
                  value={formData.academicYear}
                  onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="2024/2025"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Semester</label>
                <select
                  value={formData.semester}
                  onChange={(e) => setFormData({ ...formData, semester: e.target.value as Payment['semester'] })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                >
                  <option value="Ganjil">Ganjil</option>
                  <option value="Genap">Genap</option>
                </select>
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as Payment['status'] })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="pending">Menunggu Validasi</option>
                <option value="confirmed">Dikonfirmasi</option>
                <option value="rejected">Ditolak</option>
                <option value="completed">Selesai</option>
              </select>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Catatan</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                placeholder="Tambahkan catatan..."
              />
            </div>

            {/* Buttons */}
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
                className="flex-1 bg-emerald-600 text-white px-4 py-3 rounded-xl hover:bg-emerald-700 flex items-center justify-center"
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
            <h1 className="text-2xl font-bold text-gray-900">Kelola Pembayaran</h1>
            <p className="text-gray-600">Manajemen pembayaran siswa dengan fitur CRUD lengkap</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-4 py-2 rounded-xl font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Tambah Pembayaran
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          {/* Live Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Cari siswa, kelas, NISN..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>

          {/* Class Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full pl-10 pr-8 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
              aria-label="Filter berdasarkan kelas"
            >
              <option value="all">Semua Kelas</option>
              {classes.map(className => (
                <option key={className} value={className}>{className}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="relative">
            <AlertCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as Payment['status'] | 'all')}
              className="w-full pl-10 pr-8 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
              aria-label="Filter berdasarkan status"
            >
              <option value="all">Semua Status</option>
              <option value="pending">Menunggu Validasi</option>
              <option value="confirmed">Dikonfirmasi</option>
              <option value="rejected">Ditolak</option>
              <option value="completed">Selesai</option>
            </select>
          </div>

          {/* Payment Type Filter */}
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={selectedPaymentType}
              onChange={(e) => setSelectedPaymentType(e.target.value as Payment['paymentType'] | 'all')}
              className="w-full pl-10 pr-8 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
              aria-label="Filter berdasarkan jenis pembayaran"
            >
              <option value="all">Semua Jenis</option>
              {paymentTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Clear Filters */}
        {(searchTerm || selectedClass !== 'all' || selectedStatus !== 'all' || selectedPaymentType !== 'all') && (
          <div className="flex justify-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedClass('all');
                setSelectedStatus('all');
                setSelectedPaymentType('all');
              }}
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              Reset Semua Filter
            </button>
          </div>
        )}
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Siswa</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Pembayaran</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-900">Jumlah</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-900">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Jatuh Tempo</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-900">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((payment, index) => (
                <tr key={payment.id} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                  <td className="py-4 px-6">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-emerald-600 font-bold text-xs">
                          {payment.studentName.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{payment.studentName}</p>
                        <p className="text-sm text-gray-600">{payment.className}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-semibold text-gray-900">{payment.paymentType}</p>
                      <p className="text-sm text-gray-600">{payment.paymentMethod}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="font-bold text-lg text-emerald-600">
                      {formatCurrency(payment.amount)}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold flex items-center justify-center ${getStatusColor(payment.status)}`}>
                      {getStatusIcon(payment.status)}
                      <span className="ml-1">
                        {payment.status === 'pending' ? 'Menunggu' :
                         payment.status === 'confirmed' ? 'Dikonfirmasi' :
                         payment.status === 'rejected' ? 'Ditolak' : 'Selesai'}
                      </span>
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-600 text-sm">
                    {new Date(payment.dueDate).toLocaleDateString('id-ID')}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => setEditingPayment(payment)}
                        className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors"
                        title="Edit Pembayaran"
                      >
                        <Edit size={16} />
                      </button>
                      {payment.status === 'pending' && (
                        <>
                          <button
                            onClick={() => validatePayment(payment.id, 'confirmed', user?.id || '')}
                            className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                            title="Konfirmasi"
                          >
                            <CheckCircle size={16} />
                          </button>
                          <button
                            onClick={() => validatePayment(payment.id, 'rejected', user?.id || '', 'Ditolak oleh bendahara')}
                            className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                            title="Tolak"
                          >
                            <XCircle size={16} />
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => {
                          if (confirm(`Hapus pembayaran ${payment.paymentType} dari ${payment.studentName}?`)) {
                            deletePayment(payment.id);
                          }
                        }}
                        className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                        title="Hapus"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredPayments.length === 0 && (
            <div className="text-center py-12">
              <DollarSign className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-gray-500">
                {searchTerm || selectedClass !== 'all' || selectedStatus !== 'all' || selectedPaymentType !== 'all'
                  ? 'Tidak ada pembayaran yang sesuai dengan filter'
                  : 'Belum ada data pembayaran'
                }
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showAddModal && (
        <PaymentModal
          onSave={(data) => {
            addPayment(data);
            setShowAddModal(false);
          }}
          onClose={() => setShowAddModal(false)}
        />
      )}

      {editingPayment && (
        <PaymentModal
          payment={editingPayment}
          onSave={(data) => {
            updatePayment(editingPayment.id, data);
            setEditingPayment(null);
          }}
          onClose={() => setEditingPayment(null)}
        />
      )}
    </div>
  );
}