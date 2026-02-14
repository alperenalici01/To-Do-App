import React, { useState, useEffect } from 'react'
import { STORAGE_KEY } from '../interfaces/todo.js'
import TodoForm from '../components/TodoForm.jsx'
import TodoFilters from '../components/TodoFilters.jsx'
import TodoList from '../components/TodoList.jsx'
import TodoFooter from '../components/TodoFooter.jsx'

const TodoPage = () => {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [inputValue, setInputValue] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    const text = inputValue.trim()
    if (!text) return
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, completed: false, createdAt: Date.now() }
    ])
    setInputValue('')
  }

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed))
  }

  const filteredTodos = todos.filter((t) => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const activeCount = todos.filter((t) => !t.completed).length
  const completedCount = todos.filter((t) => t.completed).length
  const filterCounts = { all: todos.length, active: activeCount, completed: completedCount }

  return (
    <div className="min-h-screen bg-slate-100 py-6 px-4 sm:py-10 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-xl">
        <header className="mb-8 text-center">
          <h1 className="text-2xl font-semibold text-slate-800 sm:text-3xl">
            Yapılacaklar
          </h1>
          <p className="mt-1 text-sm text-slate-500 sm:text-base">
            Görevlerinizi ekleyin, tamamlayın veya silin.
          </p>
        </header>

        <TodoForm
          value={inputValue}
          onChange={setInputValue}
          onSubmit={addTodo}
          disabled={!inputValue.trim()}
        />

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80">
          <TodoFilters
            filter={filter}
            counts={filterCounts}
            onChange={setFilter}
          />
          <TodoList
            todos={filteredTodos}
            filter={filter}
            totalCount={todos.length}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
          <TodoFooter
            activeCount={activeCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />
        </div>

        <p className="mt-4 text-center text-xs text-slate-400 sm:text-sm">
          Veriler tarayıcınızda saklanır; sayfa yenilense bile kaybolmaz.
        </p>
      </div>
    </div>
  )
}

export default TodoPage
