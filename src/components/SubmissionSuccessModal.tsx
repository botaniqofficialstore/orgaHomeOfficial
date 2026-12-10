import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';

export interface SubmissionSummaryRow {
  label: string;
  value: string;
}

export interface SubmissionSuccessData {
  referenceId: string;
  microTag?: string;
  title: string;
  details: SubmissionSummaryRow[];
}

interface SubmissionSuccessModalProps {
  data: SubmissionSuccessData | null;
  onClose: () => void;
}

export default function SubmissionSuccessModal({ data, onClose }: SubmissionSuccessModalProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setCopied(false);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  }, [data]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!data) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [data, onClose]);

  const handleCopyRef = async () => {
    if (!data) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(data.referenceId);
      }
    } catch {
      // Clipboard API may be blocked on insecure origins; fail silently.
    }
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {data && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#0F1114]/45 p-4 backdrop-blur-[6px]"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="submission-success-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="relative w-full max-w-[410px] rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_24px_64px_rgba(15,17,20,0.18)] sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close confirmation modal"
              className="absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#9CA3AF] transition-colors hover:bg-black/[0.05] hover:text-[#14171A]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Centered Minimalist Confirmation Header */}
            <div className="flex flex-col items-center pt-1 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F1114] text-white ring-[6px] ring-[#F4F4F5]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M5 13l4 4L19 7"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.35, delay: 0.1, ease: 'easeOut' }}
                  />
                </svg>
              </div>

              <h3
                id="submission-success-title"
                className="mt-4 font-heading text-[19px] font-semibold tracking-[-0.02em] text-[#14171A]"
              >
                {data.title}
              </h3>

              <p className="mt-1.5 max-w-[320px] text-[13px] leading-relaxed text-[#6B7280]">
                Logged with our onboarding &amp; support desk (operated by{' '}
                {BRAND_INFO.proprietorName}). Expect a response within 24–48 business hours.
              </p>
            </div>

            {/* Single Unified Receipt Card */}
            <div className="mt-5 divide-y divide-black/[0.05] rounded-2xl border border-black/[0.06] bg-[#F9F9FA] px-4 py-1">
              <div className="flex items-center justify-between gap-3 py-3">
                <span className="text-[12.5px] text-[#6B7280]">Reference ID</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[13px] font-semibold text-[#14171A]">
                    {data.referenceId}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyRef}
                    className="cursor-pointer rounded-md border border-black/[0.08] bg-white px-2 py-0.5 text-[11px] font-medium text-[#374151] transition-colors hover:border-[#14171A] hover:text-[#14171A]"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              {data.details.map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4 py-2.5">
                  <span className="shrink-0 text-[12.5px] text-[#6B7280]">{row.label}</span>
                  <span className="truncate text-right text-[13px] font-medium text-[#14171A]">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Clean Footer Action */}
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full cursor-pointer rounded-xl bg-[#0F1114] py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#FF5252]"
            >
              Done
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
