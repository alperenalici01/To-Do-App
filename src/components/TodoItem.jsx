import React from 'react'
import { FiTrash2, FiCheck, FiCircle } from 'react-icons/fi'

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <li className="group flex items-center gap-3 px-4 py-3 sm:px-5 sm:py-3.5 hover:bg-slate-50/80 transition">
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        className="flex shrink-0 rounded-full p-0.5 text-slate-400 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
        aria-label={todo.completed ? 'Tamamlandı olarak işaretle' : 'Tamamla'}
      >
        {todo.completed ? (
          <FiCheck className="h-6 w-6 rounded-full bg-emerald-500 text-white sm:h-7 sm:w-7" />
        ) : (
          <FiCircle className="h-6 w-6 sm:h-7 sm:w-7" />
        )}
      </button>
      <span
        className={`min-w-0 flex-1 text-left text-slate-800 sm:text-base ${
          todo.completed ? 'line-through text-slate-500' : ''
        }`}
      >
        {todo.text}
      </span>
      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        className="flex shrink-0 rounded-lg p-2 text-slate-400 opacity-0 transition hover:bg-red-50 hover:text-red-600 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-200 group-hover:opacity-100 sm:opacity-60"
        aria-label="Sil"
      >
        <FiTrash2 className="h-5 w-5" />
      </button>
    </li>
  )
}

export default TodoItem
