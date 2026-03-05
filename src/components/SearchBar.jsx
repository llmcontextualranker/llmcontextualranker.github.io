import { useEffect, useState } from 'react'
import { Search, Loader2 } from 'lucide-react'

export default function SearchBar({ queryText, onSearch, loading }) {
  const [value, setValue] = useState(queryText ?? '')

  // Sync input when a hardcoded query pill is selected
  useEffect(() => {
    setValue(queryText ?? '')
  }, [queryText])

  function handleKeyDown(e) {
    if (e.key === 'Enter') submit()
  }

  function submit() {
    const trimmed = value.trim()
    if (trimmed) onSearch?.(trimmed)
  }

  return (
    <div className="relative">
      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
      />
      <input
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a query and press Enter, or select one below..."
        className="w-full pl-11 pr-32 py-4 text-base rounded-xl border border-gray-200 bg-white shadow-sm
                   text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
      />
      <button
        onClick={submit}
        disabled={loading || !value.trim()}
        className="absolute right-3 top-1/2 -translate-y-1/2 px-4 py-1.5 rounded-lg bg-blue-600 text-white
                   text-sm font-semibold hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed
                   transition-colors flex items-center gap-1.5"
      >
        {loading && <Loader2 size={13} className="animate-spin" />}
        {loading ? 'Ranking…' : 'Search'}
      </button>
    </div>
  )
}
