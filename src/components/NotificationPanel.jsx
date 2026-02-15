import Badge from './Badge'

const notifications = [
  { id: 1, title: 'Appointment confirmed', message: 'Your visit to Cardiology is scheduled for 10:00 AM', time: '2 min ago', read: false },
  { id: 2, title: 'Queue update', message: 'Your position is now #3 in the queue', time: '15 min ago', read: true },
  { id: 3, title: 'Reminder', message: 'Annual check-up due next month', time: '1 hour ago', read: true },
]

export default function NotificationPanel() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-800 tracking-tight">Notifications</h3>
        <Badge variant="info">{notifications.filter((n) => !n.read).length} new</Badge>
      </div>
      <ul className="space-y-3 max-h-64 overflow-y-auto">
        {notifications.map((n) => (
          <li
            key={n.id}
            className={`p-4 rounded-xl border transition-all duration-200
              ${n.read
                ? 'bg-slate-50/50 border-slate-200/60 hover:border-slate-300'
                : 'bg-teal-50/50 border-teal-200/60 hover:border-teal-300'
              }`}
          >
            <p className="text-sm font-semibold text-slate-900">{n.title}</p>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{n.message}</p>
            <p className="text-xs text-slate-400 mt-2 font-medium">{n.time}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
