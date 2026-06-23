<template>
  <div class="tabbar">
    <div class="tabbar_left">
      <BreadCrumb></BreadCrumb>
    </div>
    <div class="tabbar_right">
      <setting></setting>
    </div>


  </div>
</template>
<script setup lang="ts">
import BreadCrumb from './breadcrumb/index.vue'
import setting from './setting/index.vue';
</script>
<style lang="scss">
.tabbar {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  // background-image: linear-gradient(to right, rgb(254, 253, 253), rgb(129, 128, 128), white);

  .tabbar_left {
    display: flex;
    align-items: center;
    margin-left: 20px;

  }

  .tabbar_right {
    display: flex;
    align-items: center;

  }

}
</style>