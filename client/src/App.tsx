import { Routes, Route, Navigate } from 'react-router-dom';
import StudentDashboard from './pages/student/Dashboard';
import TeacherDashboard from './pages/teacher/Dashboard';
import AdminDashboard from './pages/admin/Dashboard';
import ParentDashboard from './pages/parent/Dashboard';
import Login from './pages/auth/Login';
import Settings from './pages/Settings';
import ProtectedRoute from './components/shared/ProtectedRoute';
import DashboardLayout from './components/shared/DashboardLayout';
import { useAuth } from './context/auth-context';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Protected Routes Wrapper */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<HomeRedirect />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/student/*" element={<ProtectedRoute allowedRoles={['student']}><StudentDashboard /></ProtectedRoute>} />
          <Route path="/teacher/*" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherDashboard /></ProtectedRoute>} />
          <Route path="/admin/*" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/parent/*" element={<ProtectedRoute allowedRoles={['parent']}><ParentDashboard /></ProtectedRoute>} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function HomeRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;

  switch (user.role) {
    case 'student': return <Navigate to="/student" />;
    case 'teacher': return <Navigate to="/teacher" />;
    case 'admin': return <Navigate to="/admin" />;
    case 'parent': return <Navigate to="/parent" />;
    default: return <div>Unknown Role</div>;
  }
}

export default App;
