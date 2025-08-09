  import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { StudentDataProvider } from './contexts/StudentDataContext';
import { PaymentDataProvider } from './contexts/PaymentDataContext';
import { TeacherDataProvider } from './contexts/TeacherDataContext';
import { AdminStudentDataProvider } from './contexts/AdminStudentDataContext';
import { HomeroomDataProvider } from './contexts/HomeroomDataContext';
import { TeacherStudentProvider } from './contexts/TeacherStudentContext';
import { LoginPage } from './components/features/auth/LoginPage';
import { Sidebar } from './components/layout/Sidebar';
import { TeacherSidebar } from './components/layout/TeacherSidebar';
import { BendaharaSidebar } from './components/layout/BendaharaSidebar';
import { AdminSidebar } from './components/layout/AdminSidebar';
import { Header } from './components/layout/Header';
import { Dashboard } from './pages/Dashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { TeacherDashboard } from './pages/TeacherDashboard';
import { BendaharaDashboard } from './pages/BendaharaDashboard';
import { TeacherManagementPage } from './pages/TeacherManagementPage';
import { HomeroomManagementPage } from './pages/HomeroomManagementPage';
import { HafalanPage } from './components/features/student-profile/HafalanPage';
import { GradesPage } from './components/features/student-profile/GradesPage';
import { ProfilePage } from './components/features/student-profile/ProfilePage';
import { StudentManagementPage } from './components/features/student-profile/StudentManagementPage';
import { GradeEntryPage } from './components/features/grade-management/GradeEntryPage';
import { HafalanEntryPage } from './components/features/grade-management/HafalanEntryPage';
import { GradeManagementPage } from './components/features/grade-management/GradeManagementPage';
import { HafalanManagementPage } from './components/features/grade-management/HafalanManagementPage';
import { PaymentManagementPage } from './components/features/payment/PaymentManagementPage';
import { PaymentConfirmation } from './components/features/payment/PaymentConfirmation';
import { PaymentPage } from './components/features/payment/PaymentPage';
import { Loader2 } from 'lucide-react';

export type Page = 'dashboard' | 'payment' | 'hafalan' | 'grades' | 'profile';
export type TeacherPage = 'dashboard' | 'grade-entry' | 'hafalan-entry' | 'grade-management' | 'hafalan-management';
export type BendaharaPage = 'dashboard' | 'payment-management' | 'payment-reports' | 'payment-settings';
export type AdminPage = 'dashboard' | 'teachers' | 'students' | 'homeroom' | 'settings';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [currentTeacherPage, setCurrentTeacherPage] = useState<TeacherPage>('dashboard');
  const [currentBendaharaPage, setCurrentBendaharaPage] = useState<BendaharaPage>('dashboard');
  const [currentAdminPage, setCurrentAdminPage] = useState<AdminPage>('dashboard');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentBills, setPaymentBills] = useState<any[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin w-12 h-12 text-teal-600 mx-auto mb-4" />
          <p className="text-gray-600">Memuat...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const renderPage = () => {
    if (user?.role === 'admin') {
      switch (currentAdminPage) {
        case 'dashboard':
          return <AdminDashboard 
            onNavigateToTeachers={() => setCurrentAdminPage('teachers')}
            onNavigateToStudents={() => setCurrentAdminPage('students')}
            onNavigateToHomeroom={() => setCurrentAdminPage('homeroom')}
          />;
        case 'teachers':
          return <TeacherManagementPage />;
        case 'students':
          return <StudentManagementPage />;
        case 'homeroom':
          return <HomeroomManagementPage />;
        case 'settings':
          return <div className="p-8 text-center text-gray-500">Pengaturan Sistem - Coming Soon</div>;
        default:
          return <AdminDashboard 
            onNavigateToTeachers={() => setCurrentAdminPage('teachers')}
            onNavigateToStudents={() => setCurrentAdminPage('students')}
            onNavigateToHomeroom={() => setCurrentAdminPage('homeroom')}
          />;
      }
    } else if (user?.role === 'teacher') {
      switch (currentTeacherPage) {
        case 'dashboard':
          return <TeacherDashboard 
            onNavigateToGradeEntry={() => setCurrentTeacherPage('grade-entry')}
            onNavigateToHafalanEntry={() => setCurrentTeacherPage('hafalan-entry')}
          />;
        case 'grade-entry':
          return <GradeEntryPage />;
        case 'hafalan-entry':
          return <HafalanEntryPage />;
        case 'grade-management':
          return <GradeManagementPage />;
        case 'hafalan-management':
          return <HafalanManagementPage />;
        default:
          return <TeacherDashboard 
            onNavigateToGradeEntry={() => setCurrentTeacherPage('grade-entry')}
            onNavigateToHafalanEntry={() => setCurrentTeacherPage('hafalan-entry')}
          />;
      }
    } else if (user?.role === 'bendahara') {
      switch (currentBendaharaPage) {
        case 'dashboard':
          return <BendaharaDashboard />;
        case 'payment-management':
          return <PaymentManagementPage />;
        case 'payment-reports':
          return <div className="p-8 text-center text-gray-500">Laporan Keuangan - Coming Soon</div>;
        case 'payment-settings':
          return <div className="p-8 text-center text-gray-500">Pengaturan - Coming Soon</div>;
        default:
          return <BendaharaDashboard />;
      }
    } else {
      switch (currentPage) {
        case 'dashboard':
          return <Dashboard onNavigateToPayment={() => setCurrentPage('payment')} />;
        case 'payment':
          return <PaymentPage onOpenPaymentModal={(bills: any[]) => {
            setPaymentBills(bills);
            setShowPaymentModal(true);
          }} />;
        case 'hafalan':
          return <HafalanPage />;
        case 'grades':
          return <GradesPage />;
        case 'profile':
          return <ProfilePage />;
        default:
          return <Dashboard onNavigateToPayment={() => setCurrentPage('payment')} />;
      }
    }
  };

  return (
    <div className="min-h-screen bg-white flex">
      {user?.role === 'admin' ? (
        <AdminSidebar
          currentPage={currentAdminPage}
          onPageChange={setCurrentAdminPage}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
      ) : user?.role === 'teacher' ? (
        <TeacherSidebar
          currentPage={currentTeacherPage}
          onPageChange={setCurrentTeacherPage}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
      ) : user?.role === 'bendahara' ? (
        <BendaharaSidebar
          currentPage={currentBendaharaPage}
          onPageChange={setCurrentBendaharaPage}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
      ) : (
        <Sidebar
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
      )}
      
      <div className="flex-1 flex flex-col lg:ml-0">
        <Header
          studentName={user?.studentName || user?.name || ''}
          className={user?.className || user?.teacherSubject || user?.department || ''}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        
        <main className="flex-1 bg-white py-8 px-6 lg:px-10">
          {renderPage()}
        </main>
      </div>

      {showPaymentModal && (
        <PaymentConfirmation 
          onClose={() => setShowPaymentModal(false)} 
          availableBills={paymentBills}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <StudentDataProvider>
        <PaymentDataProvider>
          <TeacherDataProvider>
            <AdminStudentDataProvider>
              <HomeroomDataProvider>
                <TeacherStudentProvider>
                  <AppContent />
                </TeacherStudentProvider>
              </HomeroomDataProvider>
            </AdminStudentDataProvider>
          </TeacherDataProvider>
        </PaymentDataProvider>
      </StudentDataProvider>
    </AuthProvider>
  );
}

export default App;