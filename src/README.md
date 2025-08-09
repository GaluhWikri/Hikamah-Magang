# Monitoring Santri - Feature-Based Project Structure

## Overview
This project has been refactored from a type-based folder structure to a feature-based structure for better organization and maintainability.

## New Folder Structure

```
src/
├── api/                    # API services and endpoints
├── assets/                 # Static assets (images, icons, etc.)
├── components/             # Reusable UI components
│   ├── ui/                # Basic UI components (buttons, inputs, etc.)
│   ├── layout/            # Layout components (header, sidebar, etc.)
│   └── features/          # Feature-specific components
│       ├── auth/          # Authentication related components
│       ├── payment/       # Payment related components
│       ├── grade-management/  # Grade and hafalan management
│       └── student-profile/   # Student profile and management
├── hooks/                 # Custom React hooks
├── lib/                   # Utility libraries and helpers
├── contexts/              # React Context providers
├── pages/                 # Main page components
└── styles/                # Global styles and CSS
```

## Feature-Based Organization

### Authentication Feature (`components/features/auth/`)
- **LoginPage.tsx** - User authentication page
- **index.ts** - Barrel export for auth components

### Payment Feature (`components/features/payment/`)
- **PaymentPage.tsx** - Student payment interface
- **PaymentConfirmation.tsx** - Payment confirmation modal
- **PaymentManagementPage.tsx** - Admin payment management
- **index.ts** - Barrel export for payment components

### Grade Management Feature (`components/features/grade-management/`)
- **GradeEntryPage.tsx** - Teacher grade entry interface
- **HafalanEntryPage.tsx** - Teacher hafalan entry interface
- **GradeManagementPage.tsx** - Admin grade management
- **HafalanManagementPage.tsx** - Admin hafalan management
- **index.ts** - Barrel export for grade management components

### Student Profile Feature (`components/features/student-profile/`)
- **StudentModal.tsx** - Student data modal
- **ProfilePage.tsx** - Student profile page
- **GradesPage.tsx** - Student grades view
- **HafalanPage.tsx** - Student hafalan progress view
- **StudentManagementPage.tsx** - Admin student management
- **index.ts** - Barrel export for student profile components

## Main Pages (`pages/`)
- **AdminDashboard.tsx** - Admin main dashboard
- **TeacherDashboard.tsx** - Teacher main dashboard
- **BendaharaDashboard.tsx** - Treasurer main dashboard
- **Dashboard.tsx** - Student/parent main dashboard
- **TeacherManagementPage.tsx** - Teacher management interface
- **HomeroomManagementPage.tsx** - Homeroom teacher management
- **index.ts** - Barrel export for all pages

## Context Providers (`contexts/`)
- **AuthContext.tsx** - Authentication state management
- **StudentDataContext.tsx** - Student data management
- **AdminStudentDataContext.tsx** - Admin-specific student data
- **TeacherDataContext.tsx** - Teacher data management
- **HomeroomDataContext.tsx** - Homeroom teacher data
- **PaymentDataContext.tsx** - Payment data management
- **TeacherStudentContext.tsx** - Teacher-student relationship data

## Layout Components (`components/layout/`)
- **Header.tsx** - Application header
- **Sidebar.tsx** - Student/parent sidebar
- **TeacherSidebar.tsx** - Teacher sidebar
- **BendaharaSidebar.tsx** - Treasurer sidebar
- **AdminSidebar.tsx** - Admin sidebar
- **index.ts** - Barrel export for layout components

## Benefits of Feature-Based Structure

1. **Better Organization**: Related functionality is grouped together
2. **Easier Navigation**: Developers can quickly find feature-specific code
3. **Improved Maintainability**: Changes to a feature are contained within its directory
4. **Better Scalability**: New features can be added without affecting existing ones
5. **Clearer Dependencies**: Feature boundaries are more explicit

## Import Patterns

### Using Barrel Exports
```typescript
// Import from feature
import { LoginPage } from './components/features/auth';
import { PaymentPage, PaymentConfirmation } from './components/features/payment';
import { GradeEntryPage, HafalanEntryPage } from './components/features/grade-management';
import { StudentModal, ProfilePage } from './components/features/student-profile';

// Import from pages
import { AdminDashboard, TeacherDashboard } from './pages';

// Import from layout
import { Header, Sidebar } from './components/layout';
```

### Direct Imports
```typescript
// Direct import for specific components
import { LoginPage } from './components/features/auth/LoginPage';
import { PaymentPage } from './components/features/payment/PaymentPage';
```

## Adding New Features

1. Create a new directory under `components/features/`
2. Add your feature-specific components
3. Create an `index.ts` file for barrel exports
4. Update the main features `index.ts` to include your new feature
5. Follow the established naming conventions

## Migration Notes

- All import paths have been updated to reflect the new structure
- Barrel exports (`index.ts` files) are used for cleaner imports
- Context providers remain in the `contexts/` directory for global state management
- Layout components are separated for reusability across features

## Development Guidelines

1. **Feature Isolation**: Keep feature-specific logic within the feature directory
2. **Shared Components**: Place reusable components in `components/ui/` or `components/layout/`
3. **Context Usage**: Use contexts for global state, local state for component-specific data
4. **Import Consistency**: Use barrel exports for cleaner import statements
5. **Naming Conventions**: Use PascalCase for components, camelCase for functions and variables
