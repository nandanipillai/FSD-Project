import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import About from './pages/About';

import AdminDashboard from './pages/admin/Dashboard';
import Students from './pages/admin/Students';
import Teachers from './pages/admin/Teachers';
import Attendance from './pages/admin/Attendance';
import Results from './pages/admin/Results';

import StudentDashboard from './pages/student/StudentDashboard';
import StudentAttendance from './pages/student/StudentAttendance';
import StudentResults from './pages/student/StudentResults';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="/about" element={
            <ProtectedRoute><About /></ProtectedRoute>
          } />

          <Route path="/admin/dashboard" element={
            <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/admin/students" element={
            <ProtectedRoute role="admin"><Students /></ProtectedRoute>
          } />
          <Route path="/admin/teachers" element={
            <ProtectedRoute role="admin"><Teachers /></ProtectedRoute>
          } />
          <Route path="/admin/attendance" element={
            <ProtectedRoute role="admin"><Attendance /></ProtectedRoute>
          } />
          <Route path="/admin/results" element={
            <ProtectedRoute role="admin"><Results /></ProtectedRoute>
          } />

          <Route path="/student/dashboard" element={
            <ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>
          } />
          <Route path="/student/attendance" element={
            <ProtectedRoute role="student"><StudentAttendance /></ProtectedRoute>
          } />
          <Route path="/student/results" element={
            <ProtectedRoute role="student"><StudentResults /></ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
