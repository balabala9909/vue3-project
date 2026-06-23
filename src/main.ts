import { createApp } from 'vue'
// import './style.css'
import App from '@/App.vue'
//映入模板的全局样式
import '@/styles/index.scss'
//引入element-plus插件与样式
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
//配置国际化 中文 
//@ts-ignore
import zhCn from 'element-plus/es/locale/lang/zh-cn'
//引入暗黑模式
import 'element-plus/theme-chalk/dark/css-vars.css'
//引入路由
import router from './router'
//引入pinia大仓库
import pinia from './store/index'
//获取应用实例对象
const app = createApp(App)

//安装element-plus插件
// app.use(ElementPlus);
app.use(router)
//element-plus国际化设置
app.use(ElementPlus, {
  locale: zhCn,
})
//使用pinia
app.use(pinia)
// console.log(import.meta.env)
//引入svg图标
import 'virtual:svg-icons-register'
//自定义插件
//使用全局守卫
import './permission'
import  GlobalComponents from '@/components/index'
app.use(GlobalComponents)





//测试假接口
// import axios from 'axios';
// axios({
//   url:'/api/user/login',
//   method:'post',
//   data:{
//     username:'admin',
//     password:'111111'
//   }
// })





import { isHasButton } from './directive/has'

isHasButton(app);

//挂载
app.mount('#app')



