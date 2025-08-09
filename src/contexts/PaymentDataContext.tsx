import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Types for payment data
export interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  nisn: string;
  parentName: string;
  parentEmail: string;
  amount: number;
  paymentType: 'SPP' | 'Daftar Ulang' | 'Seragam' | 'Buku' | 'Kegiatan' | 'Lainnya';
  paymentMethod: 'Transfer Bank' | 'Cash' | 'E-Wallet' | 'Virtual Account';
  status: 'pending' | 'confirmed' | 'rejected' | 'completed';
  proofImage?: string;
  notes?: string;
  submittedAt: string;
  validatedAt?: string;
  validatedBy?: string;
  dueDate: string;
  academicYear: string;
  semester: 'Ganjil' | 'Genap';
}

interface PaymentDataContextType {
  payments: Payment[];
  addPayment: (payment: Omit<Payment, 'id' | 'submittedAt'>) => void;
  updatePayment: (paymentId: string, payment: Partial<Payment>) => void;
  deletePayment: (paymentId: string) => void;
  validatePayment: (paymentId: string, status: 'confirmed' | 'rejected', validatorId: string, notes?: string) => void;
  getPaymentById: (id: string) => Payment | undefined;
  getPaymentsByStudent: (studentId: string) => Payment[];
  getPaymentsByClass: (className: string) => Payment[];
  getPaymentsByStatus: (status: Payment['status']) => Payment[];
}

const PaymentDataContext = createContext<PaymentDataContextType | undefined>(undefined);

// Mock payment data
const INITIAL_PAYMENTS: Payment[] = [
  {
    id: '1',
    studentId: '1',
    studentName: 'Ahmad Fadil Rahman',
    className: 'Kelas 3 Aliyah',
    nisn: '1234567890',
    parentName: 'Bapak Ahmad',
    parentEmail: 'wali@santri.com',
    amount: 500000,
    paymentType: 'SPP',
    paymentMethod: 'Transfer Bank',
    status: 'pending',
    proofImage: '/proof-1.jpg',
    notes: 'Pembayaran SPP bulan Januari 2024',
    submittedAt: '2024-01-15T10:30:00Z',
    dueDate: '2024-01-31',
    academicYear: '2024/2025',
    semester: 'Ganjil'
  },
  {
    id: '2',
    studentId: '2',
    studentName: 'Siti Aisyah Putri',
    className: 'Kelas 2 Aliyah',
    nisn: '2345678901',
    parentName: 'Ibu Fatimah',
    parentEmail: 'aisyah.parent@santri.com',
    amount: 750000,
    paymentType: 'Daftar Ulang',
    paymentMethod: 'Virtual Account',
    status: 'confirmed',
    proofImage: '/proof-2.jpg',
    notes: 'Daftar ulang tahun ajaran baru',
    submittedAt: '2024-01-10T14:20:00Z',
    validatedAt: '2024-01-11T09:15:00Z',
    validatedBy: '3',
    dueDate: '2024-01-20',
    academicYear: '2024/2025',
    semester: 'Ganjil'
  },
  {
    id: '3',
    studentId: '3',
    studentName: 'Muhammad Rizki Pratama',
    className: 'Kelas 1 Tsanawiyah',
    nisn: '3456789012',
    parentName: 'Bapak Rizki',
    parentEmail: 'rizki.parent@santri.com',
    amount: 300000,
    paymentType: 'Seragam',
    paymentMethod: 'Cash',
    status: 'completed',
    notes: 'Pembelian seragam baru',
    submittedAt: '2024-01-08T11:45:00Z',
    validatedAt: '2024-01-09T08:30:00Z',
    validatedBy: '3',
    dueDate: '2024-01-15',
    academicYear: '2024/2025',
    semester: 'Ganjil'
  },
  {
    id: '4',
    studentId: '1',
    studentName: 'Ahmad Fadil Rahman',
    className: 'Kelas 3 Aliyah',
    nisn: '1234567890',
    parentName: 'Bapak Ahmad',
    parentEmail: 'wali@santri.com',
    amount: 200000,
    paymentType: 'Buku',
    paymentMethod: 'E-Wallet',
    status: 'rejected',
    proofImage: '/proof-4.jpg',
    notes: 'Bukti pembayaran tidak jelas',
    submittedAt: '2024-01-12T16:10:00Z',
    validatedAt: '2024-01-13T10:00:00Z',
    validatedBy: '3',
    dueDate: '2024-01-25',
    academicYear: '2024/2025',
    semester: 'Ganjil'
  },
  {
    id: '5',
    studentId: '2',
    studentName: 'Siti Aisyah Putri',
    className: 'Kelas 2 Aliyah',
    nisn: '2345678901',
    parentName: 'Ibu Fatimah',
    parentEmail: 'aisyah.parent@santri.com',
    amount: 150000,
    paymentType: 'Kegiatan',
    paymentMethod: 'Transfer Bank',
    status: 'pending',
    proofImage: '/proof-5.jpg',
    notes: 'Pembayaran study tour',
    submittedAt: '2024-01-14T13:25:00Z',
    dueDate: '2024-02-01',
    academicYear: '2024/2025',
    semester: 'Ganjil'
  }
];

export function PaymentDataProvider({ children }: { children: ReactNode }) {
  const [payments, setPayments] = useState<Payment[]>(() => {
    const saved = localStorage.getItem('paymentData');
    return saved ? JSON.parse(saved) : INITIAL_PAYMENTS;
  });

  // Save to localStorage whenever payments data changes
  useEffect(() => {
    localStorage.setItem('paymentData', JSON.stringify(payments));
  }, [payments]);

  const addPayment = (payment: Omit<Payment, 'id' | 'submittedAt'>) => {
    const newPayment: Payment = {
      ...payment,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString()
    };
    setPayments(prev => [...prev, newPayment]);
  };

  const updatePayment = (paymentId: string, updatedPayment: Partial<Payment>) => {
    setPayments(prev => prev.map(payment => 
      payment.id === paymentId ? { ...payment, ...updatedPayment } : payment
    ));
  };

  const deletePayment = (paymentId: string) => {
    setPayments(prev => prev.filter(payment => payment.id !== paymentId));
  };

  const validatePayment = (paymentId: string, status: 'confirmed' | 'rejected', validatorId: string, notes?: string) => {
    setPayments(prev => prev.map(payment => 
      payment.id === paymentId ? {
        ...payment,
        status,
        validatedAt: new Date().toISOString(),
        validatedBy: validatorId,
        notes: notes || payment.notes
      } : payment
    ));
  };

  const getPaymentById = (id: string) => {
    return payments.find(payment => payment.id === id);
  };

  const getPaymentsByStudent = (studentId: string) => {
    return payments.filter(payment => payment.studentId === studentId);
  };

  const getPaymentsByClass = (className: string) => {
    return payments.filter(payment => payment.className === className);
  };

  const getPaymentsByStatus = (status: Payment['status']) => {
    return payments.filter(payment => payment.status === status);
  };

  const value: PaymentDataContextType = {
    payments,
    addPayment,
    updatePayment,
    deletePayment,
    validatePayment,
    getPaymentById,
    getPaymentsByStudent,
    getPaymentsByClass,
    getPaymentsByStatus
  };

  return (
    <PaymentDataContext.Provider value={value}>
      {children}
    </PaymentDataContext.Provider>
  );
}

export function usePaymentData() {
  const context = useContext(PaymentDataContext);
  if (context === undefined) {
    throw new Error('usePaymentData must be used within a PaymentDataProvider');
  }
  return context;
}

export type { Payment };