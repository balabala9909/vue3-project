<template>
  <div class="box"> <img src="../../assets/images/error_images/404.png" alt="">


    <button @click="gohome">去首页</button>
  </div>

</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
let $router = useRouter()
const gohome = () => {
  $router.push('/home')
}
</script>

<style scoped>
.box {
  width: 100vw;
  height: 100vh;
  background-color: pink;
  display: flex;
  justify-content: center;

  .button {
    width: 50px;
    height: 50px;
  }
}
</style>