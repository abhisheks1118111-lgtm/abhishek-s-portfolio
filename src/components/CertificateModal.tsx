import { useEffect } from 'react';
import { Award, Building2, Calendar, FileBadge2, Hash, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CertificateItem } from '../data/certifications';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate preview: ${certificate.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061A37]/80 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded border border-[#174A86] bg-white shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-[#061A37] px-6 py-4 text-white border-b border-[#174A86]">
              <div className="flex items-center gap-2.5">
                <FileBadge2 className="h-5 w-5 text-[#E8B64C]" />
                <span className="font-mono text-xs uppercase tracking-widest text-[#E8B64C]">
                  {certificate.code} // CERTIFICATE PREVIEW
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="rounded p-1 text-slate-300 hover:bg-[#174A86] hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5">
              {/* Document Placeholder Preview Frame */}
              <div className="relative rounded border border-dashed border-[#174A86] bg-[#F4F7FB] p-8 text-center">
                <div className="mx-auto max-w-md border border-[#DCE4F0] bg-white p-6 shadow-sm">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-sm bg-[#061A37] text-[#E8B64C]">
                    <Award className="h-6 w-6" />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#174A86]">
                    CERTIFICATE RECORD
                  </p>
                  <h4 className="mt-2 font-display text-lg font-bold text-[#061A37]">
                    {certificate.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-600">
                    {certificate.issuingOrganization}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#DCE4F0] font-mono text-[11px] text-slate-500">
                    {certificate.previewPlaceholderText}
                  </div>
                </div>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="rounded border border-[#DCE4F0] bg-[#F4F7FB] p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-slate-500 mb-1">
                    <Building2 className="h-3.5 w-3.5 text-[#174A86]" />
                    <span>Issuing Org</span>
                  </div>
                  <p className="font-medium text-[#061A37]">
                    {certificate.issuingOrganization}
                  </p>
                </div>

                <div className="rounded border border-[#DCE4F0] bg-[#F4F7FB] p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-slate-500 mb-1">
                    <Calendar className="h-3.5 w-3.5 text-[#174A86]" />
                    <span>Issue Date</span>
                  </div>
                  <p className="font-medium text-[#061A37]">{certificate.issueDate}</p>
                </div>

                <div className="rounded border border-[#DCE4F0] bg-[#F4F7FB] p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-slate-500 mb-1">
                    <Hash className="h-3.5 w-3.5 text-[#174A86]" />
                    <span>Credential ID</span>
                  </div>
                  <p className="font-medium text-[#061A37]">{certificate.credentialId}</p>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {certificate.description}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-[#DCE4F0]">
                <span className="font-mono text-[11px] text-slate-500">
                  Update image &amp; IDs in src/data/certifications.ts
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded bg-[#061A37] px-4 py-2 font-display text-xs font-semibold text-white hover:bg-[#174A86] transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
