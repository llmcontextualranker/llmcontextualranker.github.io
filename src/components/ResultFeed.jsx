import ResultCard from './ResultCard'
import { SearchX, Loader2, Brain } from 'lucide-react'

export default function ResultFeed({ rankedResults, querySelected, loading, error, contextBrief }) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <Loader2 size={36} className="mb-4 animate-spin text-blue-500" />
        <p className="text-sm font-medium text-gray-500">Ranking with Gemini 3.1 Flash Lite Preview…</p>
        <p className="text-xs text-gray-400 mt-1">Keyword recall → LLM re-rank with persona context</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <SearchX size={40} className="mb-4 opacity-40" />
        <p className="text-sm font-semibold text-red-500 mb-1">Ranking failed</p>
        <p className="text-xs text-gray-500 max-w-sm text-center">{error}</p>
      </div>
    )
  }

  if (rankedResults.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <SearchX size={40} className="mb-4 opacity-40" />
        <p className="text-sm font-medium">
          {querySelected
            ? 'No results available for this persona + query combination.'
            : 'Select a query above or type one to see AI-ranked results.'}
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {contextBrief && (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl px-5 py-4">
          <div className="flex items-center gap-2 mb-2">
            <Brain size={15} className="text-blue-600 shrink-0" />
            <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">Context Brief</span>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">{contextBrief}</p>
        </div>
      )}
      {rankedResults.map(({ doc, trace }, index) => (
        <ResultCard
          key={doc.id}
          doc={doc}
          trace={trace}
          rank={index + 1}
        />
      ))}
    </div>
  )
}
