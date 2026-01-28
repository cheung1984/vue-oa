<template>
  <div class="collapsible-section">
    <div
      class="section-header"
      :class="{ 'header-host': type === 'host', 'header-cohost': type === 'cohost' }"
      @click="toggle"
    >
      <p class="header-text">{{ title }}</p>
      <div class="chevron-wrapper" :class="{ 'rotated': isExpanded }">
        <ChevronDownIcon />
      </div>
    </div>
    <div v-show="isExpanded" class="section-content">
      <TaskCard
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        :type="type"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TaskCard from './TaskCard.vue'
import ChevronDownIcon from './icons/ChevronDownIcon.vue'

interface Task {
  id: number
  title: string
  items: TaskItem[]
}

interface TaskItem {
  id: number
  name: string
  status: 'overdue' | 'delayed' | 'in-progress' | 'completed'
  description: string
  actions: string[]
}

interface Props {
  title: string
  tasks: Task[]
  type: 'host' | 'cohost'
}

const props = defineProps<Props>()
const isExpanded = ref(true)

const toggle = () => {
  isExpanded.value = !isExpanded.value
}
</script>

<style scoped>
.collapsible-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-header {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.section-header:hover {
  opacity: 0.9;
}

.header-host {
  background: #dfecff;
}

.header-cohost {
  background: #ffecdf;
}

.header-text {
  flex: 1 0 0;
  font-family: 'PingFang SC', sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  color: rgba(0, 0, 0, 0.8);
  margin: 0;
}

.chevron-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  transition: transform 0.3s;
  transform: scaleY(-1);
}

.chevron-wrapper.rotated {
  transform: scaleY(1);
}

.section-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
