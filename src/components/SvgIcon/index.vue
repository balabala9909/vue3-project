<template>
  <svg :style="{ width, height }">
    <use :xlink:href="profix + name"></use>
  </svg>
</template>

<script setup name="index">
defineProps({
  profix: {
    type: String,
    default: '#icon-'
  },
  name: String,
  color: {
    type: String,
    default: ''
  },
  width: {
    type: String,
    default: '16px'
  },
  height: {
    type: String,
    default: '16px'
  }
})

</script>

<style></style>