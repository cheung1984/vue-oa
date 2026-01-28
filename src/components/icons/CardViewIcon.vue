<template>
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M5.66683 1.33398H10.3335V6.00065H8.66683V7.55621H13.0002V10.0007H14.6668V14.6673H10.0002V10.0007H11.6668V8.88954H4.3335V10.0006H6.00016V14.6673H1.3335V10.0006H3.00016V7.55621H7.3335V6.00065H5.66683V1.33398ZM9.00016 4.66732V2.66732H7.00016V4.66732H9.00016ZM2.66683 11.334V13.334H4.66683V11.334H2.66683ZM11.3335 11.334V13.334H13.3335V11.334H11.3335Z"
      fill="black" fill-opacity="0.9" />
  </svg>
</template>

<script setup lang="ts">
interface Props {
  color?: string
}

withDefaults(defineProps<Props>(), {
  color: 'rgba(0, 0, 0, 0.8)'
})
</script>
