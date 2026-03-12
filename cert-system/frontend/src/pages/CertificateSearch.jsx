import { useState, useRef } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Search, Download, Award, Calendar, User, BookOpen, Star } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function CertificateSearch() {
  const [certId, setCertId] = useState('');
  const [cert, setCert] = useState(null);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const certRef = useRef(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!certId.trim()) return toast.error('Please enter a Certificate ID');
    setLoading(true); setCert(null);
    try {
      const { data } = await axios.get(`/api/certificates/${certId.trim()}`);
      setCert(data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Certificate not found');
    } finally { setLoading(false); }
  };

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

  const handleDownloadPDF = async () => {
    if (!certRef.current) return;
    setDownloading(true);
    try {
      await axios.post(`/api/certificates/${cert.certificateId}/log-download`).catch(() => {});
      const canvas = await html2canvas(certRef.current, { scale: 2, useCORS: true, backgroundColor: '#fff' });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
      const w = pdf.internal.pageSize.getWidth();
      const h = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, 'PNG', 0, 0, w, h);
      pdf.save(`Certificate-${cert.certificateId}.pdf`);
      toast.success('Certificate downloaded!');
    } catch { toast.error('Download failed'); }
    finally { setDownloading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50/20">
      {/* Hero Search */}
      <div className="bg-gradient-to-br from-primary-700 via-primary-600 to-accent-500 text-white py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex p-4 bg-white/20 rounded-2xl mb-6">
            <Award className="w-10 h-10" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Certificate Verification</h1>
          <p className="text-green-100 text-lg mb-10">Enter your unique Certificate ID to view and download your internship certificate.</p>
          <form onSubmit={handleSearch} className="flex gap-2 max-w-lg mx-auto">
            <input
              className="flex-1 px-5 py-3.5 rounded-xl text-gray-900 text-base focus:outline-none focus:ring-2 focus:ring-white/50 shadow-lg"
              placeholder="Enter Certificate ID (e.g. CERT-2024-001)"
              value={certId}
              onChange={e => setCertId(e.target.value.toUpperCase())}
            />
            <button type="submit" disabled={loading} className="bg-white text-primary-700 hover:bg-green-50 font-bold px-6 py-3.5 rounded-xl shadow-lg transition flex items-center gap-2 whitespace-nowrap">
              <Search className="w-5 h-5" />
              {loading ? 'Searching...' : 'Verify'}
            </button>
          </form>
        </div>
      </div>

      {/* Result */}
      {cert && (
        <div className="max-w-5xl mx-auto px-4 py-12">
          <div className="flex justify-end mb-4">
            <button onClick={handleDownloadPDF} disabled={downloading} className="btn-primary flex items-center gap-2">
              <Download className="w-4 h-4" />
              {downloading ? 'Generating PDF...' : 'Download Certificate (PDF)'}
            </button>
          </div>

          {/* Certificate Visual */}
          <div ref={certRef} className="bg-white rounded-none shadow-2xl" style={{ width: '100%', aspectRatio: '1.414', position: 'relative', overflow: 'hidden', fontFamily: 'Georgia, serif' }}>
            {/* Border decoration */}
            <div style={{ position: 'absolute', inset: '12px', border: '3px solid #15803d', borderRadius: '4px' }} />
            <div style={{ position: 'absolute', inset: '16px', border: '1px solid #22c55e', borderRadius: '2px' }} />

            {/* Header */}
            <div style={{ padding: '48px 64px 24px', textAlign: 'center' }}>
              <div style={{ fontSize: '11px', letterSpacing: '6px', color: '#15803d', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>AMDOX</div>
              <div style={{ fontSize: '32px', fontWeight: 700, color: '#1a2e1a', marginTop: '8px', letterSpacing: '2px' }}>Certificate of Completion</div>
              <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '8px', fontFamily: 'Inter, sans-serif' }}>This is to certify that</div>
            </div>

            {/* Name */}
            <div style={{ textAlign: 'center', padding: '0 64px', marginTop: '4px' }}>
              <div style={{ fontSize: '42px', fontWeight: 700, color: '#15803d', fontFamily: 'Georgia, serif', borderBottom: '2px solid #22c55e', paddingBottom: '8px', display: 'inline-block' }}>
                {cert.studentName}
              </div>
            </div>

            {/* Body */}
            <div style={{ textAlign: 'center', padding: '16px 80px', color: '#374151', fontSize: '15px', lineHeight: '1.8', fontFamily: 'Inter, sans-serif' }}>
              <p>has successfully completed the internship program in</p>
              <p style={{ fontSize: '22px', fontWeight: 700, color: '#1a2e1a', fontFamily: 'Georgia, serif', margin: '8px 0' }}>
                {cert.domain}
              </p>
              <p>from <strong>{formatDate(cert.startDate)}</strong> to <strong>{formatDate(cert.endDate)}</strong></p>
              {cert.durationWeeks && <p style={{ marginTop: '4px', color: '#6b7280' }}>Duration: {cert.durationWeeks} weeks</p>}
              {cert.grade && <p style={{ marginTop: '4px', color: '#6b7280' }}>Performance: <strong>{cert.grade}</strong></p>}
            </div>

            {/* Footer */}
            <div style={{ position: 'absolute', bottom: '40px', left: 0, right: 0, display: 'flex', justifyContent: 'space-between', padding: '0 80px', fontFamily: 'Inter, sans-serif' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ borderTop: '1px solid #9ca3af', paddingTop: '6px', fontSize: '11px', color: '#6b7280' }}>Authorized Signature</div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: '#374151' }}>Amdox</div>
              </div>
              <div style={{ textAlign: 'center', fontSize: '11px', color: '#9ca3af' }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#15803d', marginBottom: '2px' }}>Certificate ID</div>
                <div style={{ fontFamily: 'monospace', fontSize: '13px', color: '#374151' }}>{cert.certificateId}</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ borderTop: '1px solid #9ca3af', paddingTop: '6px', fontSize: '11px', color: '#6b7280' }}>Issue Date</div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: '#374151' }}>{formatDate(cert.createdAt)}</div>
              </div>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { icon: User, label: 'Student Name', value: cert.studentName },
              { icon: BookOpen, label: 'Domain', value: cert.domain },
              { icon: Calendar, label: 'Duration', value: `${formatDate(cert.startDate)} → ${formatDate(cert.endDate)}` },
              { icon: Star, label: 'Performance', value: cert.grade || 'Completed' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="card p-4 text-center">
                <Icon className="w-5 h-5 text-primary-500 mx-auto mb-2" />
                <div className="text-xs text-gray-400 mb-1">{label}</div>
                <div className="text-sm font-semibold text-gray-800">{value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Info Section */}
      {!cert && !loading && (
        <div className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '1', title: 'Enter Your ID', desc: 'Type in your unique Certificate ID received from Amdox after your internship.', color: 'bg-green-100 text-green-700' },
              { step: '2', title: 'Verify Instantly', desc: 'Our system searches the database and validates your certificate in real-time.', color: 'bg-blue-100 text-blue-700' },
              { step: '3', title: 'Download PDF', desc: 'View a beautifully formatted certificate and download it as a PDF to share.', color: 'bg-purple-100 text-purple-700' },
            ].map(({ step, title, desc, color }) => (
              <div key={step} className="card p-6 text-center">
                <div className={`inline-flex w-10 h-10 rounded-full ${color} items-center justify-center font-bold text-lg mb-4`}>{step}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
