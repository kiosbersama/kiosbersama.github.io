import type { FeatureStatus } from '../../data/products'

const styles: Record<FeatureStatus, string> = {
  Tersedia: 'border-emerald-300 bg-emerald-50 text-emerald-900',
  Direncanakan: 'border-amber-300 bg-amber-50 text-amber-900',
  Ilustratif: 'border-sky-300 bg-sky-50 text-sky-900',
}

export function StatusBadge({ status }: { status: FeatureStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  )
}
