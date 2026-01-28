<template>
  <div class="icon-button" @click="$emit('click')">
    <HistoryIcon v-if="icon === 'history'" />
    <EditIcon v-else-if="icon === 'edit'" />
    <BrowseIcon v-else-if="icon === 'browse'" />
  </div>
</template>

<script setup lang="ts">
import HistoryIcon from './icons/HistoryIcon.vue'
import EditIcon from './icons/EditIcon.vue'
import BrowseIcon from './icons/BrowseIcon.vue'

interface Props {
  icon: 'history' | 'edit' | 'browse'
}

defineProps<Props>()
defineEmits<{
  click: []
}>()
</script>

<style scoped>
.icon-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
}
</style>
