import { Loader2 } from 'lucide-react';

export const LoadingSpinner = ({ text = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-20 gap-3">
    <Loader2 className="w-10 h-10 text-primary-600 animate-spin" />
    <p className="text-gray-500 text-sm">{text}</p>
  </div>
);

export const ErrorMessage = ({ message }) => (
  <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
    {message}
  </div>
);

export const EmptyState = ({ title, desc, icon: Icon }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center gap-3">
    {Icon && <Icon className="w-12 h-12 text-gray-300" />}
    <p className="text-lg font-semibold text-gray-500">{title}</p>
    {desc && <p className="text-sm text-gray-400">{desc}</p>}
  </div>
);
