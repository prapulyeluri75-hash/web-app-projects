import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { Upload, FileSpreadsheet, Trash2, Search, RefreshCw, AlertTriangle, CheckCircle, Shield, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('upload');
  const [certs, setCerts] = useState([]);
  const [total, setTotal] = useState(0);
  const [certLoading, setCertLoading] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);
  const fileInput = useRef();
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => { fetchCerts(); }, []);

  const fetchCerts = async (search = '') => {
    setCertLoading(true);
    try {
      const { data } = await axios.get('/api/admin/certificates', { params: { search, limit: 50 } });
      setCerts(data.certificates);
      setTotal(data.total);
    } catch { toast.error('Failed to load certificates'); }
    finally { setCertLoading(false); }
  };

  const handleUpload = async (file) => {
    if (!file) return;
    if (!file.name.match(/\.(xlsx|xls)$/i)) return toast.error('Only Excel files allowed');
    setUploading(true); setUploadResult(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const { data } = await axios.post('/api/admin/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setUploadResult(data);
      toast.success(`Imported ${data.inserted} certificate(s)!`);
      fetchCerts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally { setUploading(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this certificate?')) return;
    try { await axios.delete(`/api/admin/certificates/${id}`); toast.success('Deleted'); fetchCerts(searchInput); }
    catch { toast.error('Failed to delete'); }
  };

  const handleLogout = () => { logout(); navigate('/admin'); };

  const tabs = [
    { id: 'upload', label: 'Upload Excel', icon: Upload },
    { id: 'manage', label: `All Certificates (${total})`, icon: FileSpreadsheet },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-100 rounded-lg"><Shield className="w-5 h-5 text-primary-700" /></div>
            <div>
              <div className="font-bold text-gray-900">Admin Dashboard</div>
              <div className="text-xs text-gray-400">Certificate Verification System</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600 hidden md:block">👤 {admin?.name}</span>
            <button onClick={handleLogout} className="btn-secondary text-sm py-2 px-3 flex items-center gap-1"><LogOut className="w-4 h-4" /> Logout</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-6 w-fit">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${tab === id ? 'bg-white shadow text-primary-700' : 'text-gray-500 hover:text-gray-700'}`}>
              <Icon className="w-4 h-4" />{label}
            </button>
          ))}
        </div>

        {tab === 'upload' && (
          <div className="max-w-2xl">
            <div className="card p-6 mb-6">
              <h2 className="section-title mb-4">Upload Certificate Data (Excel)</h2>
              <p className="text-sm text-gray-500 mb-4">Upload a <strong>.xlsx</strong> file with columns: <code className="bg-gray-100 px-1 py-0.5 rounded text-xs">certificate_id, student_name, internship_domain, start_date, end_date</code></p>

              {/* Drop zone */}
              <div
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={e => { e.preventDefault(); setDragOver(false); handleUpload(e.dataTransfer.files[0]); }}
                onClick={() => fileInput.current.click()}
                className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition ${dragOver ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'}`}>
                <FileSpreadsheet className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="font-semibold text-gray-700">Drag & drop Excel file here</p>
                <p className="text-sm text-gray-400 mt-1">or click to browse</p>
                <p className="text-xs text-gray-300 mt-2">.xlsx, .xls · max 10MB</p>
                <input ref={fileInput} type="file" accept=".xlsx,.xls" className="hidden" onChange={e => handleUpload(e.target.files[0])} />
              </div>

              {uploading && (
                <div className="mt-4 flex items-center gap-3 p-3 bg-blue-50 rounded-lg text-sm text-blue-700">
                  <RefreshCw className="w-4 h-4 animate-spin" /> Processing file...
                </div>
              )}
            </div>

            {/* Upload result */}
            {uploadResult && (
              <div className="card p-6">
                <h3 className="section-title mb-4">Upload Results</h3>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {[
                    { label: 'Total Rows', value: uploadResult.total, color: 'text-gray-900' },
                    { label: 'Inserted', value: uploadResult.inserted, color: 'text-green-700' },
                    { label: 'Skipped', value: uploadResult.skipped, color: 'text-red-600' },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className={`text-2xl font-bold ${color}`}>{value}</div>
                      <div className="text-xs text-gray-500 mt-1">{label}</div>
                    </div>
                  ))}
                </div>
                {uploadResult.errors?.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-red-600 mb-2"><AlertTriangle className="w-4 h-4" /> Errors</div>
                    <div className="max-h-48 overflow-y-auto space-y-1">
                      {uploadResult.errors.map((e, i) => (
                        <div key={i} className="text-xs bg-red-50 border border-red-100 text-red-700 rounded px-3 py-1.5">
                          Row {e.row}{e.certId ? ` (${e.certId})` : ''}: {e.reason}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {tab === 'manage' && (
          <div>
            <div className="flex gap-3 mb-4">
              <div className="flex-1 max-w-sm relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input className="input pl-9" placeholder="Search by ID, name, domain..." value={searchInput} onChange={e => setSearchInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && fetchCerts(searchInput)} />
              </div>
              <button onClick={() => fetchCerts(searchInput)} className="btn-primary px-4 flex items-center gap-1">
                <Search className="w-4 h-4" /> Search
              </button>
              <button onClick={() => { setSearchInput(''); fetchCerts(''); }} className="btn-secondary px-4 flex items-center gap-1">
                <RefreshCw className="w-4 h-4" /> Refresh
              </button>
            </div>

            {certLoading ? (
              <div className="flex justify-center py-16"><RefreshCw className="w-6 h-6 animate-spin text-primary-500" /></div>
            ) : certs.length === 0 ? (
              <div className="text-center py-16 text-gray-400">No certificates found. Upload an Excel file to get started.</div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>{['Certificate ID', 'Student Name', 'Domain', 'Start Date', 'End Date', 'Grade', 'Action'].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">{h}</th>
                    ))}</tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {certs.map(c => (
                      <tr key={c._id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-mono text-xs font-semibold text-primary-700">{c.certificateId}</td>
                        <td className="px-4 py-3 font-medium text-gray-900">{c.studentName}</td>
                        <td className="px-4 py-3 text-gray-600">{c.domain}</td>
                        <td className="px-4 py-3 text-gray-500 text-xs">{new Date(c.startDate).toLocaleDateString()}</td>
                        <td className="px-4 py-3 text-gray-500 text-xs">{new Date(c.endDate).toLocaleDateString()}</td>
                        <td className="px-4 py-3 text-gray-500 text-xs">{c.grade || '—'}</td>
                        <td className="px-4 py-3">
                          <button onClick={() => handleDelete(c._id)} className="text-red-500 hover:text-red-700 transition">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="px-4 py-3 text-xs text-gray-400 border-t">Showing {certs.length} of {total} certificates</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
