# Pages Structure

This directory contains all page components organized by user role and functionality.

## 📁 Folder Structure

### `/auth`
Authentication pages:
- `LoginPage.tsx` - User login page

### `/dashboard`
Main dashboard pages:
- `Dashboard.tsx` - Student main dashboard

### `/admin`
Admin-specific pages:
- `AdminDashboard.tsx` - Admin main dashboard

### `/teacher`
Teacher-specific pages:
- `TeacherDashboard.tsx` - Teacher main dashboard
- `GradeEntryPage.tsx` - Grade entry interface
- `HafalanEntryPage.tsx` - Hafalan entry interface

### `/bendahara`
Bendahara-specific pages:
- `BendaharaDashboard.tsx` - Bendahara main dashboard

### `/student`
Student-specific pages:
- `PaymentPage.tsx` - Payment interface
- `HafalanPage.tsx` - Hafalan viewing page
- `GradesPage.tsx` - Grades viewing page
- `ProfilePage.tsx` - Student profile page

### `/management`
Management and administrative pages:
- `TeacherManagementPage.tsx` - Teacher management interface
- `StudentManagementPage.tsx` - Student management interface
- `HomeroomManagementPage.tsx` - Homeroom management interface
- `PaymentManagementPage.tsx` - Payment management interface
- `GradeManagementPage.tsx` - Grade management interface
- `HafalanManagementPage.tsx` - Hafalan management interface

## 📝 Usage

Import pages using the index files for cleaner imports:

```typescript
// Instead of individual imports
import { LoginPage } from './pages/auth/LoginPage';
import { Dashboard } from './pages/dashboard/Dashboard';

// Use index imports
import { LoginPage } from './pages/auth';
import { Dashboard } from './pages/dashboard';
```

## 🔄 Adding New Pages

1. Place new pages in the appropriate folder based on user role
2. Update the corresponding `index.ts` file to export the new page
3. Follow the existing naming conventions and structure
4. Update routing in `App.tsx` if necessary
