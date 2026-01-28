<template>
  <div class="filter-toolbar">
    <!-- 填写状态下拉 -->
    <div class="toolbar-item">
      <label class="toolbar-label">完成状态</label>
      <div class="select-wrapper" @click="toggleDropdown">
        <input
          v-model="selectedStatus"
          type="text"
          readonly
          class="select-input"
          placeholder="全部"
        />
        <ChevronDownIcon 
          :class="{ 'rotated': dropdownOpen }"
          class="chevron-icon"
        />
        <div 
          v-show="dropdownOpen"
          class="dropdown-menu"
        >
          <div
            v-for="option in statusOptions"
            :key="option.value"
            class="dropdown-item"
            @click.stop="selectOption(option)"
          >
            {{ option.label }}
          </div>
        </div>
      </div>
    </div>

    <!-- 工作类别单选按钮组 -->
    <div class="toolbar-item">
      <label class="toolbar-label">工作类别</label>
      <div class="radio-group">
        <label
          v-for="option in workCategoryOptions"
          :key="option.value"
          class="radio-item"
          :class="{ 'checked': selectedWorkCategory === option.value }"
        >
          <input
            type="radio"
            :value="option.value"
            v-model="selectedWorkCategory"
            @change="handleWorkCategoryChange"
            class="radio-input"
          />
          <span class="radio-label">{{ option.label }}</span>
        </label>
      </div>
    </div>

    <!-- 卡片视图按钮 -->
    <div class="toolbar-item toolbar-item-right">
      <button class="view-button" @click="handleViewToggle">
        <CardViewIcon class="card-icon" />
        <span>卡片视图</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import ChevronDownIcon from './icons/ChevronDownIcon.vue'
import CardViewIcon from './icons/CardViewIcon.vue'

interface StatusOption {
  label: string
  value: string
}

interface WorkCategoryOption {
  label: string
  value: string
}

const selectedStatus = ref('全部')
const selectedWorkCategory = ref('0')
const dropdownOpen = ref(false)

const statusOptions: StatusOption[] = [
  { label: '全部', value: '0' },
  { label: '待填写', value: '1' },
  { label: '执行中', value: '2' },
  { label: '未完成', value: '3' },
  { label: '已完成', value: '4' },
  { label: '延期中', value: '5' },
  { label: '已超时', value: '6' }
]

const workCategoryOptions: WorkCategoryOption[] = [
  { label: '全部', value: '0' },
  { label: '主办部门', value: '1' },
  { label: '协办部门', value: '2' }
]

const toggleDropdown = () => {
  dropdownOpen.value = !dropdownOpen.value
}

const selectOption = (option: StatusOption) => {
  selectedStatus.value = option.label
  dropdownOpen.value = false
  emit('status-change', option.value)
}

const handleWorkCategoryChange = () => {
  emit('work-category-change', selectedWorkCategory.value)
}

const handleViewToggle = () => {
  emit('view-toggle')
}

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  if (!target.closest('.select-wrapper')) {
    dropdownOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

const emit = defineEmits<{
  'status-change': [value: string]
  'work-category-change': [value: string]
  'view-toggle': []
}>()
</script>

<style scoped>
.filter-toolbar {
  display: flex;
  align-items: center;
  gap: 24px;
  /* padding: 16px; */
  background: white;
  border-radius: 8px;
  flex-wrap: wrap;
}

.toolbar-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.toolbar-item-right {
  margin-left: auto;
}

.toolbar-label {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  white-space: nowrap;
}

/* 下拉选择框 */
.select-wrapper {
  position: relative;
  min-width: 120px;
}

.select-input {
  width: 100%;
  height: 32px;
  padding: 6px 32px 6px 12px;
  border: 1px solid #d9dee7;
  border-radius: 6px;
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  background: #f4f7fb;
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s, background-color 0.2s;
}

.select-input:hover {
  border-color: #2158d9;
}

.select-input:focus {
  border-color: #2158d9;
}

.chevron-icon {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  pointer-events: none;
  transition: transform 0.3s;
}

.chevron-icon.rotated {
  transform: translateY(-50%) rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #d9dee7;
  border-radius: 6px;
  box-shadow: 0px 4px 12px 0px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  max-height: 200px;
  overflow-y: auto;
}

.dropdown-item {
  padding: 8px 12px;
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  cursor: pointer;
  transition: background-color 0.2s;
}

.dropdown-item:hover {
  background-color: #f4f7fb;
}

.dropdown-item:first-child {
  border-radius: 6px 6px 0 0;
}

.dropdown-item:last-child {
  border-radius: 0 0 6px 6px;
}

/* 工作类别单选按钮组 */
.radio-group {
  display: flex;
  align-items: center;
  gap: 16px;
}

.radio-item {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  user-select: none;
}

.radio-input {
  width: 16px;
  height: 16px;
  margin: 0;
  cursor: pointer;
  appearance: none;
  border: 1.5px solid #d9dee7;
  border-radius: 50%;
  background: white;
  position: relative;
  transition: all 0.2s;
  flex-shrink: 0;
}

.radio-input:hover {
  border-color: #2158d9;
}

.radio-input:checked {
  border-color: #2158d9;
  background: #2158d9;
}

.radio-input:checked::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: white;
}

.radio-item.checked .radio-input {
  border-color: #2158d9;
  background: #2158d9;
}

.radio-label {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  cursor: pointer;
}

/* 卡片视图按钮 */
.view-button {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 6px 16px;
  border: 1px solid #d9dee7;
  border-radius: 6px;
  background: white;
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.view-button:hover {
  background: #f4f7fb;
  border-color: #2158d9;
}

.view-button:active {
  background: #e6eaf1;
  transform: scale(0.98);
}

.card-icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

/* 响应式 */
@media (max-width: 768px) {
  .filter-toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .toolbar-item {
    width: 100%;
    justify-content: space-between;
  }

  .toolbar-item-right {
    margin-left: 0;
  }

  .select-wrapper {
    width: 100%;
    min-width: auto;
  }

  .radio-group {
    flex-wrap: wrap;
  }
}
</style>
