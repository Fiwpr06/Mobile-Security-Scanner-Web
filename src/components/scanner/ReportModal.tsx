import React, { useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { Spinner } from '@/components/ui/Spinner';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
  status: string;
}

export const ReportModal: React.FC<ReportModalProps> = ({ isOpen, onClose, url, status }) => {
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.post('/api/v1/report', { url, status, description });
      toast.success('Report submitted successfully. Thank you!');
      setDescription('');
      onClose();
    } catch (error) {
      console.error('Failed to submit report', error);
      toast.error('Failed to submit report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg-primary/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-bg-surface border border-border rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-4 border-b border-border bg-bg-elevated/50">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-suspicious" />
            <h2 className="text-lg font-semibold text-text-primary">Report False Negative/Positive</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-md text-text-muted hover:text-text-primary hover:bg-border transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1">Target URL</label>
            <input 
              type="text" 
              value={url} 
              readOnly 
              className="w-full px-3 py-2 bg-bg-elevated border border-border rounded-lg text-text-muted font-mono text-sm cursor-not-allowed"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1">Current Status</label>
            <input 
              type="text" 
              value={status} 
              readOnly 
              className="w-full px-3 py-2 bg-bg-elevated border border-border rounded-lg text-text-muted text-sm cursor-not-allowed"
            />
          </div>
          
          <div>
            <label htmlFor="report-desc" className="block text-sm font-medium text-text-primary mb-1">
              Description (Optional)
            </label>
            <textarea
              id="report-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Please explain why you believe this classification is incorrect..."
              className="w-full px-3 py-2 bg-bg-primary border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all min-h-[100px] resize-y"
            />
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button 
              type="button" 
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg border border-border hover:bg-bg-elevated text-text-primary transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-dark text-white font-medium transition-colors flex items-center min-w-[100px] justify-center disabled:opacity-70"
            >
              {isSubmitting ? <Spinner size="sm" /> : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
