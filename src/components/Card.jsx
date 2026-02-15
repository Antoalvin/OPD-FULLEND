export default function Card({ children, className = '', hover = false }) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6
        transition-all duration-300 ease-out
        ${hover ? 'hover:shadow-lg hover:shadow-slate-200/50 hover:border-slate-200 hover:-translate-y-0.5' : ''}
        ${className}`}
    >
      {children}
    </div>
  )
}
