import React, { useState } from 'react';
import { X, Upload, Calendar, DollarSign, Receipt, CreditCard } from 'lucide-react';

interface BillingItem {
  no: number;
  nama: string;
  jumlah: number;
  status?: 'paid' | 'unpaid' | 'pending';
}

interface PaymentConfirmationProps {
  onClose: () => void;
  availableBills?: BillingItem[];
}

export function PaymentConfirmation({ onClose, availableBills = [] }: PaymentConfirmationProps) {
  const [selectedBill, setSelectedBill] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [paymentType, setPaymentType] = useState<'existing' | 'custom'>('existing');

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedBillData = selectedBill && availableBills.length > 0 
      ? availableBills.find(bill => `${bill.no}-${bill.nama}` === selectedBill)
      : null;
    
    const paymentData = {
      amount: parseInt(amount) || 0,
      date,
      file,
      paymentType,
      selectedBill: selectedBillData ? {
        no: selectedBillData.no,
        nama: selectedBillData.nama,
        jumlah: selectedBillData.jumlah
      } : null
    };
    
    // Handle form submission here
    console.log('Payment Confirmation Data:', paymentData);
    onClose();
  };

  const formatCurrency = (value: string) => {
    const number = value.replace(/[^0-9]/g, '');
    return new Intl.NumberFormat('id-ID').format(parseInt(number) || 0);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setAmount(value);
  };

  const handleBillSelection = (billValue: string) => {
    setSelectedBill(billValue);
    if (billValue && availableBills.length > 0) {
      const selectedBillData = availableBills.find(bill => 
        `${bill.no}-${bill.nama}` === billValue
      );
      if (selectedBillData) {
        setAmount(selectedBillData.jumlah.toString());
      }
    } else {
      setAmount('');
    }
  };

  const handlePaymentTypeChange = (type: 'existing' | 'custom') => {
    setPaymentType(type);
    setSelectedBill('');
    setAmount('');
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Konfirmasi Pembayaran</h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600"
            title="Tutup modal konfirmasi pembayaran"
            aria-label="Tutup modal"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Payment Type Selection */}
          {availableBills.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                <Receipt size={16} className="inline mr-1" />
                Jenis Pembayaran
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handlePaymentTypeChange('existing')}
                  className={`p-3 rounded-lg border text-center transition-colors ${
                    paymentType === 'existing'
                      ? 'border-teal-500 bg-teal-50 text-teal-700'
                      : 'border-gray-300 hover:border-gray-400 text-gray-700'
                  }`}
                  title="Pilih dari tagihan yang tersedia"
                >
                  <CreditCard className="w-5 h-5 mx-auto mb-1" />
                  <div className="text-sm font-medium">Tagihan Tersedia</div>
                </button>
                <button
                  type="button"
                  onClick={() => handlePaymentTypeChange('custom')}
                  className={`p-3 rounded-lg border text-center transition-colors ${
                    paymentType === 'custom'
                      ? 'border-teal-500 bg-teal-50 text-teal-700'
                      : 'border-gray-300 hover:border-gray-400 text-gray-700'
                  }`}
                  title="Masukkan jumlah pembayaran manual"
                >
                  <DollarSign className="w-5 h-5 mx-auto mb-1" />
                  <div className="text-sm font-medium">Jumlah Manual</div>
                </button>
              </div>
            </div>
          )}

          {/* Bill Selection */}
          {paymentType === 'existing' && availableBills.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Receipt size={16} className="inline mr-1" />
                Pilih Tagihan
              </label>
              <select
                value={selectedBill}
                onChange={(e) => handleBillSelection(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                required={paymentType === 'existing'}
                title="Pilih tagihan yang akan dibayar"
              >
                <option value="">Pilih tagihan yang akan dibayar</option>
                {availableBills
                  .filter(bill => bill.status !== 'paid')
                  .map((bill) => (
                    <option key={`${bill.no}-${bill.nama}`} value={`${bill.no}-${bill.nama}`}>
                      {bill.nama} - {formatCurrency(bill.jumlah.toString())}
                    </option>
                  ))}
              </select>
              
              {/* Selected Bill Info */}
              {selectedBill && (
                <div className="mt-3 p-3 bg-teal-50 border border-teal-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-teal-900">
                        {availableBills.find(bill => `${bill.no}-${bill.nama}` === selectedBill)?.nama}
                      </p>
                      <p className="text-xs text-teal-700">
                        No. {availableBills.find(bill => `${bill.no}-${bill.nama}` === selectedBill)?.no}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-teal-900">
                        {formatCurrency(availableBills.find(bill => `${bill.no}-${bill.nama}` === selectedBill)?.jumlah.toString() || '0')}
                      </p>
                      <p className="text-xs text-teal-700">Jumlah Tagihan</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Amount Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <DollarSign size={16} className="inline mr-1" />
              Jumlah Transfer
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
                Rp
              </span>
              <input
                type="text"
                value={formatCurrency(amount)}
                onChange={handleAmountChange}
                className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                placeholder="0"
                required
                readOnly={paymentType === 'existing' && selectedBill !== ''}
              />
            </div>
            {paymentType === 'existing' && selectedBill && (
              <p className="text-xs text-gray-500 mt-1">
                Jumlah otomatis terisi sesuai tagihan yang dipilih
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar size={16} className="inline mr-1" />
              Tanggal Transfer
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              required
              title="Pilih tanggal transfer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Upload size={16} className="inline mr-1" />
              Bukti Transfer
            </label>
            <div
              className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                dragActive
                  ? 'border-teal-500 bg-teal-50'
                  : file
                  ? 'border-green-300 bg-green-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
                required
                title="Upload bukti transfer"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                {file ? (
                  <div>
                    <Upload className="mx-auto h-8 w-8 text-green-500 mb-2" />
                    <p className="text-sm text-green-600 font-medium">{file.name}</p>
                    <p className="text-xs text-gray-500 mt-1">Klik untuk mengganti file</p>
                  </div>
                ) : (
                  <div>
                    <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">
                      Drag & drop file di sini, atau{' '}
                      <span className="text-teal-600 font-medium">klik untuk pilih</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Format: JPG, PNG, PDF (Max 5MB)
                    </p>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Payment Summary */}
          {selectedBill && paymentType === 'existing' && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-blue-900 mb-2">Ringkasan Pembayaran</h4>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-blue-700">Tagihan:</span>
                  <span className="font-medium text-blue-900">
                    {availableBills.find(bill => `${bill.no}-${bill.nama}` === selectedBill)?.nama}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-blue-700">Jumlah:</span>
                  <span className="font-bold text-blue-900">
                    {formatCurrency(amount)}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800">
              <strong>Catatan:</strong> Setelah konfirmasi, pembayaran Anda akan diverifikasi oleh bendahara dalam 1-2 hari kerja.
            </p>
          </div>

          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
            >
              Kirim Konfirmasi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}