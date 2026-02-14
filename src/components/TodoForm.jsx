import React from 'react'
import { FiPlus } from 'react-icons/fi'

const TodoForm = ({ value, onChange, onSubmit, disabled }) => {
  return (
    <form onSubmit={onSubmit} className="mb-6">
      <div className="flex gap-2 rounded-xl bg-white p-2 shadow-sm ring-1 ring-slate-200/80 transition focus-within:ring-2 focus-within:ring-slate-300">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Yeni görev yazın..."
          className="min-w-0 flex-1 rounded-lg border-0 bg-transparent px-3 py-2.5 text-slate-800 placeholder-slate-400 outline-none focus:ring-0 sm:text-base"
          aria-label="Yeni görev"
        />
        <button
          type="submit"
          disabled={disabled}
          className="flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-slate-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50 sm:px-5"
          aria-label="Ekle"
        >
          <FiPlus className="h-5 w-5" />
          <span className="hidden sm:inline">Ekle</span>
        </button>
      </div>
    </form>
  )
}

export default TodoForm
