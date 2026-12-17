import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

type Status = 'held' | 'in-progress' | 'info';

const STATUS: Record<Status, { label: string; cls: string }> = {
  held: { label: 'Certified', cls: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  'in-progress': { label: 'In progress', cls: 'bg-amber-50 text-amber-800 ring-amber-200' },
  info: { label: 'Traceability', cls: 'bg-brand-50 text-brand-700 ring-brand-200' },
};

// One certification or traceability statement. Wording comes from
// CERTIFICATIONS in siteConfig.ts, as confirmed by DLEC. Never "accredited".
const CertBadge = ({
  icon: Icon,
  title,
  status,
  children,
}: {
  icon: LucideIcon;
  title: string;
  status: Status;
  children?: ReactNode;
}) => (
  <div className="card group relative h-full overflow-hidden p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
    <div className="mb-5 flex items-start justify-between gap-4">
      <div className="relative inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 text-white shadow-lg">
        <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
        <span className="absolute inset-0 rounded-2xl ring-2 ring-brand-400/50 transition-transform duration-700 group-hover:scale-125 group-hover:opacity-0" aria-hidden="true" />
      </div>
      <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${STATUS[status].cls}`}>{STATUS[status].label}</span>
    </div>
    <h3 className="mb-2 text-xl font-semibold">{title}</h3>
    {children && <div className="text-gray-600 leading-relaxed">{children}</div>}
  </div>
);

export default CertBadge;
