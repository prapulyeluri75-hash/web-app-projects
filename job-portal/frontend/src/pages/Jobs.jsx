import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import JobCard from '../components/JobCard';
import { LoadingSpinner, EmptyState } from '../components/UI';
import { Search, Filter, X, Briefcase } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'];

export default function Jobs() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savedJobs, setSavedJobs] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [filters, setFilters] = useState({ keyword: '', location: '', type: '', salaryMin: '', salaryMax: '' });
  const [applied, setApplied] = useState({});

  const fetchJobs = async (p = 1) => {
    setLoading(true);
    try {
      const params = { page: p, limit: 9, ...Object.fromEntries(Object.entries(filters).filter(([,v]) => v)) };
      const { data } = await axios.get('/api/jobs', { params });
      setJobs(data.jobs);
      setPages(data.pages);
      setPage(p);
    } catch { toast.error('Failed to load jobs'); }
    finally { setLoading(false); }
  };

  const fetchSaved = async () => {
    if (!user || user.role !== 'seeker') return;
    try { const { data } = await axios.get('/api/profile/saved-jobs'); setSavedJobs(data.map(j => j._id)); }
    catch { }
  };

  useEffect(() => { fetchJobs(); fetchSaved(); }, []);

  const handleSearch = (e) => { e.preventDefault(); fetchJobs(1); };
  const clearFilter = (key) => setFilters(f => ({ ...f, [key]: '' }));

  const handleSave = async (jobId) => {
    if (!user) return toast.error('Please login to save jobs');
    try {
      const { data } = await axios.post(`/api/profile/save-job/${jobId}`);
      setSavedJobs(data.savedJobs);
      toast.success(data.message);
    } catch { toast.error('Failed to save job'); }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="page-title mb-2">Find Your Next Opportunity</h1>
        <p className="text-gray-500">Search through thousands of job listings</p>
      </div>

      {/* Search bar */}
      <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="flex-1 min-w-48">
            <input className="input" placeholder="🔍 Job title, keyword, company..." value={filters.keyword} onChange={e => setFilters(f => ({ ...f, keyword: e.target.value }))} />
          </div>
          <div className="min-w-36">
            <input className="input" placeholder="📍 Location" value={filters.location} onChange={e => setFilters(f => ({ ...f, location: e.target.value }))} />
          </div>
          <div className="min-w-36">
            <select className="input" value={filters.type} onChange={e => setFilters(f => ({ ...f, type: e.target.value }))}>
              <option value="">All Types</option>
              {jobTypes.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="min-w-28">
            <input className="input" type="number" placeholder="Min Salary" value={filters.salaryMin} onChange={e => setFilters(f => ({ ...f, salaryMin: e.target.value }))} />
          </div>
          <button type="submit" className="btn-primary flex items-center gap-2 whitespace-nowrap">
            <Search className="w-4 h-4" /> Search
          </button>
        </div>
        {/* Active filters */}
        {Object.entries(filters).some(([,v]) => v) && (
          <div className="flex flex-wrap gap-2 mt-3">
            {Object.entries(filters).filter(([,v]) => v).map(([k, v]) => (
              <span key={k} className="inline-flex items-center gap-1 bg-primary-50 text-primary-700 text-xs px-2.5 py-1 rounded-full">
                {k}: {v}
                <button onClick={() => clearFilter(k)}><X className="w-3 h-3" /></button>
              </span>
            ))}
          </div>
        )}
      </form>

      {/* Results */}
      {loading ? (
        <LoadingSpinner text="Searching jobs..." />
      ) : jobs.length === 0 ? (
        <EmptyState icon={Briefcase} title="No jobs found" desc="Try adjusting your filters" />
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4">{jobs.length} jobs found</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {jobs.map(job => (
              <JobCard key={job._id} job={job}
                onSave={user?.role === 'seeker' ? handleSave : null}
                isSaved={savedJobs.includes(job._id)} />
            ))}
          </div>
          {/* Pagination */}
          {pages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => fetchJobs(p)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition ${p === page ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                  {p}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
