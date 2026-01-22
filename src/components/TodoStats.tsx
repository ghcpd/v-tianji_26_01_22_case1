import './TodoStats.css'

interface TodoStatsProps {
  completed: number
  total: number
}

function TodoStats({ completed, total }: TodoStatsProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="todo-stats">
      <div className="stat-item">
        <span className="stat-label">Total</span>
        <span className="stat-value">{total}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Completed</span>
        <span className="stat-value">{completed}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Progress</span>
        <span className="stat-value">{percentage}%</span>
      </div>
    </div>
  )
}

export default TodoStats
