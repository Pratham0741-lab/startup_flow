import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTaskStore = defineStore('tasks', () => {
  const initialTasks = [
    { id: 1, title: 'Problem Statement', priority: 'High', status: 'Done', dueDate: '2026-05-10', assignee: 'Pratham' },
    { id: 2, title: 'Idea Validation', priority: 'Medium', status: 'Done', dueDate: '2026-05-15', assignee: 'Pratham' },
    { id: 3, title: 'Market Research', priority: 'Medium', status: 'In Progress', dueDate: '2026-06-10', assignee: 'Sarah' },
    { id: 4, title: 'Business Model Canvas', priority: 'High', status: 'Done', dueDate: '2026-05-20', assignee: 'Pratham' },
    { id: 5, title: 'Competitor Analysis', priority: 'Low', status: 'To Do', dueDate: '2026-06-18', assignee: 'Sarah' },
    { id: 6, title: 'Pitch Deck', priority: 'High', status: 'In Progress', dueDate: '2026-06-20', assignee: 'Pratham' },
    { id: 7, title: 'Landing Page Design', priority: 'High', status: 'In Progress', dueDate: '2026-06-25', assignee: 'Pratham' },
    { id: 8, title: 'MVP Development', priority: 'High', status: 'To Do', dueDate: '2026-07-15', assignee: 'Pratham' },
    { id: 9, title: 'User Testing', priority: 'Medium', status: 'To Do', dueDate: '2026-07-20', assignee: 'Emily' },
  ]

  const tasks = ref(JSON.parse(localStorage.getItem('taskflow_tasks')) || initialTasks)
  const searchQuery = ref('')

  // Activities feed list
  const activities = ref(JSON.parse(localStorage.getItem('taskflow_activities')) || [
    { id: 1, user: 'Pratham', action: 'completed', target: 'Business Model Canvas', time: '2 hours ago' },
    { id: 2, user: 'Sarah', action: 'moved', target: 'Market Research', detail: 'to In Progress', time: '4 hours ago' },
    { id: 3, user: 'Pratham', action: 'created', target: 'Landing Page Design', time: '1 day ago' },
  ])

  const saveToLocalStorage = () => {
    localStorage.setItem('taskflow_tasks', JSON.stringify(tasks.value))
    localStorage.setItem('taskflow_activities', JSON.stringify(activities.value))
  }

  const logActivity = (user, action, target, detail = '') => {
    const time = 'Just now'
    activities.value.unshift({
      id: Date.now(),
      user,
      action,
      target,
      detail,
      time,
    })
    // Keep only the last 15 activities
    if (activities.value.length > 15) {
      activities.value.pop()
    }
    saveToLocalStorage()
  }

  // Getters
  const filteredTasks = computed(() => {
    if (!searchQuery.value) return tasks.value
    const query = searchQuery.value.toLowerCase().trim()
    return tasks.value.filter(task => 
      task.title.toLowerCase().includes(query) ||
      task.assignee.toLowerCase().includes(query) ||
      task.priority.toLowerCase().includes(query)
    )
  })

  const tasksByStatus = computed(() => {
    return {
      'To Do': filteredTasks.value.filter(t => t.status === 'To Do'),
      'In Progress': filteredTasks.value.filter(t => t.status === 'In Progress'),
      'Done': filteredTasks.value.filter(t => t.status === 'Done'),
    }
  })

  const stats = computed(() => {
    const total = tasks.value.length
    const inProgress = tasks.value.filter(t => t.status === 'In Progress').length
    const completed = tasks.value.filter(t => t.status === 'Done').length
    
    // Find unique assignees
    const assignees = new Set(tasks.value.map(t => t.assignee))
    const teamMembers = assignees.size

    return {
      total,
      inProgress,
      completed,
      teamMembers,
    }
  })

  // Actions
  const addTask = (taskData, user = 'Pratham') => {
    const newTask = {
      id: Date.now(),
      title: taskData.title || 'Untitled Task',
      priority: taskData.priority || 'Medium',
      status: taskData.status || 'To Do',
      dueDate: taskData.dueDate || new Date().toISOString().split('T')[0],
      assignee: taskData.assignee || user,
    }
    tasks.value.push(newTask)
    logActivity(user, 'created', newTask.title)
    saveToLocalStorage()
  }

  const editTask = (id, updatedFields, user = 'Pratham') => {
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) {
      const oldTask = tasks.value[index]
      tasks.value[index] = { ...oldTask, ...updatedFields }
      
      // Log specific fields changed
      if (oldTask.title !== updatedFields.title) {
        logActivity(user, 'renamed', updatedFields.title, `(was ${oldTask.title})`)
      } else {
        logActivity(user, 'updated', oldTask.title)
      }
      
      saveToLocalStorage()
    }
  }

  const deleteTask = (id, user = 'Pratham') => {
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) {
      const task = tasks.value[index]
      tasks.value.splice(index, 1)
      logActivity(user, 'deleted', task.title)
      saveToLocalStorage()
    }
  }

  const updateTaskStatus = (id, newStatus, user = 'Pratham') => {
    const task = tasks.value.find(t => t.id === id)
    if (task && task.status !== newStatus) {
      const oldStatus = task.status
      task.status = newStatus
      logActivity(user, 'moved', task.title, `from ${oldStatus} to ${newStatus}`)
      saveToLocalStorage()
    }
  }

  return {
    tasks,
    searchQuery,
    activities,
    filteredTasks,
    tasksByStatus,
    stats,
    addTask,
    editTask,
    deleteTask,
    updateTaskStatus,
  }
})
