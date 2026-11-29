import { createContext, useContext, useState, type ReactNode } from 'react'
import { initialTasks, type Task } from '../data/tasks'

type TasksContextType = {
  tasks: Task[]
  addTask: (title: string) => void
  deleteTask: (id: number) => void
}

const TasksContext = createContext<TasksContextType | null>(null)

type TasksProviderProps = {
  children: ReactNode
}

export function TasksProvider({ children }: TasksProviderProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  function addTask(title: string) {
    const trimmed = title.trim()

    if (!trimmed) {
      return
    }

    const newTask: Task = {
      id: Date.now(),
      title: trimmed,
    }

    setTasks((current) => [newTask, ...current])
  }

  function deleteTask(id: number) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <TasksContext.Provider value={{ tasks, addTask, deleteTask }}>
      {children}
    </TasksContext.Provider>
  )
}

export function useTasks() {
  const context = useContext(TasksContext)

  if (!context) {
    throw new Error('useTasks must be used inside TasksProvider')
  }

  return context
}