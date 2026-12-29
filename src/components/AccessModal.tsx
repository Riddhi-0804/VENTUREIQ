import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import type { AccessMode } from './Navbar';

interface AccessModalProps {
  open: boolean;
  mode: AccessMode;
  onModeChange: (mode: AccessMode) => void;
  onClose: () => void;
}

export function AccessModal({ open, mode, onModeChange, onClose }: AccessModalProps) {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      setError('');
      setSubmitted(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isSignIn = mode === 'signin';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111318]/40 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[430px] rounded-2xl bg-[#fbfcfd] border border-[#111318]/10 shadow-[0_32px_80px_-24px_rgba(15,23,42,0.34)] p-7 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#5b6370] hover:text-[#111318] hover:bg-[#111318]/[0.05] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 mb-6">
          <BrandMark className="w-5 h-5" tone="dark" />
          <span className="text-[13px] font-semibold tracking-[0.14em] text-[#111318]">
            VENTURE<span className="text-[#2c4e7f]">IQ</span>
          </span>
        </div>

        {/* Mode segmented control */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#eef1f4] mb-6">
          <button
            type="button"
            onClick={() => {
              onModeChange('get-started');
              setSubmitted(false);
              setError('');
            }}
            className={`flex-1 py-1.5 text-[13px] font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
              !isSignIn
                ? 'bg-white text-[#111318] shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                : 'text-[#5b6370] hover:text-[#111318]'
            }`}
          >
            Get started
          </button>
          <button
            type="button"
            onClick={() => {
              onModeChange('signin');
              setSubmitted(false);
              setError('');
            }}
            className={`flex-1 py-1.5 text-[13px] font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
              isSignIn
                ? 'bg-white text-[#111318] shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                : 'text-[#5b6370] hover:text-[#111318]'
            }`}
          >
            Sign in
          </button>
        </div>

        {submitted ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="w-9 h-9 text-[#2c4e7f] mx-auto mb-3 stroke-[1.6]" />
            <h3 id="access-modal-title" className="text-[19px] font-semibold text-[#111318] tracking-tight">
              {isSignIn ? 'Sign-in link preview ready' : 'You are on the preview list'}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#5b6370]">
              We noted <span className="font-medium text-[#111318]">{email.trim()}</span>. Account authentication and the live CFO workspace are not connected in this homepage preview yet.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full py-2.5 text-[14px] font-medium text-white bg-[#14171d] hover:bg-[#2c4e7f] rounded-lg transition-colors cursor-pointer"
            >
              Return to homepage
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <h3 id="access-modal-title" className="text-[21px] font-semibold text-[#111318] tracking-tight">
              {isSignIn ? 'Sign in to VENTUREIQ' : 'Request early access'}
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#5b6370]">
              {isSignIn
                ? 'Preview access only — no live account backend is active on this build.'
                : 'Reserve your founder spot ahead of the full financial workspace release.'}
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="viq-email" className="block text-[12.5px] font-medium text-[#3b4250] mb-1.5">
                  Work email
                </label>
                <input
                  id="viq-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="founder@startup.com"
                  className="w-full px-3.5 py-2.5 text-[14px] text-[#111318] bg-white border border-[#111318]/14 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2c4e7f]/30 focus:border-[#2c4e7f] transition-colors"
                />
              </div>

              {!isSignIn && (
                <div>
                  <label htmlFor="viq-company" className="block text-[12.5px] font-medium text-[#3b4250] mb-1.5">
                    Company name
                  </label>
                  <input
                    id="viq-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Labs"
                    className="w-full px-3.5 py-2.5 text-[14px] text-[#111318] bg-white border border-[#111318]/14 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2c4e7f]/30 focus:border-[#2c4e7f] transition-colors"
                  />
                </div>
              )}

              {error && (
                <p role="alert" className="text-[12.5px] text-[#9f2c2c]">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="mt-6 w-full py-2.5 text-[14px] font-medium text-white bg-[#14171d] hover:bg-[#2c4e7f] rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2c4e7f]/45 focus-visible:ring-offset-2"
            >
              {isSignIn ? 'Continue' : 'Request access'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
