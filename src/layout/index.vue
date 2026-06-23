<template>
  <div class="layout_container">
    <div class="layout_slider" :class="{ fold: LayOutSettingStore.fold ? true : false }">
      <logo></logo>
      <!-- 展示菜单 -->
      <!-- 滚动组件 -->
      <el-scrollbar class="scrollbar">
        <!-- 菜单组件 -->
        <el-menu :collapse="LayOutSettingStore.fold ? true : false" :default-active="$route.path"
          background-color="$base-menu-background" text-color="white">
          <!-- 根据路由动态生成组件 -->
          <Menu :menuList="userStore.menuRoutes"></Menu>
          <!-- <menu ></menu> -->
        </el-menu>
      </el-scrollbar>
    </div>
    <!-- 顶部导航 -->
    <div class="layout_tabbar" :class="{ fold: LayOutSettingStore.fold ? true : false }">
      <Tabbar></Tabbar>
    </div>
    <!-- 内容展示区域 -->
    <div class="layout_main" :class="{ fold: LayOutSettingStore.fold ? true : false }">
      <Main></Main>

    </div>
  </div>
</template>

<script setup name="index" lang="ts">
//引入路由组件
import { useRoute } from 'vue-router'
//引入右侧内容展示
import Main from './main/index.vue'
import logo from './logo/index.vue'
//引入菜单组件
import Menu from './menu/index.vue'
//引入顶部tabbar
import Tabbar from './tabbar/index.vue'
//获取用户相关小仓库
import useUserStore from '@/store/modules/user';
//获取layout配置仓库
import useLayOutSettingStore from '@/store/modules/setting'

let LayOutSettingStore = useLayOutSettingStore()
let $route = useRoute()
let userStore = useUserStore()
</script>

<style lang="scss">
.layout_container {
  width: 100%;
  height: 100vh;
  // background-color: pink;


  .layout_slider {
    width: $base-menu-width ;
    height: 100vh;
    background-color: $base-menu-background ;
    transition: all 0.3s;
    color: white;

    .scrollbar {
      width: 100%;
      height: calc(100% - $base-menu-logo-height);

      .el-menu {
        border-right: none;
      }

    }

    &.fold {
      width: $base-menu-min-width;
    }
  }

  .layout_tabbar {
    height: $base-tabbar-height;
    width: calc(100% - $base-menu-width);
    // background-color: skyblue;
    position: fixed;
    top: 0%;
    left: $base-menu-width;
    transition: all 0.3s;

    &.fold {
      width: calc(100vw - $base-menu-min-width);
      left: $base-menu-min-width
    }
  }

  .layout_main {
    // background-color: yellow;
    width: calc(100% - $base-menu-width);
    height: calc(100% - $base-tabbar-height);
    position: absolute;
    top: $base-tabbar-height;
    left: $base-menu-width;
    padding: 20px;
    overflow: auto;
    transition: all 0.3s;

    &.fold {
      width: calc(100vw - $base-menu-min-width);
      left: $base-menu-min-width
    }
  }



}
</style>