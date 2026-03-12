import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner, EmptyState } from '../components/UI';
import JobCard from '../components/JobCard';
import { User, FileText, Bookmark, Plus, Trash2, Briefcase, CheckCircle, Clock, XCircle } from 'lucide-react';

const statusStyles = {
  Pending: 'badge-yellow', Reviewed: 'badge-blue', Shortlisted: 'badge-green',
  Rejected: 'badge-red', Hired: 'badge-green',
};
const statusIcons = { Pending: Clock, Reviewed: FileText, Shortlisted: CheckCircle, Rejected: XCircle, Hired: CheckCircle };

export default function SeekerDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('profile');
  const [profile, setProfile] = useState({ bio: '', skills: '', location: '', phone: '', headline: '', linkedIn: '', github: '' });
  const [applications, setApplications] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);

  useEffect(() => {
    fetchProfile();
    fetchApplications();
    fetchSaved();
  }, []);

  const fetchProfile = async () => {
    try { const { data } = await axios.get('/api/profile/seeker'); setProfile({ ...data, skills: (data.skills || []).join(', ') }); }
    catch { }
  };
  const fetchApplications = async () => {
    setLoading(true);
    try { const { data } = await axios.get('/api/applications/seeker'); setApplications(data); }
    catch { }
    finally { setLoading(false); }
  };
  const fetchSaved = async () => {
    try { const { data } = await axios.get('/api/profile/saved-jobs'); setSavedJobs(data); }
    catch { }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      Object.entries(profile).forEach(([k, v]) => formData.append(k, v));
      if (resumeFile) formData.append('resume', resumeFile);
      await axios.put('/api/profile/seeker', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Profile saved!');
    } catch { toast.error('Failed to save profile'); }
    finally { setSaving(false); }
  };

  const tabs = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'applications', label: `Applications (${applications.length})`, icon: FileText },
    { id: 'saved', label: `Saved Jobs (${savedJobs.length})`, icon: Bookmark },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="page-title">Welcome back, {user?.name}! 👋</h1>
        <p className="text-gray-500 mt-1">Manage your career journey from here</p>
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

      {tab === 'profile' && (
        <div className="card p-6">
          <h2 className="section-title mb-5">Profile Information</h2>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="label">Headline</label><input className="input" placeholder="e.g. Full-stack Developer" value={profile.headline || ''} onChange={e => setProfile(p => ({ ...p, headline: e.target.value }))} /></div>
              <div><label className="label">Location</label><input className="input" placeholder="City, Country" value={profile.location || ''} onChange={e => setProfile(p => ({ ...p, location: e.target.value }))} /></div>
              <div><label className="label">Phone</label><input className="input" placeholder="+91 9999999999" value={profile.phone || ''} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} /></div>
              <div><label className="label">LinkedIn URL</label><input className="input" placeholder="linkedin.com/in/..." value={profile.linkedIn || ''} onChange={e => setProfile(p => ({ ...p, linkedIn: e.target.value }))} /></div>
              <div><label className="label">GitHub URL</label><input className="input" placeholder="github.com/..." value={profile.github || ''} onChange={e => setProfile(p => ({ ...p, github: e.target.value }))} /></div>
              <div><label className="label">Skills <span className="text-gray-400">(comma-separated)</span></label>
                <input className="input" placeholder="React, Node.js, MongoDB..." value={profile.skills || ''} onChange={e => setProfile(p => ({ ...p, skills: e.target.value }))} /></div>
            </div>
            <div><label className="label">Bio</label>
              <textarea className="input h-24 resize-none" placeholder="Tell employers about yourself..." value={profile.bio || ''} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} /></div>
            <div>
              <label className="label">Upload Resume (PDF)</label>
              <input type="file" accept=".pdf" onChange={e => setResumeFile(e.target.files[0])} className="block text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100" />
            </div>
            <button type="submit" disabled={saving} className="btn-primary px-8">{saving ? 'Saving...' : 'Save Profile'}</button>
          </form>
        </div>
      )}

      {tab === 'applications' && (
        <div>
          {loading ? <LoadingSpinner /> : applications.length === 0 ? (
            <EmptyState icon={Briefcase} title="No applications yet" desc="Start applying to jobs in the browse page" />
          ) : (
            <div className="space-y-4">
              {applications.map(app => {
                const Icon = statusIcons[app.status] || Clock;
                return (
                  <div key={app._id} className="card p-5 flex items-start justify-between gap-4">
                    <div>
                      <div className="font-semibold text-gray-900">{app.jobId?.title || 'Position'}</div>
                      <div className="text-sm text-gray-500 mt-0.5">{app.jobId?.location} • {app.jobId?.type}</div>
                      <div className="text-xs text-gray-400 mt-1">Applied {new Date(app.appliedAt).toLocaleDateString()}</div>
                    </div>
                    <span className={`badge ${statusStyles[app.status]} flex items-center gap-1`}>
                      <Icon className="w-3 h-3" />{app.status}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === 'saved' && (
        <div>
          {savedJobs.length === 0 ? (
            <EmptyState icon={Bookmark} title="No saved jobs" desc="Bookmark jobs from the browse page" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedJobs.map(job => <JobCard key={job._id} job={job} />)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
