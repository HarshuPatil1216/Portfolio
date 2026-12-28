import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, X, Info } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            className="modal-card modal-card--compact"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close resume info dialog"
            >
              <X size={18} />
            </button>

            <div className="resume-modal__icon">
              <FileText size={26} />
            </div>
            <h3 id="resume-modal-title" className="resume-modal__title">
              Resume PDF Not Added Yet
            </h3>
            <p className="resume-modal__text">
              The resume download link is intentionally disabled so you never hit a broken file.
              To enable instant downloads, place your PDF at:
            </p>
            <code className="resume-modal__code">{portfolioData.resume.expectedLocation}</code>
            <p className="resume-modal__note">
              <Info size={15} />
              <span>
                You can also update <code>resume.path</code> inside{' '}
                <code>src/data/portfolioData.js</code> to point to a different file or external URL.
              </span>
            </p>
            <button type="button" className="btn btn--primary" onClick={onClose}>
              Got it
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
