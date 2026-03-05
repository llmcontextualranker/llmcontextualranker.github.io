import { useState, useMemo } from 'react'
import { documents } from '../data/store'

const ALL = 'All'

const projectColors = {
  'Project Apollo':   'bg-violet-100 text-violet-700',
  'Project Titan':    'bg-blue-100 text-blue-700',
  'Apex Renewal':     'bg-orange-100 text-orange-700',
  'Project Nexus':    'bg-teal-100 text-teal-700',
  'Pipeline':         'bg-gray-100 text-gray-600',
  'Sales Operations': 'bg-amber-100 text-amber-700',
  'Legal':            'bg-rose-100 text-rose-700',
  'Intel':            'bg-indigo-100 text-indigo-700',
  'Technical':        'bg-cyan-100 text-cyan-700',
  'Operations':       'bg-green-100 text-green-700',
}

const typeColors = {
  'Contract':       'bg-rose-50 text-rose-600',
  'Email':          'bg-sky-50 text-sky-600',
  'Slack':          'bg-purple-50 text-purple-600',
  'Meeting Notes':  'bg-amber-50 text-amber-600',
  'Risk Register':  'bg-red-50 text-red-600',
  'Account Plan':   'bg-blue-50 text-blue-600',
  'Stakeholder Map':'bg-indigo-50 text-indigo-600',
  'Legal':          'bg-rose-50 text-rose-700',
  'Technical':      'bg-cyan-50 text-cyan-600',
  'Report':         'bg-green-50 text-green-600',
  'Intel':          'bg-violet-50 text-violet-600',
  'Playbook':       'bg-amber-50 text-amber-700',
  'Guide':          'bg-teal-50 text-teal-600',
  'Policy':         'bg-orange-50 text-orange-600',
  'Plan':           'bg-blue-50 text-blue-700',
  'Brief':          'bg-indigo-50 text-indigo-700',
  'Summary':        'bg-gray-50 text-gray-600',
  'Proposal':       'bg-lime-50 text-lime-700',
  'Notes':          'bg-slate-50 text-slate-600',
  'FAQ':            'bg-yellow-50 text-yellow-700',
  'Directory':      'bg-gray-50 text-gray-500',
  'Checklist':      'bg-emerald-50 text-emerald-600',
  'Template':       'bg-pink-50 text-pink-600',
}

const projects = [ALL, ...Array.from(new Set(documents.map(d => d.project)))]

export default function DatasetBrowser() {
  const [search, setSearch]           = useState('')
  const [activeProject, setActiveProject] = useState(ALL)
  const [expanded, setExpanded]       = useState(null)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return documents.filter(doc => {
      const matchesProject = activeProject === ALL || doc.project === activeProject
      const matchesSearch  = !q
        || doc.title.toLowerCase().includes(q)
        || doc.snippet.toLowerCase().includes(q)
        || doc.type.toLowerCase().includes(q)
        || doc.project.toLowerCase().includes(q)
      return matchesProject && matchesSearch
    })
  }, [search, activeProject])

  return (
    <div className="flex flex-col gap-6">

      {/* Stats */}
      <div className="flex items-center gap-6 text-sm text-gray-500">
        <span><span className="font-bold text-gray-900">{documents.length}</span> documents</span>
        <span><span className="font-bold text-gray-900">{projects.length - 1}</span> categories</span>
        <span className="text-gray-300">|</span>
        <span className="text-blue-600 font-medium">{filtered.length} shown</span>
      </div>

      {/* Search + project filter */}
      <div className="flex flex-col gap-3">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Filter by title, snippet, type, or project…"
          className="w-full px-4 py-2.5 text-sm rounded-lg border border-gray-200 bg-white
                     text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        <div className="flex flex-wrap gap-2">
          {projects.map(p => (
            <button
              key={p}
              onClick={() => setActiveProject(p)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                activeProject === p
                  ? 'bg-blue-600 text-white'
                  : p === ALL
                    ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    : `${projectColors[p] ?? 'bg-gray-100 text-gray-600'} opacity-80 hover:opacity-100`
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Document list */}
      <div className="flex flex-col gap-2">
        {filtered.length === 0 && (
          <p className="text-sm text-gray-400 py-10 text-center">No documents match your filter.</p>
        )}
        {filtered.map((doc, i) => {
          const isOpen = expanded === doc.id
          return (
            <div
              key={doc.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-gray-300 transition-colors"
            >
              {/* Row */}
              <button
                className="w-full flex items-start gap-4 px-5 py-3.5 text-left"
                onClick={() => setExpanded(isOpen ? null : doc.id)}
              >
                {/* Index */}
                <span className="shrink-0 text-xs font-mono text-gray-300 pt-0.5 w-6 text-right">
                  {documents.indexOf(doc) + 1}
                </span>

                {/* Type badge */}
                <span className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold ${
                  typeColors[doc.type] ?? 'bg-gray-100 text-gray-600'
                }`}>
                  {doc.type}
                </span>

                {/* Project chip */}
                <span className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-medium ${
                  projectColors[doc.project] ?? 'bg-gray-100 text-gray-500'
                }`}>
                  {doc.project}
                </span>

                {/* Title + snippet preview */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 leading-snug">{doc.title}</p>
                  {!isOpen && (
                    <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{doc.snippet}</p>
                  )}
                </div>

                {/* Expand chevron */}
                <span className="shrink-0 text-gray-300 text-xs pt-0.5">
                  {isOpen ? '▲' : '▼'}
                </span>
              </button>

              {/* Expanded snippet */}
              {isOpen && (
                <div className="px-5 pb-4 pt-0 border-t border-gray-100 bg-gray-50">
                  <p className="text-xs text-gray-500 font-mono mb-1 mt-3">{doc.id}</p>
                  <p className="text-sm text-gray-700 leading-relaxed">{doc.snippet}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
