import { Link } from 'react-router-dom'
import Button from '../components/Button'

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Easy Booking',
    description: 'Book appointments in seconds with our intuitive scheduling system.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Real-time Queue',
    description: 'Track your position and estimated wait time in real time.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Secure & Private',
    description: 'Your health data is protected with enterprise-grade security.',
  },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed top-0 left-0 right-0 h-16 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 h-full flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-3 transition-opacity hover:opacity-90"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">Kodonin</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/signup">
              <Button variant="primary">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      <section className="pt-36 pb-24 px-6 sm:px-8 lg:px-10">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight">
            Healthcare management,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-600">
              reimagined
            </span>
          </h1>
          <p className="mt-8 text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Streamline appointments, track queues in real time, and manage hospital operations—all in one modern platform.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link to="/signup">
              <Button size="lg" className="shadow-lg shadow-teal-500/25 hover:shadow-xl hover:shadow-teal-500/30 transition-shadow">
                Get Started Free
              </Button>
            </Link>
            <Link to="/patient/book">
              <Button variant="outline" size="lg" className="transition-all hover:border-teal-500">
                Book Appointment
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 sm:px-8 lg:px-10 bg-slate-50/80">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-4 tracking-tight">
            Everything you need
          </h2>
          <p className="text-slate-600 text-center mb-20 max-w-2xl mx-auto text-lg leading-relaxed">
            From patient booking to queue management and analytics—Kodonin has you covered.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl p-10 shadow-sm border border-slate-200/80
                  hover:shadow-xl hover:shadow-slate-200/50 hover:border-slate-200
                  hover:-translate-y-1 transition-all duration-300 ease-out"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 text-teal-600 flex items-center justify-center mb-8
                  group-hover:from-teal-100 group-hover:to-cyan-100 transition-colors duration-300">
                  {f.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3 tracking-tight">{f.title}</h3>
                <p className="text-slate-600 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 sm:px-8 lg:px-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-5 tracking-tight">
            Ready to get started?
          </h2>
          <p className="text-slate-600 mb-10 text-lg leading-relaxed">
            Join hundreds of healthcare providers already using Kodonin.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/signup">
              <Button size="lg">Create account</Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary" size="lg">Sign in</Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="py-10 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 text-center text-slate-500 text-sm font-medium">
          © 2025 Kodonin. Built for better healthcare.
        </div>
      </footer>
    </div>
  )
}
