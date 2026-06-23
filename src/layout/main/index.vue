<template>
  <!-- 路由组件出口 -->
  <router-view v-slot="{ Component }">
    <transition name="fade">
      <!-- 渲染layout一级路由的子路由 -->
      <component :is="Component" v-if="flag" />
    </transition>
  </router-view>
</template>

<script setup lang="ts">
import { watch, ref, nextTick } from 'vue'
import useLayOutSettingStore from '@/store/modules/setting'


const layOutSettingStore = useLayOutSettingStore()
let flag = ref(true)

watch(() => layOutSettingStore.refresh, () => {
  // console.log(123);
  flag.value = false
  //nextTick响应变化后变成更新后的dao
  nextTick(() => {
    flag.value = true
  })

})
</script>

<style lang="scss">
.fade-enter-from {
  opacity: 0;
  transform: rotate(0deg);
}

.fade-enter-to {
  opacity: 1;
  transform: rotate(360deg);
}

.fade-enter-active {

  transition: all 1s;
}
</style>