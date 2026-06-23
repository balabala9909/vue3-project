<template>

  <!-- 顶部左侧静态 -->
  <el-icon style="margin-right: 10px;" @click="changeIcon">
    <component :is="LayOutSettingStore.fold ? 'Fold' : 'Expand'"></component>
  </el-icon>
  <!-- 左侧面包屑 -->
  <el-breadcrumb separator-icon="ArrowRight">

    <el-breadcrumb-item v-for="(item, index) in $route.matched" :key="index" v-show="item.meta.title" :to="item.path">
      <el-icon>
        <component :is="item.meta.icon"></component>
      </el-icon>
      <span>{{ item.meta.title }}</span>
    </el-breadcrumb-item>

  </el-breadcrumb>

</template>
<script setup lang="ts" name="Brandcrumb">
// import { ref } from 'vue'
import useLayOutSettingStore from '@/store/modules/setting';
//引入路由组件
import { useRoute } from 'vue-router'
const $route = useRoute()
// console.log($route);


// 获取仓库
let LayOutSettingStore = useLayOutSettingStore();
const changeIcon = () => {
  LayOutSettingStore.fold = !LayOutSettingStore.fold
}
</script>
<style lang="scss"></style>