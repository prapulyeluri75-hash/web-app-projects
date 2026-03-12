import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner } from '../components/UI';
import { MapPin, Clock, DollarSign, Building2, Calendar, ArrowLeft } from 'lucide-react';

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [showApply, setShowApply] = useState(false);
  const [coverNote, setCoverNote] = useState('');

  useEffect(() => {
    axios.get(`/api/jobs/${id}`).then(({ data }) => setJob(data)).catch(() => navigate('/jobs')).finally(() => setLoading(false));
  }, [id]);

  const handleApply = async () => {
    if (!user) { toast.error('Please login to apply'); return navigate('/login'); }
    if (user.role !== 'seeker') return toast.error('Only job seekers can apply');
    setApplying(true);
    try {
      await axios.post('/api/applications', { jobId: id, coverNote });
      setApplied(true);
      setShowApply(false);
      toast.success('Application submitted successfully! 🎉');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to apply');
    } finally { setApplying(false); }
  };

  if (loading) return <LoadingSpinner />;
  if (!job) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => navigate('/jobs')} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6 transition">
        <ArrowLeft className="w-4 h-4" /> Back to Jobs
      </button>

      <div className="card p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">{job.title}</h1>
            <div className="flex items-center gap-1 text-gray-500">
              <Building2 className="w-4 h-4" />
              <span>{job.employerId?.name || 'Company'}</span>
            </div>
          </div>
          <span className={`badge ${job.status === 'open' ? 'badge-green' : 'badge-red'} text-sm px-3 py-1`}>
            {job.status === 'open' ? '✅ Open' : '🔒 Closed'}
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4 text-primary-500" />{job.location}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="w-4 h-4 text-primary-500" />{job.type}
          </div>
          {(job.salaryMin || job.salaryMax) && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <DollarSign className="w-4 h-4 text-primary-500" />
              {job.salaryMin ? `₹${(job.salaryMin/1000).toFixed(0)}k` : ''}
              {job.salaryMax ? ` – ₹${(job.salaryMax/1000).toFixed(0)}k` : ''}
            </div>
          )}
          {job.deadline && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4 text-primary-500" />
              Deadline: {new Date(job.deadline).toLocaleDateString()}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="section-title mb-3">Job Description</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{job.description}</p>
          </div>
          {job.qualifications && (
            <div>
              <h2 className="section-title mb-3">Qualifications</h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{job.qualifications}</p>
            </div>
          )}
          {job.responsibilities && (
            <div>
              <h2 className="section-title mb-3">Responsibilities</h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{job.responsibilities}</p>
            </div>
          )}
        </div>

        {/* Apply section */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          {applied ? (
            <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 text-center font-semibold">
              ✅ You've applied for this job! Check your dashboard for updates.
            </div>
          ) : job.status === 'open' && user?.role === 'seeker' ? (
            <div>
              {!showApply ? (
                <button onClick={() => setShowApply(true)} className="btn-primary w-full py-3 text-base">
                  Apply for this Position
                </button>
              ) : (
                <div className="space-y-4">
                  <label className="label">Cover Note (optional)</label>
                  <textarea className="input h-28 resize-none" placeholder="Why are you a great fit for this role?" value={coverNote} onChange={e => setCoverNote(e.target.value)} />
                  <div className="flex gap-3">
                    <button onClick={handleApply} disabled={applying} className="btn-primary flex-1 py-3">
                      {applying ? 'Submitting...' : 'Submit Application'}
                    </button>
                    <button onClick={() => setShowApply(false)} className="btn-secondary px-6">Cancel</button>
                  </div>
                </div>
              )}
            </div>
          ) : !user ? (
            <button onClick={() => navigate('/login')} className="btn-primary w-full py-3">Login to Apply</button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
