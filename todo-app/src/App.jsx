import { useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import TodoInput from './components/TodoInput'
import TodoItem from './components/TodoItem'
import './App.css'

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Design the perfect todo app', completed: true },
    { id: 2, text: 'Add beautiful animations', completed: false },
    { id: 3, text: 'Ship it to production', completed: false },
  ])
  const [filter, setFilter] = useState('all')

  const addTodo = useCallback((text) => {
    if (text.trim()) {
      setTodos(prev => [...prev, {
        id: Date.now(),
        text: text.trim(),
        completed: false
      }])
    }
  }, [])

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }, [])

  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }, [])

  const editTodo = useCallback((id, newText) => {
    if (newText.trim()) {
      setTodos(prev => prev.map(todo =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      ))
    }
  }, [])

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeCount = todos.filter(t => !t.completed).length
  const completedCount = todos.filter(t => t.completed).length

  return (
    <div className="app">
      <div className="paper-texture" />

      <header className="header">
        <div className="header-accent" />
        <h1 className="title">
          <span className="title-main">TASKS</span>
          <span className="title-sub">A Paper Trail</span>
        </h1>
        <div className="date-stamp">
          {new Date().toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
          }).toUpperCase()}
        </div>
      </header>

      <TodoInput onAdd={addTodo} />

      <div className="filters">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All <span className="count">{todos.length}</span>
        </button>
        <button
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active <span className="count">{activeCount}</span>
        </button>
        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Done <span className="count">{completedCount}</span>
        </button>
      </div>

      <main className="todo-list">
        <AnimatePresence mode="popLayout">
          {filteredTodos.map((todo, index) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              index={index}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          ))}
        </AnimatePresence>

        {filteredTodos.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">
              {filter === 'completed' ? '✓' : '○'}
            </div>
            <p>
              {filter === 'completed'
                ? 'Nothing completed yet. Keep going!'
                : filter === 'active'
                ? 'All tasks complete. Nice work!'
                : 'Add your first task above'}
            </p>
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="footer-line" />
        <p>Made with intention</p>
      </footer>
    </div>
  )
}

export default App
