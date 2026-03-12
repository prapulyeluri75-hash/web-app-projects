import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Jobs from './pages/Jobs';
import JobDetail from './pages/JobDetail';
import SeekerDashboard from './pages/SeekerDashboard';
import EmployerDashboard from './pages/EmployerDashboard';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

const DashboardRouter = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'employer') return <Navigate to="/dashboard/employer" replace />;
  return <Navigate to="/dashboard/seeker" replace />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/jobs/:id" element={<JobDetail />} />
              <Route path="/dashboard" element={<ProtectedRoute><DashboardRouter /></ProtectedRoute>} />
              <Route path="/dashboard/seeker" element={<ProtectedRoute roles={['seeker', 'admin']}><SeekerDashboard /></ProtectedRoute>} />
              <Route path="/dashboard/employer" element={<ProtectedRoute roles={['employer', 'admin']}><EmployerDashboard /></ProtectedRoute>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <footer className="bg-gray-900 text-gray-400 py-6 text-center text-sm">
            <p>© 2025 JobPortal · Amdox · <a href="mailto:support@amdox.in" className="hover:text-white transition">support@amdox.in</a></p>
          </footer>
        </div>
        <Toaster position="top-right" toastOptions={{ className: 'text-sm font-medium' }} />
      </Router>
    </AuthProvider>
  );
}

export default App;
