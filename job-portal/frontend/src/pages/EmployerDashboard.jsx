import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner, EmptyState } from '../components/UI';
import { Building2, Plus, Trash2, Eye, Edit, Users, Briefcase, CheckCircle, X } from 'lucide-react';

const JOB_STATUSES = ['Pending', 'Reviewed', 'Shortlisted', 'Rejected', 'Hired'];

export default function EmployerDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('listings');
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [profile, setProfile] = useState({ companyName: '', industry: '', website: '', description: '', location: '', email: '', phone: '' });
  const [showJobForm, setShowJobForm] = useState(false);
  const [editJob, setEditJob] = useState(null);
  const [jobForm, setJobForm] = useState({ title: '', description: '', qualifications: '', responsibilities: '', location: '', type: 'Full-time', salaryMin: '', salaryMax: '', category: '' });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchJobs(); fetchApplications(); fetchProfile(); }, []);

  const fetchJobs = async () => {
    setLoading(true);
    try { const { data } = await axios.get('/api/jobs/employer/my-listings'); setJobs(data); }
    catch { }
    finally { setLoading(false); }
  };
  const fetchApplications = async () => {
    try { const { data } = await axios.get('/api/applications/employer'); setApplications(data); }
    catch { }
  };
  const fetchProfile = async () => {
    try { const { data } = await axios.get('/api/profile/employer'); setProfile(data); }
    catch { }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault(); setSaving(true);
    try { await axios.put('/api/profile/employer', profile); toast.success('Company profile saved!'); }
    catch { toast.error('Failed to save'); }
    finally { setSaving(false); }
  };

  const openNewJob = () => { setEditJob(null); setJobForm({ title: '', description: '', qualifications: '', responsibilities: '', location: '', type: 'Full-time', salaryMin: '', salaryMax: '', category: '' }); setShowJobForm(true); };
  const openEditJob = (job) => { setEditJob(job); setJobForm({ title: job.title, description: job.description, qualifications: job.qualifications || '', responsibilities: job.responsibilities || '', location: job.location, type: job.type, salaryMin: job.salaryMin || '', salaryMax: job.salaryMax || '', category: job.category || '' }); setShowJobForm(true); };

  const handleSaveJob = async (e) => {
    e.preventDefault();
    try {
      if (editJob) { await axios.put(`/api/jobs/${editJob._id}`, jobForm); toast.success('Job updated!'); }
      else { await axios.post('/api/jobs', jobForm); toast.success('Job posted! 🎉'); }
      setShowJobForm(false); fetchJobs();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to save job'); }
  };

  const handleDeleteJob = async (id) => {
    if (!confirm('Delete this job?')) return;
    try { await axios.delete(`/api/jobs/${id}`); toast.success('Job deleted'); fetchJobs(); }
    catch { toast.error('Failed to delete'); }
  };

  const handleStatusChange = async (appId, status) => {
    try {
      await axios.put(`/api/applications/${appId}/status`, { status });
      setApplications(apps => apps.map(a => a._id === appId ? { ...a, status } : a));
      toast.success('Status updated');
    } catch { toast.error('Failed to update status'); }
  };

  const tabs = [
    { id: 'listings', label: `My Listings (${jobs.length})`, icon: Briefcase },
    { id: 'applicants', label: `Applicants (${applications.length})`, icon: Users },
    { id: 'profile', label: 'Company Profile', icon: Building2 },
  ];

  const statusColors = { Pending: 'badge-yellow', Reviewed: 'badge-blue', Shortlisted: 'badge-green', Rejected: 'badge-red', Hired: 'badge-green' };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="page-title">Employer Dashboard</h1>
          <p className="text-gray-500 mt-1">{profile.companyName || user?.name}</p>
        </div>
        {tab === 'listings' && (
          <button onClick={openNewJob} className="btn-primary flex items-center gap-2"><Plus className="w-4 h-4" /> Post New Job</button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-6 w-fit">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${tab === id ? 'bg-white shadow text-primary-700' : 'text-gray-500 hover:text-gray-700'}`}>
            <Icon className="w-4 h-4" />{label}
          </button>
        ))}
      </div>

      {/* Job Form Modal */}
      {showJobForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="section-title">{editJob ? 'Edit Job' : 'Post New Job'}</h2>
              <button onClick={() => setShowJobForm(false)}><X className="w-5 h-5 text-gray-400 hover:text-gray-600" /></button>
            </div>
            <form onSubmit={handleSaveJob} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2"><label className="label">Job Title *</label><input className="input" required value={jobForm.title} onChange={e => setJobForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. Senior React Developer" /></div>
                <div><label className="label">Location *</label><input className="input" required value={jobForm.location} onChange={e => setJobForm(f => ({ ...f, location: e.target.value }))} placeholder="e.g. Bengaluru" /></div>
                <div><label className="label">Job Type</label>
                  <select className="input" value={jobForm.type} onChange={e => setJobForm(f => ({ ...f, type: e.target.value }))}>
                    {['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div><label className="label">Min Salary (₹)</label><input className="input" type="number" value={jobForm.salaryMin} onChange={e => setJobForm(f => ({ ...f, salaryMin: e.target.value }))} placeholder="e.g. 500000" /></div>
                <div><label className="label">Max Salary (₹)</label><input className="input" type="number" value={jobForm.salaryMax} onChange={e => setJobForm(f => ({ ...f, salaryMax: e.target.value }))} placeholder="e.g. 800000" /></div>
                <div className="md:col-span-2"><label className="label">Description *</label><textarea className="input h-28 resize-none" required value={jobForm.description} onChange={e => setJobForm(f => ({ ...f, description: e.target.value }))} placeholder="Describe the role and what you're looking for..." /></div>
                <div className="md:col-span-2"><label className="label">Qualifications</label><textarea className="input h-20 resize-none" value={jobForm.qualifications} onChange={e => setJobForm(f => ({ ...f, qualifications: e.target.value }))} placeholder="Required qualifications..." /></div>
                <div className="md:col-span-2"><label className="label">Responsibilities</label><textarea className="input h-20 resize-none" value={jobForm.responsibilities} onChange={e => setJobForm(f => ({ ...f, responsibilities: e.target.value }))} placeholder="Key responsibilities..." /></div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn-primary flex-1 py-3">{editJob ? 'Update Job' : 'Post Job'}</button>
                <button type="button" onClick={() => setShowJobForm(false)} className="btn-secondary px-6">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {tab === 'listings' && (
        <div>
          {loading ? <LoadingSpinner /> : jobs.length === 0 ? (
            <EmptyState icon={Briefcase} title="No jobs posted yet" desc="Post your first job listing to attract candidates" />
          ) : (
            <div className="space-y-4">
              {jobs.map(job => (
                <div key={job._id} className="card p-5 flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <div className="font-semibold text-gray-900">{job.title}</div>
                    <div className="text-sm text-gray-500">{job.location} • {job.type}</div>
                    <span className={`badge mt-1 ${job.status === 'open' ? 'badge-green' : 'badge-red'}`}>{job.status}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => openEditJob(job)} className="btn-secondary text-sm py-1.5 px-3 flex items-center gap-1"><Edit className="w-3.5 h-3.5" />Edit</button>
                    <button onClick={() => handleDeleteJob(job._id)} className="btn-danger text-sm py-1.5 px-3 flex items-center gap-1"><Trash2 className="w-3.5 h-3.5" />Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'applicants' && (
        <div>
          {applications.length === 0 ? (
            <EmptyState icon={Users} title="No applications yet" desc="Applications will appear here once candidates apply" />
          ) : (
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>{['Candidate', 'Job', 'Applied', 'Status', 'Action'].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {applications.map(app => (
                    <tr key={app._id} className="hover:bg-gray-50">
                      <td className="px-4 py-3"><div className="font-medium">{app.seekerId?.name}</div><div className="text-gray-400 text-xs">{app.seekerId?.email}</div></td>
                      <td className="px-4 py-3 text-gray-600">{app.jobId?.title}</td>
                      <td className="px-4 py-3 text-gray-400">{new Date(app.appliedAt).toLocaleDateString()}</td>
                      <td className="px-4 py-3"><span className={`badge ${statusColors[app.status]}`}>{app.status}</span></td>
                      <td className="px-4 py-3">
                        <select className="input text-xs py-1 px-2 w-32" value={app.status} onChange={e => handleStatusChange(app._id, e.target.value)}>
                          {JOB_STATUSES.map(s => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'profile' && (
        <div className="card p-6">
          <h2 className="section-title mb-5">Company Profile</h2>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="label">Company Name *</label><input className="input" required value={profile.companyName || ''} onChange={e => setProfile(p => ({ ...p, companyName: e.target.value }))} placeholder="Acme Corp" /></div>
              <div><label className="label">Industry</label><input className="input" value={profile.industry || ''} onChange={e => setProfile(p => ({ ...p, industry: e.target.value }))} placeholder="Technology, Finance..." /></div>
              <div><label className="label">Website</label><input className="input" value={profile.website || ''} onChange={e => setProfile(p => ({ ...p, website: e.target.value }))} placeholder="https://yourcompany.com" /></div>
              <div><label className="label">Location</label><input className="input" value={profile.location || ''} onChange={e => setProfile(p => ({ ...p, location: e.target.value }))} placeholder="City, Country" /></div>
              <div><label className="label">Contact Email</label><input className="input" type="email" value={profile.email || ''} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} placeholder="hr@company.com" /></div>
              <div><label className="label">Phone</label><input className="input" value={profile.phone || ''} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} /></div>
            </div>
            <div><label className="label">Company Description</label><textarea className="input h-24 resize-none" value={profile.description || ''} onChange={e => setProfile(p => ({ ...p, description: e.target.value }))} placeholder="Tell candidates about your company..." /></div>
            <button type="submit" disabled={saving} className="btn-primary px-8">{saving ? 'Saving...' : 'Save Profile'}</button>
          </form>
        </div>
      )}
    </div>
  );
}
