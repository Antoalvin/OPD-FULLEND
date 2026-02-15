import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/20 to-cyan-50/30 flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-teal-600 to-cyan-700 p-14 flex-col justify-between">
        <Link to="/" className="text-2xl font-bold text-white tracking-tight hover:opacity-90 transition-opacity">
          Kodonin
        </Link>
        <div>
          <h2 className="text-3xl font-bold text-white mb-5 leading-tight tracking-tight">
            Modern healthcare, simplified
          </h2>
          <p className="text-teal-100 text-lg leading-relaxed">
            Manage appointments, track your queue position, and access your health records in one place.
          </p>
        </div>
        <p className="text-teal-200/80 text-sm font-medium">© 2025 Kodonin. All rights reserved.</p>
      </div>
      <div className="flex-1 flex items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-md animate-slide-up">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
