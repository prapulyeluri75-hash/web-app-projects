import { Link } from 'react-router-dom';
import { Briefcase, Search, TrendingUp, Shield, Star, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const features = [
  { icon: Search, title: 'Smart Job Search', desc: 'Filter by keyword, location, salary, and job type to find your perfect match.', color: 'text-blue-500', bg: 'bg-blue-50' },
  { icon: Briefcase, title: 'Easy Applications', desc: 'Apply in seconds with your stored profile and resume, track every application.', color: 'text-purple-500', bg: 'bg-purple-50' },
  { icon: TrendingUp, title: 'Career Growth', desc: 'Get noticed by top employers and take the next step in your career.', color: 'text-green-500', bg: 'bg-green-50' },
  { icon: Shield, title: 'Verified Employers', desc: 'Every employer is reviewed. Apply with confidence.', color: 'text-yellow-500', bg: 'bg-yellow-50' },
];

export default function Home() {
  const { user } = useAuth();
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary-700 via-primary-600 to-blue-500 text-white">
        <div className="max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <Star className="w-4 h-4 text-yellow-300" />
              <span>Trusted by 10,000+ job seekers</span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-6">
              Find your dream job <br />
              <span className="text-yellow-300">faster than ever</span>
            </h1>
            <p className="text-xl text-blue-100 mb-10 max-w-xl">
              Connect with top employers, showcase your skills, and land the role you deserve — all in one powerful platform.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/jobs" className="bg-white text-primary-700 hover:bg-blue-50 font-bold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2">
                <Search className="w-5 h-5" /> Browse Jobs
              </Link>
              {!user && (
                <Link to="/register" className="bg-white/20 hover:bg-white/30 border-2 border-white/50 text-white font-bold px-8 py-3.5 rounded-xl transition-all flex items-center gap-2">
                  Get Started <ArrowRight className="w-5 h-5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[['10,000+', 'Active Jobs'], ['5,000+', 'Companies'], ['50,000+', 'Job Seekers'], ['95%', 'Success Rate']].map(([val, label]) => (
              <div key={label}>
                <div className="text-3xl font-extrabold text-primary-700">{val}</div>
                <div className="text-sm text-gray-500 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Why choose JobPortal?</h2>
        <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">Everything you need to accelerate your career journey.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc, color, bg }) => (
            <div key={title} className="card p-6 text-center hover:-translate-y-1 transition-transform duration-200">
              <div className={`inline-flex p-3 rounded-xl ${bg} mb-4`}>
                <Icon className={`w-7 h-7 ${color}`} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to take the next step?</h2>
          <p className="text-gray-400 mb-8">Join thousands of professionals who found their dream jobs through our platform.</p>
          <div className="flex flex-wrap justify-center gap-4">
            {!user ? (
              <>
                <Link to="/register?role=seeker" className="btn-primary px-8 py-3">I'm looking for a job</Link>
                <Link to="/register?role=employer" className="bg-white text-gray-900 hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg transition">I'm hiring</Link>
              </>
            ) : (
              <Link to={user.role === 'employer' ? '/dashboard/employer' : '/dashboard/seeker'} className="btn-primary px-8 py-3">Go to Dashboard</Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
