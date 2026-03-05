import { useState } from 'react'
import { Database, Search } from 'lucide-react'
import { documents, personas, queries, documentMap } from './data/store'
import { keywordSearch, rankWithGemini } from './lib/search'
import Sidebar from './components/Sidebar'
import SearchBar from './components/SearchBar'
import QueryPills from './components/QueryPills'
import ResultFeed from './components/ResultFeed'
import DatasetBrowser from './components/DatasetBrowser'

export default function App() {
  const [view, setView]                       = useState('search') // 'search' | 'data'
  const [activePersonaId, setActivePersonaId] = useState('persona_sales')
  const [activeQueryId, setActiveQueryId]     = useState('query_1')
  const [sessionSearches, setSessionSearches] = useState([])
  const [liveResult, setLiveResult]           = useState(null)
  const [liveSearchCount, setLiveSearchCount] = useState(0)
  // liveResult shape: { rankedDocumentIds, reasoning, loading, error } | null

  const activePersona = personas.find(p => p.id === activePersonaId)
  const activeQuery   = queries.find(q => q.id === activeQueryId)
  const response      = activeQuery?.responses?.[activePersonaId]

  // ── Compute displayed results ─────────────────────────────────────────────
  const isLive = liveResult !== null

  const contextBrief = isLive
    ? (liveResult.contextBrief ?? null)
    : (response?.contextBrief ?? null)

  const rankedResults = (isLive
    ? (liveResult.rankedDocumentIds ?? []).map(id => ({
        doc:   documentMap[id],
        trace: liveResult.reasoning?.find(r => r.docId === id)?.trace,
      })).filter(r => r.doc)
    : response
      ? response.rankedDocumentIds.map(id => ({
          doc:   documentMap[id],
          trace: response.reasoning.find(r => r.docId === id)?.trace,
        }))
      : []
  ).slice(0, 10)

  // ── Session search helper ─────────────────────────────────────────────────
  function appendSessionSearch(queryText) {
    setSessionSearches(prev => {
      const minute = 5 + prev.length
      const time   = `9:${String(minute).padStart(2, '0')} AM`
      return [...prev, { time, action: `Searched: "${queryText}"`, isSession: true }]
    })
  }

  // ── Pill selection ────────────────────────────────────────────────────────
  function handleQuerySelect(queryId) {
    setLiveResult(null)                       // back to hardcoded mode
    if (queryId !== activeQueryId) {
      const query = queries.find(q => q.id === queryId)
      if (query) appendSessionSearch(query.text)
    }
    setActiveQueryId(queryId)
  }

  // ── Live LLM search ───────────────────────────────────────────────────────
  async function handleLiveSearch(queryText) {
    if (!queryText.trim()) return

    if (liveSearchCount >= 5) {
      setActiveQueryId(null)
      setLiveResult({ loading: false, rankedDocumentIds: [], reasoning: [], error: 'Live search is capped at 5 queries per session. Use the preset queries above to continue exploring.' })
      return
    }

    setActiveQueryId(null)
    appendSessionSearch(queryText)
    setLiveSearchCount(c => c + 1)
    setLiveResult({ loading: true, rankedDocumentIds: [], reasoning: [], error: null })

    try {
      const candidates = keywordSearch(queryText, documents)
      const result     = await rankWithGemini(queryText, candidates, activePersona, sessionSearches)
      setLiveResult({ loading: false, error: null, ...result })
    } catch (err) {
      setLiveResult({ loading: false, rankedDocumentIds: [], reasoning: [], error: err.message })
    }
  }

  // ── Persona switch ────────────────────────────────────────────────────────
  function handlePersonaChange(newPersonaId) {
    setActivePersonaId(newPersonaId)
    setActiveQueryId('query_1')
    setSessionSearches([])
    setLiveResult(null)
  }

  // ── Derived UI state ──────────────────────────────────────────────────────
  const querySelected = activeQueryId !== null || isLive
  const loading       = liveResult?.loading ?? false
  const error         = liveResult?.error   ?? null

  const resultLabel = isLive
    ? <><span className="text-purple-600">Live Gemini ranking</span> for <span className="text-blue-600">{activePersona?.name}</span></>
    : <><span className="text-blue-600">{activePersona?.name}</span></>

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left sidebar */}
      <aside className="w-80 min-h-screen bg-white border-r border-gray-200 p-6 flex-shrink-0 sticky top-0 self-start h-screen overflow-y-auto">
        <Sidebar
          personas={personas}
          activePersonaId={activePersonaId}
          onPersonaChange={handlePersonaChange}
          sessionSearches={sessionSearches}
        />
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-900">Contextual LLM Ranker Retrieval</h1>
            </div>
            {/* View tabs */}
            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setView('search')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  view === 'search' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Search size={14} /> Search
              </button>
              <button
                onClick={() => setView('data')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  view === 'data' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Database size={14} /> Dataset
              </button>
            </div>
          </div>
          <p className="text-sm text-gray-500 max-w-xl">
            {view === 'search'
              ? 'See how an LLM re-ranks the same search results differently based on the active user persona and context. Use the preset queries or type your own.'
              : 'Browse the full 100-document corpus used for ranking. Filter by project category or keyword.'}
          </p>
        </header>

        {view === 'data' ? (
          <DatasetBrowser />
        ) : (
          <>
            {/* Search bar */}
            <div className="mb-5">
              <SearchBar
                queryText={activeQuery?.text}
                onSearch={handleLiveSearch}
                loading={loading}
              />
            </div>

            {/* Query pills */}
            <div className="mb-7">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                Preset queries
              </p>
              <QueryPills
                queries={queries}
                activeQueryId={activeQueryId}
                onQuerySelect={handleQuerySelect}
              />
            </div>

            {/* Result label */}
            {querySelected && !loading && (
              <div className="mb-3">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Ranked results for {resultLabel}
                </p>
              </div>
            )}

            <ResultFeed
              rankedResults={rankedResults}
              querySelected={querySelected}
              loading={loading}
              error={error}
              contextBrief={contextBrief}
            />
          </>
        )}
      </main>
    </div>
  )
}
