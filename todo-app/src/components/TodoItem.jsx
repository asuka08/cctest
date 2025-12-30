import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

function TodoItem({ todo, index, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.text)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleEdit = () => {
    if (editValue.trim() && editValue !== todo.text) {
      onEdit(todo.id, editValue)
    } else {
      setEditValue(todo.text)
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleEdit()
    } else if (e.key === 'Escape') {
      setEditValue(todo.text)
      setIsEditing(false)
    }
  }

  return (
    <motion.div
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      layout
      initial={{ opacity: 0, x: -50, rotateZ: -1 }}
      animate={{
        opacity: 1,
        x: 0,
        rotateZ: 0,
        transition: {
          delay: index * 0.05,
          duration: 0.4,
          ease: [0.25, 0.46, 0.45, 0.94]
        }
      }}
      exit={{
        opacity: 0,
        x: 100,
        rotateZ: 2,
        transition: { duration: 0.3 }
      }}
    >
      <div className="todo-content">
        <motion.button
          className={`checkbox ${todo.completed ? 'checked' : ''}`}
          onClick={() => onToggle(todo.id)}
          whileTap={{ scale: 0.8 }}
        >
          <motion.svg
            viewBox="0 0 24 24"
            className="checkmark"
            initial={false}
            animate={todo.completed ? "checked" : "unchecked"}
          >
            <motion.path
              d="M4 12 L9 17 L20 6"
              fill="none"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              variants={{
                unchecked: {
                  pathLength: 0,
                  opacity: 0
                },
                checked: {
                  pathLength: 1,
                  opacity: 1,
                  transition: {
                    pathLength: { duration: 0.3, ease: "easeOut" },
                    opacity: { duration: 0.1 }
                  }
                }
              }}
            />
          </motion.svg>
        </motion.button>

        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            className="edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleEdit}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <motion.span
            className="todo-text"
            onDoubleClick={() => !todo.completed && setIsEditing(true)}
            layout
          >
            {todo.text}
            {todo.completed && <span className="strike-through" />}
          </motion.span>
        )}
      </div>

      <div className="todo-actions">
        {!todo.completed && !isEditing && (
          <motion.button
            className="action-btn edit-btn"
            onClick={() => setIsEditing(true)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Edit"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </motion.button>
        )}
        <motion.button
          className="action-btn delete-btn"
          onClick={() => onDelete(todo.id)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title="Delete"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </motion.button>
      </div>

      <div className="paper-edge" />
    </motion.div>
  )
}

export default TodoItem
