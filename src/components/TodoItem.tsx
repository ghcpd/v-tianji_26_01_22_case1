import { useState } from 'react'
import './TodoItem.css'
import { Todo } from '../types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onUpdate: (id: number, updates: Partial<Todo>) => void
}

function TodoItem({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleEdit = () => {
    if (isEditing && editText.trim() && editText !== todo.text) {
      onUpdate(todo.id, { text: editText.trim() })
    }
    setIsEditing(!isEditing)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEdit()
    } else if (e.key === 'Escape') {
      setEditText(todo.text)
      setIsEditing(false)
    }
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      {isEditing ? (
        <input
          type="text"
          className="todo-edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleEdit}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span className="todo-text" onDoubleClick={handleEdit}>
          {todo.text}
        </span>
      )}
      <div className="todo-actions">
        <button
          className="todo-edit"
          onClick={handleEdit}
          aria-label="Edit todo"
        >
          ✏️
        </button>
        <button
          className="todo-delete"
          onClick={() => onDelete(todo.id)}
          aria-label="Delete todo"
        >
          ×
        </button>
      </div>
    </div>
  )
}

export default TodoItem
