<template>
  <div class="task-toolbar">
    <!-- 完成状态下拉 -->
    <div class="toolbar-item-wrapper">
      <div class="toolbar-item">
        <label class="toolbar-label">完成状态</label>
        <div class="select-wrapper" @click="toggleDropdown">
          <input v-model="selectedStatus" type="text" readonly class="select-input" placeholder="全部" />
          <ChevronDownIcon :class="{ 'rotated': dropdownOpen }" class="chevron-icon" />
          <div v-show="dropdownOpen" class="dropdown-menu">
            <div v-for="option in statusOptions" :key="option.value" class="dropdown-item"
              @click.stop="selectOption(option)">
              {{ option.label }}
            </div>
          </div>
        </div>
      </div>

      <!-- 搜索框 -->
      <div class="toolbar-item">
        <div class="search-wrapper">
          <SearchIcon class="search-icon" />
          <!-- <input v-model="searchText" type="text" class="search-input" placeholder="请输入" @input="handleSearch" /> -->
        </div>
      </div>
    </div>
    <div class="toolbar-item-wrapper">
      <!-- 列表视图按钮 -->
      <div class="toolbar-item">
        <button class="view-button" @click="handleViewToggle">
          <ListIcon class="list-icon" />
          <span>列表视图</span>
        </button>
      </div>

      <!-- 一键催办按钮 -->
      <!-- <div class="toolbar-item">
        <button class="btn btn-urge" @click="handleUrge">
          一键催办
        </button>
      </div> -->

      <!-- 导出按钮 -->
      <div class="toolbar-item">
        <button class="btn btn-export" @click="handleExport">
          导出
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import ChevronDownIcon from './icons/ChevronDownIcon.vue'
import SearchIcon from './icons/SearchIcon.vue'
import ListIcon from './icons/ListIcon.vue'

interface StatusOption {
  label: string
  value: string
}

const selectedStatus = ref('全部')
const searchText = ref('')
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

const toggleDropdown = () => {
  dropdownOpen.value = !dropdownOpen.value
}

const selectOption = (option: StatusOption) => {
  selectedStatus.value = option.label
  dropdownOpen.value = false
  emit('status-change', option.value)
}

const handleSearch = () => {
  emit('search', searchText.value)
}

const handleViewToggle = () => {
  emit('view-toggle')
}

const handleUrge = () => {
  emit('urge')
}

const handleExport = () => {
  emit('export')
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
  'search': [value: string]
  'view-toggle': []
  'urge': []
  'export': []
}>()
</script>

<style scoped>
.task-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  /* padding: 16px; */
  background: white;
  border-radius: 8px;
  flex-wrap: wrap;
}

.toolbar-item-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.toolbar-item {
  display: flex;
  align-items: center;
}

.toolbar-label {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  margin-right: 8px;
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
  background: white;
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s;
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

/* 搜索框 */
.search-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 200px;
}

.search-icon {
  position: absolute;
  left: 12px;
  width: 16px;
  height: 16px;
  pointer-events: none;
}

.search-input {
  width: 100%;
  height: 32px;
  padding: 6px 12px 6px 36px;
  border: 1px solid #d9dee7;
  border-radius: 6px;
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  background: white;
  outline: none;
  transition: border-color 0.2s;
}

.search-input::placeholder {
  color: rgba(0, 0, 0, 0.6);
}

.search-input:hover {
  border-color: #2158d9;
}

.search-input:focus {
  border-color: #2158d9;
}

/* 列表视图按钮 */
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

.list-icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

/* 按钮通用样式 */
.btn {
  height: 32px;
  padding: 6px 16px;
  border: none;
  border-radius: 6px;
  font-family: 'PingFang SC', sans-serif;
  font-weight: 500;
  font-size: 14px;
  line-height: 22px;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.btn:active {
  transform: translateY(0);
}

/* 一键催办按钮 */
.btn-urge {
  background: #2158d9;
  color: white;
}

.btn-urge:hover {
  background: #1a4db8;
  box-shadow: 0px 2px 8px 0px rgba(33, 88, 217, 0.3);
}

/* 导出按钮 */
.btn-export {
  background: #E6A23C;
  color: white;
}

.btn-export:hover {
  background: #e55a00;
  box-shadow: 0px 2px 8px 0px rgba(255, 103, 0, 0.3);
}

/* 响应式 */
@media (max-width: 768px) {
  .task-toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .toolbar-item {
    width: 100%;
  }

  .select-wrapper,
  .search-wrapper {
    width: 100%;
  }
}
</style>
