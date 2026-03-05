export default function QueryPills({ queries, activeQueryId, onQuerySelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {queries.map(query => {
        const isActive = query.id === activeQueryId
        return (
          <button
            key={query.id}
            onClick={() => onQuerySelect(query.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-150
              ${isActive
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
          >
            {query.text}
          </button>
        )
      })}
    </div>
  )
}
