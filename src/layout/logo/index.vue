<template>
  <div class="logo" v-if="setting.logoHidden">
    <img :src="setting.logo" alt="">
    <p>{{ setting.title }}</p>
  </div>

</template>

<script setup lang="ts" name="index">
import setting from '../../setting'
</script>

<style lang="scss">
.logo {
  height: $base-menu-logo-height;
  width: 100%;
  color: white;
  display: flex;
  align-items: center;
  padding: 10px;

  img {
    width: 40px;
    height: 40ox;
  }

  p {
    font-size: $base-logo-title-fontSize ;
    margin-left: 10px
  }
}
</style>