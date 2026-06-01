import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useTaskStore } from './taskStore'

export const useAiStore = defineStore('ai', () => {
  const messages = ref([
    {
      id: 1,
      sender: 'ai',
      text: "Hi Pratham! I'm your AI project assistant. How can I help you optimize your team's workflow today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ])

  const suggestions = ref([
    { label: 'Summarize pending tasks', value: 'Summarize pending tasks' },
    { label: 'Show overdue tasks', value: 'Show overdue tasks' },
    { label: 'Generate weekly report', value: 'Generate weekly report' },
    { label: 'Predict project delays', value: 'Predict project delays' },
    { label: 'Suggest task assignments', value: 'Suggest task assignments' },
  ])

  const isTyping = ref(false)

  const sendMessage = async (text) => {
    if (!text.trim()) return

    const taskStore = useTaskStore()
    const now = new Date()
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

    // Add user message
    messages.value.push({
      id: Date.now(),
      sender: 'user',
      text: text,
      time: timeStr,
    })

    isTyping.value = true

    // Simulate AI response delay
    setTimeout(() => {
      let replyText = ""
      const cleanText = text.toLowerCase()

      if (cleanText.includes('summarize pending') || cleanText.includes('pending tasks') || cleanText.includes('summarize')) {
        const pending = taskStore.tasks.filter(t => t.status !== 'Done')
        if (pending.length === 0) {
          replyText = "You have no pending tasks! Excellent work, all tasks are completed. 🎉"
        } else {
          const toDoCount = pending.filter(t => t.status === 'To Do').length
          const inProgressCount = pending.filter(t => t.status === 'In Progress').length
          
          replyText = `You have **${pending.length} pending tasks** in your backlog:\n\n` +
            `• **In Progress (${inProgressCount}):**\n` +
            pending.filter(t => t.status === 'In Progress').map(t => `  - *${t.title}* (Assigned to ${t.assignee}, Due: ${t.dueDate})`).join('\n') + '\n\n' +
            `• **To Do (${toDoCount}):**\n` +
            pending.filter(t => t.status === 'To Do').map(t => `  - *${t.title}* (Assigned to ${t.assignee}, Due: ${t.dueDate})`).join('\n')
        }
      } 
      
      else if (cleanText.includes('overdue')) {
        // Today is June 1, 2026 based on metadata
        const todayStr = '2026-06-01'
        const overdue = taskStore.tasks.filter(t => t.status !== 'Done' && t.dueDate < todayStr)

        if (overdue.length === 0) {
          replyText = "Great news! There are **no overdue tasks** on your board right now. Everything is on schedule."
        } else {
          replyText = `Warning! You have **${overdue.length} overdue task(s)**:\n\n` +
            overdue.map(t => `🚨 **${t.title}** (Status: ${t.status}, Assigned to: ${t.assignee}, Due: ${t.dueDate})`).join('\n') +
            `\n\nI recommend updating their schedule or escalating them.`
        }
      } 
      
      else if (cleanText.includes('weekly report') || cleanText.includes('report')) {
        const completed = taskStore.tasks.filter(t => t.status === 'Done')
        const inProgress = taskStore.tasks.filter(t => t.status === 'In Progress')
        const total = taskStore.tasks.length

        replyText = `### 📊 Weekly Project Report\n\n` +
          `• **Sprint Progress:** **${completed.length} / ${total}** tasks completed (${Math.round((completed.length / total) * 100)}% completion rate).\n` +
          `• **Done this week:**\n` +
          (completed.length ? completed.map(t => `  - ${t.title}`).join('\n') : "  - No tasks completed yet.") + '\n' +
          `• **Currently Active:**\n` +
          (inProgress.length ? inProgress.map(t => `  - ${t.title} (Assigned: ${t.assignee})`).join('\n') : "  - No active tasks.") + '\n\n' +
          `**AI Assessment:** Team velocity is steady. Focus on wrapping up active design reviews to prevent development bottlenecks.`
      } 
      
      else if (cleanText.includes('delay') || cleanText.includes('predict')) {
        replyText = `### 🔮 Project Delay Forecast\n\n` +
          `• **At Risk:** **MVP Development** (Due: July 15) is flagged at **Medium Risk**.\n` +
          `• **Reason:** It depends heavily on **Landing Page Design** (Due: June 25), which is currently In Progress. If design spills past June 25, dev start will be delayed.\n` +
          `• **Recommendation:** Pre-configure the boilerplate and build setup for the MVP now to compress development time.`
      } 
      
      else if (cleanText.includes('assign') || cleanText.includes('suggest task')) {
        replyText = `### 👥 AI Task Assignment Recommendations\n\n` +
          `• **Competitor Analysis** (To Do): Keep assigned to **Sarah**. She has completed 1 task and is currently wrapping up Market Research.\n` +
          `• **MVP Development** (To Do): Assign to **Pratham**. He has a high completion velocity (3 tasks done) and is best suited for core execution.\n` +
          `• **User Testing** (To Do): Assign to **Emily**. She has no active tasks currently in progress and can focus entirely on recruitment and testing design.`
      } 
      
      else {
        replyText = `I processed your request, Pratham. I'm equipped to assist you with tasks, timelines, and reporting.\n\n` +
          `Feel free to use one of the quick actions below, or ask me specific questions like:\n` +
          `• *"Summarize pending tasks"*\n` +
          `• *"List overdue tasks"*`
      }

      messages.value.push({
        id: Date.now(),
        sender: 'ai',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      })
      isTyping.value = false
    }, 850)
  }

  return {
    messages,
    suggestions,
    isTyping,
    sendMessage,
  }
})
