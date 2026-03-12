import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, LogOut, User, LayoutDashboard, Search } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 text-primary-700 font-bold text-xl">
            <Briefcase className="w-7 h-7" />
            <span>JobPortal</span>
          </Link>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link to="/jobs" className="flex items-center gap-1 hover:text-primary-600 transition"><Search className="w-4 h-4" />Browse Jobs</Link>
            {user && (
              <Link to="/dashboard" className="flex items-center gap-1 hover:text-primary-600 transition">
                <LayoutDashboard className="w-4 h-4" />Dashboard
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="hidden md:block text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">{user.name}</span>
                  <span className="ml-1 badge badge-blue capitalize">{user.role}</span>
                </span>
                <button onClick={handleLogout} className="btn-secondary flex items-center gap-1 text-sm py-2 px-3">
                  <LogOut className="w-4 h-4" />
                  <span className="hidden md:inline">Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-secondary text-sm py-2 px-4">Login</Link>
                <Link to="/register" className="btn-primary text-sm py-2 px-4">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
