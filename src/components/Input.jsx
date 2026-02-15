export default function Input({
  label,
  error,
  type = 'text',
  className = '',
  ...props
}) {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          {label}
        </label>
      )}
      <input
        type={type}
        className={`w-full px-4 py-3 rounded-xl border text-slate-900 placeholder-slate-400
          transition-all duration-200 ease-out
          focus:outline-none focus:ring-2 focus:ring-offset-1
          disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed
          ${error
            ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/30'
            : 'border-slate-300 focus:border-teal-500 focus:ring-teal-500/30 focus:border-teal-400'
          }`}
        {...props}
      />
      {error && (
        <p className="mt-2 text-sm font-medium text-rose-600">{error}</p>
      )}
    </div>
  )
}
