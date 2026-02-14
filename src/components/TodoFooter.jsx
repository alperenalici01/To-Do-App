import React from 'react'

const TodoFooter = ({ activeCount, completedCount, onClearCompleted }) => {
  const hasCompleted = completedCount > 0

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/80 px-4 py-3 sm:px-5">
      <p className="text-sm text-slate-500">
        <span className="font-medium text-slate-700">{activeCount}</span> aktif,{' '}
        <span className="font-medium text-slate-700">{completedCount}</span> tamamlandı
      </p>
      {hasCompleted && (
        <button
          type="button"
          onClick={onClearCompleted}
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-200/80 hover:text-slate-800 transition"
        >
          Tamamlananları temizle
        </button>
      )}
    </div>
  )
}

export default TodoFooter
