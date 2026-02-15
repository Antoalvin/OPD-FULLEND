const variants = {
  default: 'bg-slate-100 text-slate-700 border-slate-200/60',
  primary: 'bg-teal-50 text-teal-700 border-teal-200/60',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
  warning: 'bg-amber-50 text-amber-700 border-amber-200/60',
  danger: 'bg-rose-50 text-rose-700 border-rose-200/60',
  info: 'bg-blue-50 text-blue-700 border-blue-200/60',
}

export default function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold border
        ${variants[variant] || variants.default} ${className}`}
    >
      {children}
    </span>
  )
}
