import React from 'react'
import TodoItem from './TodoItem.jsx'

const TodoList = ({ todos, filter, totalCount, onToggle, onDelete }) => {
  const emptyMessage = () => {
    if (filter === 'all' && totalCount === 0) return 'Henüz görev yok. Yukarıdan ekleyin.'
    if (filter === 'all' && totalCount > 0) return 'Liste boş.'
    if (filter === 'active') return 'Aktif görev yok.'
    if (filter === 'completed') return 'Tamamlanan görev yok.'
    return ''
  }

  return (
    <ul className="divide-y divide-slate-100 max-h-[50vh] overflow-y-auto sm:max-h-[55vh]">
      {todos.length === 0 ? (
        <li className="py-12 text-center text-slate-400">{emptyMessage()}</li>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))
      )}
    </ul>
  )
}

export default TodoList
