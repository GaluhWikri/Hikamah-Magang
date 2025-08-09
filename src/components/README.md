# Components Structure

This directory contains all reusable React components organized by functionality.

## 📁 Folder Structure

### `/layout`
Components related to page layout and navigation:
- `Header.tsx` - Main application header
- `Sidebar.tsx` - Student sidebar navigation
- `AdminSidebar.tsx` - Admin sidebar navigation
- `TeacherSidebar.tsx` - Teacher sidebar navigation
- `BendaharaSidebar.tsx` - Bendahara sidebar navigation

### `/forms`
Form components and modals:
- `StudentModal.tsx` - Modal for adding/editing student data

### `/payment`
Payment-related components:
- `PaymentConfirmation.tsx` - Payment confirmation modal

### `/ui`
General UI components (currently empty, for future use)

## 📝 Usage

Import components using the index files for cleaner imports:

```typescript
// Instead of individual imports
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';

// Use index imports
import { Header, Sidebar } from './components/layout';
```

## 🔄 Adding New Components

1. Place new components in the appropriate folder based on functionality
2. Update the corresponding `index.ts` file to export the new component
3. Follow the existing naming conventions and structure
