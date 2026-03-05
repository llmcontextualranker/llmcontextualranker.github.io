import { User, Briefcase, Clock, Calendar, Activity } from 'lucide-react'

const contextCards = [
  {
    key: 'identity',
    label: 'Identity',
    icon: User,
    bg: 'bg-violet-50',
    border: 'border-violet-200',
    iconColor: 'text-violet-500',
  },
  {
    key: 'work',
    label: 'Work',
    icon: Briefcase,
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    iconColor: 'text-blue-500',
  },
  {
    key: 'session',
    label: 'Session',
    icon: Clock,
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    iconColor: 'text-amber-500',
  },
  {
    key: 'temporal',
    label: 'Temporal',
    icon: Calendar,
    bg: 'bg-green-50',
    border: 'border-green-200',
    iconColor: 'text-green-500',
  },
]

export default function Sidebar({ personas, activePersonaId, onPersonaChange, sessionSearches = [] }) {
  const activePersona = personas.find(p => p.id === activePersonaId)

  return (
    <div className="flex flex-col gap-5">

      {/* Persona switcher */}
      <div>
        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
          Active Persona
        </label>
        <select
          value={activePersonaId}
          onChange={e => onPersonaChange(e.target.value)}
          className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 bg-white text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300 cursor-pointer"
        >
          {personas.map(p => (
            <option key={p.id} value={p.id}>
              {p.name} — {p.role}
            </option>
          ))}
        </select>
        <p className="text-xs text-gray-400 mt-2">
          Switch personas to see how the same query ranks differently based on user context.
        </p>
      </div>

      {/* Name + role */}
      {activePersona && (
        <div className="pb-4 border-b border-gray-100">
          <p className="font-bold text-gray-900 text-base">{activePersona.name}</p>
          <p className="text-sm text-gray-500 mt-0.5">{activePersona.role}</p>
        </div>
      )}

      {/* ── SESSION ACTIVITY (top priority) ── */}
      {activePersona && activePersona.context.recentActivity && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Activity size={13} className="text-gray-400" />
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Session Activity
            </p>
          </div>
          {/* Scrollable timeline — capped so it doesn't push everything else off screen */}
          <div className="relative flex flex-col gap-0 max-h-56 overflow-y-auto pr-1">
            <div className="absolute left-[5px] top-2 bottom-2 w-px bg-gray-200" />
            {[...activePersona.context.recentActivity, ...sessionSearches].reverse().map((item, i) => (
              <div key={i} className="flex gap-3 pb-3 last:pb-0 relative">
                <div className={`shrink-0 w-2.5 h-2.5 rounded-full border-2 border-white mt-0.5 z-10 ${
                  item.isSession ? 'bg-blue-500' : 'bg-amber-400'
                }`} />
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-[10px] font-mono font-semibold text-gray-400">
                    {item.time}
                  </span>
                  <span className={`text-xs leading-relaxed ${
                    item.isSession ? 'text-blue-700 font-medium' : 'text-gray-600'
                  }`}>
                    {item.action}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── TODAY'S CALENDAR ── */}
      {activePersona && activePersona.context.calendar && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Calendar size={13} className="text-gray-400" />
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Today's Calendar
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            {activePersona.context.calendar.map((item, i) => (
              <div
                key={i}
                className={`flex gap-2.5 rounded-lg border px-3 py-2 ${
                  item.type === 'client'
                    ? 'bg-blue-50 border-blue-200'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <span className="text-xs font-mono font-semibold text-gray-500 shrink-0 pt-0.5 w-14">
                  {item.time}
                </span>
                <span className="text-xs text-gray-700 leading-relaxed">
                  {item.event}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── USER CONTEXT (compact, clamped) ── */}
      {activePersona && (
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            User Context
          </p>
          <div className="flex flex-col gap-2">
            {contextCards.map(({ key, label, icon: Icon, bg, border, iconColor }) => (
              <div key={key} className={`rounded-xl border p-3 ${bg} ${border}`}>
                <div className="flex items-center gap-2 mb-1">
                  <Icon size={13} className={iconColor} />
                  <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    {label}
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                  {activePersona.context[key]}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}
