<template>

  <el-button size="small" icon="refresh" circle @click="userefresh()"></el-button>
  <el-button size="small" icon="FullScreen" circle @click="FullScreen()"></el-button>


  <el-popover trigger="hover" title="主题设置" width="300px" placement="bottom">
    <!-- 芳表单组件 -->
    <el-form>
      <el-form-item label="主题颜色">
        <el-color-picker @change="changecolor" v-model="color" show-alpha :predefine="predefineColors"
          :teleported='false' />
      </el-form-item>
      <el-form-item label="暗黑模式">
        <el-switch @change="changedark" v-model="dark" size="small" inline-prompt inactive-icon="Sunny"
          active-icon="MoonNight" />
      </el-form-item>
    </el-form>
    <template #reference>
      <el-button size="small" icon="Setting" circle></el-button>
    </template>
  </el-popover>

  <img :src="userStore.avatar" style="width: 24px;height: 24px; margin: 0px 10px;">
  <!-- 下拉菜单 -->
  <el-dropdown>
    <span class="el-dropdown-link">
      {{ userStore.username }}
      <el-icon class="el-icon--right">
        <arrow-down />
      </el-icon>
    </span>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="logout">退出登录</el-dropdown-item>

      </el-dropdown-menu>
    </template>
  </el-dropdown>

</template>
<script setup lang="ts">
import useLayOutSettingStore from '@/store/modules/setting'

// 获取用户相关仓库
import useUserStore from '@/store/modules/user'
let userStore = useUserStore()
import { useRouter, useRoute } from 'vue-router'
const layOutSettingStore = useLayOutSettingStore()
const $router = useRouter()
const $route = useRoute()
const userefresh = () => {
  layOutSettingStore.refresh = !layOutSettingStore.refresh
}
//全屏
const FullScreen = () => {
  // console.log(document.fullscreenElement);
  // 用来判断是否全屏。true null
  let full = document.fullscreenElement;
  if (!full) {
    // 利用文档的根节点的方案实现全屏模式
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen()
  }

}
//退出登录
const logout = async () => {
  await userStore.userLogout()
  //清除数据
  $router.push({ path: '/login', query: { redirect: $route.path } })
}
//yanse 
import { ref } from 'vue'

const color = ref('rgba(255, 69, 0, 0.68)')
const predefineColors = ref([
  '#ff4500',
  '#ff8c00',
  '#ffd700',
  '#90ee90',
  '#00ced1',
  '#1e90ff',
  '#c71585',
  'rgba(255, 69, 0, 0.68)',
  'rgb(255, 120, 0)',
  'hsv(51, 100, 98)',
  'hsva(120, 40, 94, 0.5)',
  'hsl(181, 100%, 37%)',
  'hsla(209, 100%, 56%, 0.73)',
  '#c7158577',
])
// 暗黑模式切换
const changedark = () => {
  let html = document.documentElement;
  dark.value ? html.className = 'dark' : html.className = ""
}
const changecolor = () => {
  const el = document.documentElement
  el.style.setProperty('--el-color-primary', color.value)
}
//暗黑模式
let dark = ref<boolean>(true)
</script>
<style lang="scss"></style>