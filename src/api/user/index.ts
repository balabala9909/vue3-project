// 统一管理项目用户相关的接口
import request from "@/utils/request";

import type { loginFormData, loginResponseData, userInfoResponseData, refreshTokenResponseData } from './type'

// 项目用户相关的请求数据
enum API {
  LOGIN_URL = "/admin/acl/index/login",
  USERINFO_URL = "/admin/acl/index/info",
  LOGOUT_URL = "/admin/acl/index/logout",
  REFRESH_TOKEN_URL = "/admin/acl/index/refreshToken"
}

// 登录接口
export const reqLogin = (data: loginFormData) => request.post<any, loginResponseData>(API.LOGIN_URL, data)

// 获取用户信息
export const reqUserInfo = () => request.get<any, userInfoResponseData>(API.USERINFO_URL)

// 退出登录
export const reqLogout = () => request.post<any, any>(API.LOGOUT_URL)

// 刷新 Token 接口
export const reqRefreshToken = (refreshToken: string) => request.post<any, refreshTokenResponseData>(API.REFRESH_TOKEN_URL, { refreshToken })