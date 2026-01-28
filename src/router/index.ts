import { createRouter, createWebHistory } from 'vue-router'
import TaskManagement from '../views/TaskManagement.vue'
import WorkTaskManagement from '../views/WorkTaskManagement.vue'
import TaskCompletionForm from '../views/TaskCompletionForm.vue'
import OverallSituation from '../views/OverallSituation.vue'
import TaskStatusForm from '../views/TaskStatusForm.vue'
import TaskStatusFormCopy from '../views/TaskStatusFormCopy.vue'
import DelayStatusForm from '../views/DelayStatusForm.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'task-management',
      component: TaskManagement
    },
    {
      path: '/task-management',
      name: 'task-management-alt',
      component: TaskManagement
    },
    {
      path: '/work-task-management',
      name: 'work-task-management',
      component: WorkTaskManagement
    },
    {
      path: '/task-completion-form',
      name: 'task-completion-form',
      component: TaskCompletionForm
    },
    {
      path: '/overall-situation',
      name: 'overall-situation',
      component: OverallSituation
    },
    {
      path: '/task-status-form',
      name: 'task-status-form',
      component: TaskStatusForm
    },
    {
      path: '/delay-status-form',
      name: 'delay-status-form',
      component: DelayStatusForm
    },
    {
      path: '/task-status-form-copy',
      name: 'task-status-form-copy',
      component: TaskStatusFormCopy
    }
  ]
})

export default router
