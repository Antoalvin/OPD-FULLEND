import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'
import { useAuth } from '../context/AuthContext'
import { authApi } from '../services/api'

export default function Login() {
  const navigate = useNavigate()
  const { setUser } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')

  const validate = () => {
    const next = {}
    if (!form.email) next.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Invalid email'
    if (!form.password) next.password = 'Password is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setApiError('')
    if (!validate()) return
    setLoading(true)
    try {
      const res = await authApi.login(form.email, form.password)
      if (res.success && res.data) {
        setUser(res.data)
        navigate(res.data.role === 'admin' ? '/admin' : '/patient')
      } else {
        setApiError(res.message || 'Login failed')
      }
    } catch (err) {
      setApiError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200/80 p-10">
        <div className="lg:hidden mb-10">
          <Link to="/" className="text-2xl font-bold text-teal-600 tracking-tight hover:text-teal-700 transition-colors">
            Kodonin
          </Link>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">Welcome back</h1>
        <p className="text-slate-600 mb-10 text-base">Sign in to your account</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
          />
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-600 cursor-pointer">
              <input type="checkbox" className="rounded border-slate-300 text-teal-600 focus:ring-teal-500 focus:ring-offset-1" />
              Remember me
            </label>
            <Link to="#" className="text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors">Forgot password?</Link>
          </div>
          {apiError && <p className="text-sm font-medium text-rose-600">{apiError}</p>}
          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>
        <p className="mt-8 text-center text-slate-600 text-sm font-medium">
          Don't have an account?{' '}
          <Link to="/signup" className="text-teal-600 font-semibold hover:text-teal-700 transition-colors">Sign up</Link>
        </p>
        <p className="mt-4 text-center">
          <Link to="/admin" className="text-sm font-medium text-slate-500 hover:text-teal-600 transition-colors">Admin login →</Link>
        </p>
      </div>
    </div>
  )
}
