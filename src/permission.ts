// 路由鉴权，项目中路由能不能被权限的设置
import router from '@/router'
//引入项目名字
import setting from '@/setting'
//全局守卫：项目中任意路由切换回触发的钩子
import nprogress from 'nprogress'
//去掉加载的小圆球
nprogress.configure({showSpinner:false})
//引入进度条样式
import 'nprogress/nprogress.css'

//引入仓库
import useUserStore from './store/modules/user'
import pinia from './store'
const userStore = useUserStore(pinia)
//全局前置守卫
router.beforeEach(async (to:any, _from, next) => {
  document.title =`${ setting.title }- ${to.meta.title}`
  //获取token，判断用户登录
  let token = userStore.token
  //获取用户信息
  let username = userStore.username

  nprogress.start()
  if(token){
    if(to.path == '/login'){
      next({path:'/'})
    }else{
      if(username){
        next()
      }else{
        try{
          await userStore.userInfo()
          next({...to})
        }catch(error){
          // token过期
          try {
            await userStore.userLogout();
          } catch {
            // logout API may fail if token is already expired; clear local state anyway
          }
          next({path:'/login',query:{redirect:to.path}})

        }
      }
      
    }

  }else{
    if(to.path== '/login'){
      next()
    }else{
      next({path:'/login',query:{redirect:to.path}})
    }
  }
  // 路由放行函数
  // to and from are both route objects. must call `next`.
})

router.afterEach((_to, _from) => {
  // to and from are both route objects.
  nprogress.done()
})

//任意路由切换实现进度条业务 nprogress