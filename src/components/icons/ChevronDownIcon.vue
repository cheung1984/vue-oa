<template>
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    :class="{ 'rotated': rotated }"
  >
    <path
      d="M4 6L8 10L12 6"
      :stroke="color || 'rgba(0, 0, 0, 0.8)'"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<script setup lang="ts">
interface Props {
  color?: string
  rotated?: boolean
}

withDefaults(defineProps<Props>(), {
  color: 'rgba(0, 0, 0, 0.8)',
  rotated: false
})
</script>

<style scoped>
svg {
  transition: transform 0.3s;
}

svg.rotated {
  transform: rotate(180deg);
}
</style>
