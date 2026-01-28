<template>
  <div class="task-card">
    <div class="task-header">
      <p class="task-title">{{ task.title }}</p>
    </div>
    <div class="task-body">
      <div
        v-for="(group, index) in groupedItems"
        :key="index"
        class="task-group"
        :class="{ 'has-border': index < groupedItems.length - 1 }"
      >
        <div class="task-name-row">
          <div
            class="task-name-badge"
            :class="{
              'badge-host': type === 'host',
              'badge-cohost': type === 'cohost'
            }"
          >
            <span>任务名称</span>
          </div>
          <p class="task-name-text">{{ group[0].name }}</p>
        </div>
        <div
          v-for="item in group"
          :key="item.id"
          class="task-item"
        >
          <div class="task-item-content">
            <div class="task-item-left">
              <div
                class="status-badge"
                :class="`status-${item.status}`"
              >
                <span>{{ getStatusText(item.status) }}</span>
              </div>
              <p class="task-description">{{ item.description }}</p>
            </div>
            <div
              class="task-item-actions"
              :class="{ 'single-action': item.actions.length === 1 }"
            >
              <IconButton
                v-for="action in item.actions"
                :key="action"
                :type="action"
                class="action-icon"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import IconButton from './IconButton.vue'

interface TaskItem {
  id: number
  name: string
  status: 'overdue' | 'delayed' | 'in-progress' | 'completed'
  description: string
  actions: string[]
}

interface Task {
  id: number
  title: string
  items: TaskItem[]
}

interface Props {
  task: Task
  type: 'host' | 'cohost'
}

const props = defineProps<Props>()

// 按任务名称分组
const groupedItems = computed(() => {
  const groups: TaskItem[][] = []
  const nameMap = new Map<string, TaskItem[]>()

  props.task.items.forEach(item => {
    if (!nameMap.has(item.name)) {
      nameMap.set(item.name, [])
    }
    nameMap.get(item.name)!.push(item)
  })

  nameMap.forEach(items => {
    groups.push(items)
  })

  return groups
})

const getStatusText = (status: string) => {
  const statusMap: Record<string, string> = {
    'overdue': '已超时',
    'delayed': '延期中',
    'in-progress': '执行中',
    'completed': '已完成'
  }
  return statusMap[status] || status
}
</script>

<style scoped>
.task-card {
  border: 1px solid #d9dee7;
  border-radius: 8px;
  overflow: hidden;
}

.task-header {
  background: #f4f7fb;
  padding: 5px 12px;
  border-radius: 8px 8px 0 0;
}

.task-title {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  margin: 0;
}

.task-body {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.task-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.task-group.has-border {
  border-bottom: 1px dashed #d9dee7;
  padding-bottom: 12px;
  margin-bottom: 0;
}

.task-name-row {
  display: flex;
  gap: 8px;
  align-items: center;
}

.task-name-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8px;
  height: 20px;
  border-radius: 2px 8px 8px 2px;
  flex-shrink: 0;
}

.badge-host {
  background: linear-gradient(to right, #e1eeff, #c6d8ff);
}

.badge-cohost {
  background: linear-gradient(to right, #ffecdf, #ffe0ca);
}

.badge-host span {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 20px;
  color: #2158d9;
}

.badge-cohost span {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 20px;
  color: #ff6700;
}

.task-name-text {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  margin: 0;
}

.task-item {
  display: flex;
  flex-direction: column;
}

.task-item-content {
  display: flex;
  gap: 24px;
  align-items: center;
}

.task-item-left {
  flex: 1 0 0;
  display: flex;
  gap: 8px;
  align-items: center;
}

.status-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8px;
  height: 20px;
  border: 0.5px solid;
  border-radius: 2px 4px 4px 2px;
  width: 64px;
  flex-shrink: 0;
}

.status-overdue {
  border-color: #ff9500;
}

.status-overdue span {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 20px;
  color: #ff8800;
}

.status-delayed {
  border-color: #ff8d87;
}

.status-delayed span {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 20px;
  color: #f12516;
}

.status-in-progress {
  border-color: #91e7c9;
}

.status-in-progress span {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 20px;
  color: #2ba471;
}

.status-completed {
  border-color: #c6cad0;
}

.status-completed span {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 20px;
  color: rgba(0, 0, 0, 0.6);
}

.task-description {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  margin: 0;
}

.task-item-actions {
  display: flex;
  gap: 16px;
  align-items: center;
  flex-shrink: 0;
}

.task-item-actions.single-action {
  width: 48px;
  justify-content: flex-end;
}

.action-icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  cursor: pointer;
}
</style>
