import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar({ user }) {
  const [dropdownOpen, setDropdownOpen] = useState(false)

  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/80 flex items-center justify-between px-8 shadow-sm">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-slate-800 tracking-tight">
          Welcome back{user?.name ? `, ${user.name}` : ''}
        </h1>
      </div>
      <div className="relative">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-3 p-2 -mr-2 rounded-xl
            hover:bg-slate-100 active:bg-slate-200
            transition-all duration-200 ease-out"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-100 to-cyan-100 flex items-center justify-center ring-1 ring-teal-200/50">
            <span className="text-teal-700 font-bold text-sm">{(user?.name || 'U')[0]}</span>
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-sm font-semibold text-slate-900">{user?.name || 'User'}</p>
            <p className="text-xs text-slate-500 font-medium">{user?.role || 'Patient'}</p>
          </div>
          <svg
            className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {dropdownOpen && (
          <>
            <div
              className="fixed inset-0 z-10 animate-fade-in"
              onClick={() => setDropdownOpen(false)}
              aria-hidden="true"
            />
            <div className="absolute right-0 mt-2 w-52 py-2 bg-white rounded-2xl shadow-xl border border-slate-200/80 z-20 animate-slide-up">
              <Link
                to={user?.role === 'admin' ? '/admin' : '/patient'}
                className="block px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                onClick={() => setDropdownOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                to={user?.role === 'admin' ? '/admin' : '/patient/profile'}
                className="block px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                onClick={() => setDropdownOpen(false)}
              >
                Profile
              </Link>
              <hr className="my-2 border-slate-200" />
              <Link
                to="/"
                className="block px-4 py-3 text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors"
                onClick={() => setDropdownOpen(false)}
              >
                Sign out
              </Link>
            </div>
          </>
        )}
      </div>
    </header>
  )
}
