// 定义用户相关数据的 TS 类型

// 用户登录接口
export interface loginFormData {
  username: string
  password: string
}

export interface ResponseData {
  code: number
  message: string
  ok: boolean
}

export interface loginResponseData extends ResponseData {
  data: string
}

export interface userInfoResponseData extends ResponseData {
  data: {
    routes: string[]
    buttons: string[]
    roles: string[]
    name: string
    avatar: string
  }
}

// 刷新 Token 接口返回类型
export interface refreshTokenResponseData extends ResponseData {
  data: {
    token: string
    refreshToken: string
  }
}