import { defineStore } from "pinia";
import { reqLogin, reqUserInfo, reqLogout } from '@/api/user'
import type { loginFormData, loginResponseData, userInfoResponseData } from '@/api/user/type'
import { SET_TOKEN, GET_TOKEN, REMOVE_TOKEN } from "@/utils/token";
import { constantRoute, asnycRoute, anyRoute } from '@/router/routes'

// @ts-ignore
import cloneDeep from 'lodash/cloneDeep'
import router from "@/router";

// 过滤路由
function filterAsyncRoute(asnycRoute: any, routes: any) {
  return asnycRoute.filter((item: any) => {
    if (routes.includes(item.name)) {
      if (item.children && item.children.length > 0) {
        item.children = filterAsyncRoute(item.children, routes)
      }
      return true
    }
  })
}

let useUserStore = defineStore('User', {
  state: () => ({
    token: GET_TOKEN() || '',
    menuRoutes: constantRoute,
    username: '',
    avatar: '',
    buttons: [] as string[]
  }),
  actions: {
    async userLogin(data: loginFormData) {
      let result: loginResponseData = await reqLogin(data)
      console.log(result);
      if (result.code === 200) {
        const token = result.data
        this.token = token
        SET_TOKEN(token)
        return 'ok';
      } else {
        return Promise.reject(new Error(result.message))
      }
    },
    async userInfo() {
      // 获取用户信息存仓库
      let result: userInfoResponseData = await reqUserInfo();
      if (result.code == 200) {
        console.log(result.data);
        const data = result.data as any
        this.username = data.name;
        this.avatar = data.avatar;
        this.buttons = data.buttons;
        let userAsyncRoute = filterAsyncRoute(cloneDeep(asnycRoute), data.routes);
        this.menuRoutes = [...constantRoute, ...userAsyncRoute, anyRoute];
        [...userAsyncRoute, anyRoute].forEach((route: any) => {
          router.addRoute(route);
        });
        return 'ok';
      } else {
        return Promise.reject(new Error(result.message));
      }
    },
    async userLogout() {
      let result: any = await reqLogout()
      console.log(result);
      if (result.code === 200) {
        this.token = ''
        this.username = ''
        this.avatar = ''
        this.buttons = []
        REMOVE_TOKEN()
        return 'ok'
      } else {
        return Promise.reject(new Error(result.message))
      }
    },
  },
  getters: {

  }

})

export default useUserStore;