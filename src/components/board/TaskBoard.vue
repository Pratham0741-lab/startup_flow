<template>
  <div class="space-y-6 fade-in">
    <!-- Board Header -->
    <div class="flex items-center justify-between border-b border-slate-100 pb-4">
      <div>
        <h2 class="text-lg font-bold text-slate-800 tracking-tight">Kanban Board</h2>
        <p class="text-xs text-slate-400 font-medium">Drag and drop tasks between columns to update status</p>
      </div>

      <!-- Add Task Button -->
      <Button
        @click="openCreateModal('To Do')"
        variant="primary"
        size="sm"
        custom-class="font-semibold shadow-sm shadow-primary/10 gap-1.5 cursor-pointer"
      >
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" />
        </svg>
        New Task
      </Button>
    </div>

    <!-- Kanban Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
      <TaskColumn
        v-for="status in columns"
        :key="status"
        :status="status"
        :tasks="taskStore.tasksByStatus[status] || []"
        @addTask="openCreateModal"
        @editTask="openEditModal"
      />
    </div>

    <!-- Task Create / Edit Modal -->
    <Modal :show="showModal" @close="closeModal" maxWidth="md">
      <template #title>
        {{ modalMode === 'create' ? 'Create New Task' : 'Edit Task' }}
      </template>

      <template #body>
        <div class="space-y-4 text-left">
          <!-- Title -->
          <div>
            <label for="task-title" class="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Task Title</label>
            <input
              id="task-title"
              type="text"
              v-model="form.title"
              placeholder="e.g. Landing Page Design"
              :class="[
                'block w-full px-3.5 py-2.5 border rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all duration-200',
                formErrors.title ? 'border-red-300 bg-red-50/10 focus:border-red-500 focus:ring-red-100' : 'border-slate-200'
              ]"
            />
            <p v-if="formErrors.title" class="mt-1 text-xs text-red-500">{{ formErrors.title }}</p>
          </div>

          <!-- Grid for Priority & Status -->
          <div class="grid grid-cols-2 gap-4">
            <!-- Priority -->
            <div>
              <label for="task-priority" class="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Priority</label>
              <select
                id="task-priority"
                v-model="form.priority"
                class="block w-full px-3.5 py-2.5 border border-slate-200 bg-white rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all duration-200"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <!-- Status -->
            <div>
              <label for="task-status" class="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Status</label>
              <select
                id="task-status"
                v-model="form.status"
                class="block w-full px-3.5 py-2.5 border border-slate-200 bg-white rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all duration-200"
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>
          </div>

          <!-- Grid for Assignee & Due Date -->
          <div class="grid grid-cols-2 gap-4">
            <!-- Assignee -->
            <div>
              <label for="task-assignee" class="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Assignee</label>
              <input
                id="task-assignee"
                type="text"
                v-model="form.assignee"
                placeholder="e.g. Pratham"
                :class="[
                  'block w-full px-3.5 py-2.5 border rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all duration-200',
                  formErrors.assignee ? 'border-red-300 bg-red-50/10 focus:border-red-500 focus:ring-red-100' : 'border-slate-200'
                ]"
              />
              <p v-if="formErrors.assignee" class="mt-1 text-xs text-red-500">{{ formErrors.assignee }}</p>
            </div>

            <!-- Due Date -->
            <div>
              <label for="task-duedate" class="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Due Date</label>
              <input
                id="task-duedate"
                type="date"
                v-model="form.dueDate"
                class="block w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all duration-200"
              />
            </div>
          </div>
        </div>
      </template>

      <template #footer>
        <!-- Delete Button (Only in Edit Mode) -->
        <Button
          v-if="modalMode === 'edit'"
          @click="handleDelete"
          variant="danger"
          size="md"
          custom-class="mr-auto font-semibold cursor-pointer"
        >
          Delete Task
        </Button>

        <Button
          @click="closeModal"
          variant="outline"
          size="md"
          custom-class="font-semibold cursor-pointer"
        >
          Cancel
        </Button>

        <Button
          @click="handleSave"
          variant="primary"
          size="md"
          custom-class="font-semibold cursor-pointer"
        >
          {{ modalMode === 'create' ? 'Create Task' : 'Save Changes' }}
        </Button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useTaskStore } from '@/stores/taskStore'
import Button from '@/components/common/Button.vue'
import Modal from '@/components/common/Modal.vue'
import TaskColumn from './TaskColumn.vue'

const taskStore = useTaskStore()
const columns = ['To Do', 'In Progress', 'Done']

const showModal = ref(false)
const modalMode = ref('create') // 'create' | 'edit'
const selectedTaskId = ref(null)

const form = reactive({
  title: '',
  priority: 'Medium',
  status: 'To Do',
  dueDate: '',
  assignee: '',
})

const formErrors = reactive({
  title: '',
  assignee: '',
})

const openCreateModal = (defaultStatus = 'To Do') => {
  modalMode.value = 'create'
  selectedTaskId.value = null
  
  form.title = ''
  form.priority = 'Medium'
  form.status = defaultStatus
  form.dueDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // default 1 week from now
  form.assignee = 'Pratham'
  
  formErrors.title = ''
  formErrors.assignee = ''
  
  showModal.value = true
}

const openEditModal = (task) => {
  modalMode.value = 'edit'
  selectedTaskId.value = task.id
  
  form.title = task.title
  form.priority = task.priority
  form.status = task.status
  form.dueDate = task.dueDate
  form.assignee = task.assignee
  
  formErrors.title = ''
  formErrors.assignee = ''
  
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

const validateForm = () => {
  let isValid = true
  formErrors.title = ''
  formErrors.assignee = ''
  
  if (!form.title.trim()) {
    formErrors.title = 'Title is required'
    isValid = false
  }
  if (!form.assignee.trim()) {
    formErrors.assignee = 'Assignee is required'
    isValid = false
  }
  
  return isValid
}

const handleSave = () => {
  if (!validateForm()) return
  
  if (modalMode.value === 'create') {
    taskStore.addTask({ ...form })
  } else {
    taskStore.editTask(selectedTaskId.value, { ...form })
  }
  
  closeModal()
}

const handleDelete = () => {
  if (selectedTaskId.value) {
    if (confirm('Are you sure you want to delete this task?')) {
      taskStore.deleteTask(selectedTaskId.value)
      closeModal()
    }
  }
}
</script>
