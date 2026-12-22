import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { AWARD_CATEGORIES, COMPANY_INFO } from '../data/btaData';
import {
  validateInquiryForm,
  type InquiryPayload,
  type InquiryType,
} from '../utils/btaLogic';

interface InquiryModalProps {
  open: boolean;
  initialType: InquiryType;
  initialAwardCategory?: string;
  onClose: () => void;
}

const TYPE_OPTIONS: { id: InquiryType; label: string }[] = [
  { id: 'membership', label: 'Network Membership' },
  { id: 'nomination', label: 'Excellence Awards Nomination' },
  { id: 'training', label: 'Training & Workshop Seat' },
  { id: 'partnership', label: 'Co-Marketing Alliance' },
];

export function InquiryModal({
  open,
  initialType,
  initialAwardCategory = '',
  onClose,
}: InquiryModalProps) {
  const [form, setForm] = useState<InquiryPayload>({
    type: initialType,
    fullName: '',
    email: '',
    organization: '',
    region: 'Asia',
    awardCategory: initialAwardCategory,
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setForm((prev) => ({
        ...prev,
        type: initialType,
        awardCategory: initialAwardCategory || prev.awardCategory,
      }));
      setErrors({});
      setSubmitted(false);
    }
  }, [open, initialType, initialAwardCategory]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = validateInquiryForm(form);
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bta-inquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-lg"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#111219] p-7 text-white shadow-[0_30px_90px_rgba(0,0,0,0.8)] sm:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inquiry dialog"
          className="absolute top-6 right-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/75 transition-colors hover:bg-white hover:text-[#09090D] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#E3C17C]" aria-hidden="true" />
            <h2
              id="bta-inquiry-modal-title"
              className="mt-5 font-display text-3xl uppercase tracking-tight text-white"
            >
              Inquiry Received
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/70">
              Thank you, <span className="font-semibold text-white">{form.fullName}</span>. Your{' '}
              {TYPE_OPTIONS.find((t) => t.id === form.type)?.label.toLowerCase()} submission for{' '}
              <span className="font-semibold text-white">{form.organization}</span> has been
              recorded for the BTA Globalˣ secretariat ({COMPANY_INFO.email}).
            </p>
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[46px] rounded-full bg-[#C9A45C] px-8 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#09090D] transition-colors hover:bg-[#E3C17C] cursor-pointer"
              >
                Return to BTA Globalˣ
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#E3C17C]">
              BTA Globalˣ Secretariat · Johor Bahru &amp; Singapore
            </p>
            <h2
              id="bta-inquiry-modal-title"
              className="mt-2 font-display text-2xl uppercase tracking-tight text-white sm:text-3xl"
            >
              Connect With Our Network
            </h2>
            <p className="mt-2 text-sm text-white/65">
              Apply for membership, nominate a laureate for the Excellence Awards, reserve a
              training cohort, or propose a co-marketing alliance.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <span className="block text-xs font-medium text-white/65">Inquiry Pathway</span>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {TYPE_OPTIONS.map((opt) => {
                    const active = form.type === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, type: opt.id }))}
                        className={`min-h-[42px] rounded-2xl border px-4 py-2 text-left text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'border-[#C9A45C] bg-[#C9A45C] text-[#09090D]'
                            : 'border-white/12 bg-white/[0.04] text-white/80 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-fullname" className="block text-xs font-medium text-white/70">
                    Full Name
                  </label>
                  <input
                    id="inq-fullname"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                    placeholder="Dr. / Ms. / Mr. Full Name"
                    className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white placeholder:text-white/35 focus:border-[#C9A45C] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#F59E0B]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-email" className="block text-xs font-medium text-white/70">
                    Email Address
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="name@company.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white placeholder:text-white/35 focus:border-[#C9A45C] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#F59E0B]">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-org" className="block text-xs font-medium text-white/70">
                    Organization / Venture
                  </label>
                  <input
                    id="inq-org"
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm((p) => ({ ...p, organization: e.target.value }))}
                    placeholder="Company or Institution"
                    className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white placeholder:text-white/35 focus:border-[#C9A45C] focus:outline-none"
                  />
                  {errors.organization && (
                    <p className="mt-1 text-xs text-[#F59E0B]">{errors.organization}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-region" className="block text-xs font-medium text-white/70">
                    Primary Region
                  </label>
                  <select
                    id="inq-region"
                    value={form.region}
                    onChange={(e) => setForm((p) => ({ ...p, region: e.target.value }))}
                    className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-white/15 bg-[#171924] px-4 py-2 text-sm text-white focus:border-[#C9A45C] focus:outline-none"
                  >
                    <option value="Asia">Asia (Malaysia · Singapore · ASEAN)</option>
                    <option value="Middle East">Middle East</option>
                    <option value="Europe">Europe</option>
                    <option value="Global">International / Multi-Region</option>
                  </select>
                </div>
              </div>

              {form.type === 'nomination' && (
                <div>
                  <label htmlFor="inq-award" className="block text-xs font-medium text-white/70">
                    Excellence Awards Category
                  </label>
                  <select
                    id="inq-award"
                    value={form.awardCategory ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, awardCategory: e.target.value }))}
                    className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-white/15 bg-[#171924] px-4 py-2 text-sm text-white focus:border-[#C9A45C] focus:outline-none"
                  >
                    <option value="">Select an awards category...</option>
                    {AWARD_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  {errors.awardCategory && (
                    <p className="mt-1 text-xs text-[#F59E0B]">{errors.awardCategory}</p>
                  )}
                </div>
              )}

              <div>
                <label htmlFor="inq-message" className="block text-xs font-medium text-white/70">
                  Details &amp; Objectives
                </label>
                <textarea
                  id="inq-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Share your leadership background, event goals, or nomination summary..."
                  className="mt-1.5 w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#C9A45C] focus:outline-none"
                />
                {errors.message && <p className="mt-1 text-xs text-[#F59E0B]">{errors.message}</p>}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <p className="text-xs text-white/55">
                  Direct line: <span className="font-mono-tabular text-white">{COMPANY_INFO.phone}</span>
                </p>
                <button
                  type="submit"
                  className="min-h-[46px] rounded-full bg-[#C9A45C] px-8 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#09090D] transition-colors hover:bg-[#E3C17C] cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
