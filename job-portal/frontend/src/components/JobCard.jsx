import { MapPin, Clock, DollarSign, Building2, Bookmark, BookmarkCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const typeColors = {
  'Full-time': 'badge-blue',
  'Part-time': 'badge-yellow',
  'Contract': 'badge-purple',
  'Internship': 'badge-green',
  'Remote': 'badge-gray',
};

export default function JobCard({ job, onSave, isSaved }) {
  return (
    <div className="card p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <Link to={`/jobs/${job._id}`} className="text-base font-bold text-gray-900 hover:text-primary-600 transition leading-tight">
            {job.title}
          </Link>
          <div className="flex items-center gap-1 text-sm text-gray-500 mt-0.5">
            <Building2 className="w-3.5 h-3.5" />
            <span>{job.employerId?.name || 'Company'}</span>
          </div>
        </div>
        {onSave && (
          <button onClick={() => onSave(job._id)} className="text-gray-400 hover:text-primary-600 transition mt-0.5 flex-shrink-0">
            {isSaved ? <BookmarkCheck className="w-5 h-5 text-primary-600" /> : <Bookmark className="w-5 h-5" />}
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 text-xs text-gray-500">
        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.type}</span>
        {(job.salaryMin || job.salaryMax) && (
          <span className="flex items-center gap-1">
            <DollarSign className="w-3 h-3" />
            {job.salaryMin ? `₹${(job.salaryMin/1000).toFixed(0)}k` : ''}
            {job.salaryMax ? ` – ₹${(job.salaryMax/1000).toFixed(0)}k` : ''}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between">
        <span className={typeColors[job.type] || 'badge-gray'}>{job.type}</span>
        <Link to={`/jobs/${job._id}`} className="text-sm font-medium text-primary-600 hover:text-primary-700 transition">
          View Details →
        </Link>
      </div>
    </div>
  );
}
