<template>
  <div class="vertical-menu">
    <div
      v-for="item in menuItems"
      :key="item.id"
      class="menu-item"
      :class="{ active: activeItem === item.id }"
      @click="handleItemClick(item.id)"
    >
      {{ item.label }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface MenuItem {
  id: string
  label: string
}

interface Props {
  items?: MenuItem[]
  defaultActive?: string
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [
    { id: 'department', label: '部门工作' },
    { id: 'mid-year', label: '年中打分' },
    { id: 'year-end', label: '年底打分' }
  ],
  defaultActive: 'department'
})

const emit = defineEmits<{
  (e: 'change', id: string): void
}>()

const activeItem = ref<string>(props.defaultActive)

const menuItems = ref<MenuItem[]>(props.items)

const handleItemClick = (id: string) => {
  activeItem.value = id
  emit('change', id)
}
</script>

<style scoped>
.vertical-menu {
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  padding: 12px;
  display: flex;
  flex-direction: column;
  width: 200px;
  height: 90vh;
}

.menu-item {
  padding: 12px 16px;
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  cursor: pointer;
  transition: all 0.2s;
  user-select: none;
}

.menu-item:hover {
  background: rgba(33, 88, 217, 0.05);
}

.menu-item.active {
  background: rgba(33, 88, 217, 0.1);
  color: #2158d9;
  font-weight: 600;
}
</style>