import { useState } from 'react';
import { Award, Building2, Calendar, Eye, FileBadge2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader';
import { CERTIFICATIONS, CertificateItem } from '../data/certifications';
import { CertificateModal } from '../components/CertificateModal';

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 bg-[#F4F7FB] blueprint-grid-light border-b border-[#DCE4F0]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexCode="06"
          eyebrow="Certifications"
          title="Technical & National Certifications"
          subtitle="Structured certificate gallery covering Autodesk Fusion 360 and MyGov India national quiz credentials. Placeholder frames are prepared for verified PDF/image scans."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col rounded border border-[#DCE4F0] bg-white shadow-sm overflow-hidden transition-all hover:border-[#174A86] hover:shadow-md"
            >
              {/* Certificate Visual Preview Header */}
              <div className="relative bg-[#071B38] p-5 border-b border-[#174A86]/50">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] font-semibold text-[#E8B64C]">
                    {cert.code}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-300 border border-[#174A86] bg-[#061A37] px-2 py-0.5 rounded-sm">
                    {cert.category}
                  </span>
                </div>

                {/* Document Preview Placeholder */}
                <div className="rounded border border-dashed border-[#174A86] bg-[#061A37]/80 px-4 py-6 text-center">
                  <FileBadge2 className="h-7 w-7 text-[#E8B64C] mx-auto mb-2" />
                  <p className="font-mono text-[11px] text-slate-300">
                    {cert.previewPlaceholderText}
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#061A37] group-hover:text-[#174A86] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {cert.description}
                  </p>

                  <dl className="mt-4 space-y-2 border-t border-[#DCE4F0] pt-4 text-xs">
                    <div className="flex items-start gap-2">
                      <Building2 className="h-4 w-4 text-[#174A86] shrink-0 mt-0.5" />
                      <div>
                        <dt className="sr-only">Issuing organization</dt>
                        <dd className="font-medium text-[#061A37]">
                          {cert.issuingOrganization}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#174A86] shrink-0" />
                      <div>
                        <dt className="sr-only">Issue date</dt>
                        <dd className="font-mono text-slate-600">{cert.issueDate}</dd>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-[#E8B64C] shrink-0" />
                      <dd className="font-mono text-slate-500">{cert.credentialId}</dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded border border-[#061A37] bg-[#061A37] px-4 py-2.5 font-display text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#174A86] hover:border-[#174A86]"
                  >
                    <Eye className="h-4 w-4 text-[#E8B64C]" />
                    <span>View Certificate</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
