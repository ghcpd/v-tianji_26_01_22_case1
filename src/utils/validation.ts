export function validateTodoText(text: string): { valid: boolean; error?: string } {
  if (!text || text.trim().length === 0) {
    return { valid: false, error: 'Todo text cannot be empty' }
  }
  
  if (text.length > 500) {
    return { valid: false, error: 'Todo text is too long (max 500 characters)' }
  }
  
  return { valid: true }
}

export function sanitizeTodoText(text: string): string {
  return text.trim().replace(/\s+/g, ' ')
}
