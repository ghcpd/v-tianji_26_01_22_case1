import { useState, useEffect } from 'react'
import TodoList from './components/TodoList'
import TodoForm from './components/TodoForm'
import TodoStats from './components/TodoStats'
import ThemeToggle from './components/ThemeToggle'
import { Todo } from './types'
import './App.css'

export type { Todo }

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date(),
      priority: 'medium',
    }
    setTodos([...todos, newTodo])
  }

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const updateTodo = (id: number, updates: Partial<Todo>) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, ...updates } : todo
      )
    )
  }

  const completedCount = todos.filter((t) => t.completed).length
  const totalCount = todos.length

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-top">
          <h1>Community Collaboration Demo</h1>
          <ThemeToggle theme={theme} onToggle={setTheme} />
        </div>
        <p>A collaborative todo application for testing contributions</p>
      </header>
      <main className="app-main">
        <TodoStats completed={completedCount} total={totalCount} />
        <TodoForm onAdd={addTodo} />
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={updateTodo}
        />
      </main>
    </div>
  )
}

export default App
