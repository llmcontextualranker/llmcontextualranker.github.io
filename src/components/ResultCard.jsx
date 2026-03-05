import { Sparkles } from 'lucide-react'

const typeBadgeStyles = {
  Contract: 'bg-rose-100 text-rose-700',
  Wiki: 'bg-cyan-100 text-cyan-700',
}

export default function ResultCard({ doc, trace, rank }) {
  const badgeStyle = typeBadgeStyles[doc.type] ?? 'bg-gray-100 text-gray-700'

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden
                    transition-shadow duration-200 hover:shadow-md animate-fadeIn">
      {/* Top section */}
      <div className="p-5">
        <div className="flex items-start gap-3 mb-3">
          {/* Rank badge */}
          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white text-sm
                           font-bold flex items-center justify-center">
            #{rank}
          </span>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              {/* Type pill */}
              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${badgeStyle}`}>
                {doc.type}
              </span>
            </div>
            {/* Title */}
            <h3 className="font-semibold text-gray-900 text-base leading-snug">
              {doc.title}
            </h3>
          </div>
        </div>

        {/* Snippet */}
        <p className="text-sm text-gray-500 leading-relaxed pl-11">
          {doc.snippet}
        </p>
      </div>

      {/* Bottom section — AI reasoning trace */}
      {trace && (
        <div className="bg-slate-50 border-t border-slate-200 px-5 py-4">
          <div className="flex items-center gap-1.5 mb-2">
            <Sparkles size={14} className="text-blue-500" />
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
              AI Ranking Rationale
            </span>
          </div>
          <p className="text-xs text-slate-500 italic leading-relaxed">
            {trace}
          </p>
        </div>
      )}
    </div>
  )
}
