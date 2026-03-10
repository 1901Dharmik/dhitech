# Student Management System

A comprehensive full-stack web application for managing student information and academic performance. Built with Next.js 16, React, MongoDB, and TypeScript with a beautiful blue-themed UI.

## Features

- **Student Management**: Add, view, and manage student profiles with intuitive form dialogs
- **Academic Performance Tracking**: Track student marks across 6 subjects (Math, Science, English, History, Geography, Computer Science)
- **Expandable Student Records**: Click to expand student rows and view detailed mark information with grade indicators
- **Live Dashboard Stats**: Real-time statistics showing total students, class average, and total mark records
- **Visual Grade Indicators**: Progress bars and grade badges (A+, A, B, C, D) for each subject
- **Pagination**: Server-side pagination for efficient data handling with smart page navigation
- **Real-time Calculations**: Automatic calculation of total and average marks per student
- **Responsive Design**: Fully responsive UI for desktop and mobile devices with conditional column visibility
- **Blue Color Palette**: Modern and professional blue-themed design system with gradients and shadows
- **Form Validation**: Client and server-side validation for data integrity

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes, MongoDB, Mongoose
- **HTTP Client**: Axios
- **UI Components**: Radix UI, Lucide Icons
- **State Management**: React Hooks (useState, useEffect, useCallback)
- **Styling**: Tailwind CSS with custom color tokens

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm
- MongoDB Atlas account or local MongoDB instance
- Environment variables configured

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Set up environment variables in `.env.local`:
```env
MONGODB_URI=your_mongodb_connection_string
```

3. Run the development server:
```bash
pnpm dev
```

4. (Recommended) Seed the database with comprehensive dummy data:
```bash
node scripts/seed-db.js
```

This will add 15 sample students (Aarav Patel, Diya Sharma, Rohan Gupta, etc.) with 90 mark records across 6 subjects to your database. Perfect for exploring all features!

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── students/          # Student CRUD endpoints
│   │   └── marks/             # Marks management endpoints
│   ├── page.tsx               # Main dashboard page
│   ├── layout.tsx             # Root layout with metadata
│   └── globals.css            # Global styles and color tokens
├── components/
│   ├── AddStudentForm.tsx      # Dialog form for adding students
│   ├── StudentTable.tsx        # Main table with pagination
│   ├── StudentRow.tsx          # Expandable student row component
│   ├── MarksTable.tsx          # Nested table for viewing marks
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── db.ts                   # MongoDB connection utility
│   ├── models.ts               # Mongoose schemas
│   └── utils.ts                # Utility functions
└── public/                     # Static assets
```

## Database Schema

### Student Model
```typescript
{
  name: string (required)
  studentId: string (unique, required)
  email: string (unique, required)
  phoneNumber: string (optional)
  createdAt: Date
  updatedAt: Date
}
```

### Mark Model
```typescript
{
  studentId: ObjectId (indexed, references Student)
  subject: string (enum: Math, Science, English, History, Geography, Computer Science)
  marksObtained: number (0-100, required)
  createdAt: Date
}
```

## API Endpoints

### Students
- `GET /api/students?page=1&limit=10` - Fetch paginated students
- `POST /api/students` - Create a new student

### Marks
- `GET /api/marks?studentId=STU001` - Fetch all marks for a student
- `POST /api/marks` - Add or update a mark
- `DELETE /api/marks?markId=id` - Delete a mark

## Key Features Explained

### Pagination
- Server-side pagination on the main student table
- 10 students per page by default
- Page number buttons with ellipsis for large page counts
- Previous/Next navigation buttons

### Expandable Rows with Visual Feedback
- Click the chevron icon to expand a student row with smooth animation
- Displays nested marks table with:
  - Subject names with marks (0-100)
  - Progress bars with color coding (Green ≥80, Yellow ≥60, Red <60)
  - Grade badges (A+, A, B, C, D) based on performance
  - Live statistics cards (Total Marks, Average, Subject Count)
- Add marks directly from the expanded view using the dialog form
- Visual grade indicators help identify strong and weak subjects

### Responsive Design
- Mobile-first approach
- Conditional column visibility:
  - Mobile: Name only
  - Tablet (sm): + Student ID, Joined Date
  - Desktop (md): + Email
  - Large Desktop (lg): + Phone Number
- Touch-friendly buttons and spacing
- Flexible grid layouts on marks display

### UI Enhancements
- **Gradient Cards**: Stats cards with subtle blue gradient backgrounds
- **Hover Effects**: Cards and buttons have smooth hover transitions with shadow elevation
- **Progress Bars**: Visual representation of student performance with color-coded feedback
- **Grade Badges**: Emoji-based grade indicators (🟢 A+, 🟡 B, 🔴 D) for quick assessment
- **Loading States**: Animated spinners during data fetching
- **Toast Notifications**: Success/error messages with automatic dismissal
- **Icons**: Lucide icons throughout for better visual communication

### Color Palette
- **Primary**: Blue (#496 0.236 271.057° in OKLch) - Primary actions and accents
- **Accent**: Blue variant (#486 0.231 276.963° in OKLch) - Secondary elements
- **Neutral**: Light backgrounds and borders for contrast
- **Dark Mode**: Blue-tinted dark theme for comfortable night-time viewing
- **Status Colors**: Green (success), Yellow (warning), Red (alert)

## Validation

### Form Validation
- Student name: Required
- Student ID: Required, unique
- Email: Required, valid format, unique
- Phone: Optional, any format
- Marks: 0-100, required
- Total Marks: Must be > 0

### Business Logic
- Prevents duplicate student IDs and emails
- Prevents duplicate marks for the same subject per student
- Auto-updates existing marks if re-submitted for same subject
- Calculates totals and averages on the backend

## Performance Optimizations

- Server-side pagination reduces data transfer
- Lazy loading of marks (only loaded when row is expanded)
- Efficient MongoDB queries with indexes
- Memoized callback functions to prevent unnecessary re-renders
- Tailwind CSS for optimized styling

## Error Handling

- Try-catch blocks in all API routes
- User-friendly toast notifications for errors
- Console error logging for debugging
- HTTP status codes (200, 201, 400, 404, 409, 500)

## Future Enhancements

- Edit student information
- Delete student records with cascade delete for marks
- Export student data to CSV/PDF
- Advanced filtering and search
- Grade assignments based on marks
- Attendance tracking
- Parent/Guardian portal
- SMS/Email notifications
- Analytics and reporting dashboard

## License

This project is created with v0.app and is available for educational purposes.
