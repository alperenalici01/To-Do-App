import React from 'react'

const FILTER_TABS = [
  { key: 'all', label: 'Tümü' },
  { key: 'active', label: 'Aktif' },
  { key: 'completed', label: 'Tamamlanan' }
]

const TodoFilters = ({ filter, counts, onChange }) => {
  return (
    <div className="flex border-b border-slate-200 bg-slate-50/80">
      {FILTER_TABS.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          className={`flex-1 py-3 text-center text-sm font-medium transition sm:py-3.5 sm:text-base ${
            filter === key
              ? 'border-b-2 border-slate-700 text-slate-800 bg-white'
              : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100/80'
          }`}
        >
          {label}
          <span className="ml-1.5 rounded-full bg-slate-200 px-1.5 py-0.5 text-xs text-slate-600">
            {counts[key] ?? 0}
          </span>
        </button>
      ))}
    </div>
  )
}

export default TodoFilters
