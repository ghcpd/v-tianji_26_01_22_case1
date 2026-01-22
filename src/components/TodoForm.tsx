import { useState, FormEvent } from 'react'
import { validateTodoText, sanitizeTodoText } from '../utils/validation'
import './TodoForm.css'

interface TodoFormProps {
  onAdd: (text: string) => void
}

function TodoForm({ onAdd }: TodoFormProps) {
  const [input, setInput] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const sanitized = sanitizeTodoText(input)
    const validation = validateTodoText(sanitized)
    
    if (validation.valid) {
      onAdd(sanitized)
      setInput('')
      setError(null)
    } else {
      setError(validation.error || 'Invalid input')
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="todo-input-wrapper">
        <input
          type="text"
          className="todo-input"
          placeholder="Add a new todo..."
          value={input}
          onChange={(e) => {
            setInput(e.target.value)
            if (error) setError(null)
          }}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? 'todo-error' : undefined}
        />
        {error && (
          <span id="todo-error" className="todo-error" role="alert">
            {error}
          </span>
        )}
      </div>
      <button type="submit" className="todo-button">
        Add Todo
      </button>
    </form>
  )
}

export default TodoForm
