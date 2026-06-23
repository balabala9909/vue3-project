// 本地存储操作工具方法

// 存储 Access Token
export const SET_TOKEN = (token: string) => {
  localStorage.setItem('TOKEN', token)
}

// 获取 Access Token
export const GET_TOKEN = () => {
  return localStorage.getItem('TOKEN')
}

// 删除 Access Token
export const REMOVE_TOKEN = () => {
  localStorage.removeItem('TOKEN')
}

// 存储 Refresh Token
export const SET_REFRESH_TOKEN = (refreshToken: string) => {
  localStorage.setItem('REFRESH_TOKEN', refreshToken)
}

// 获取 Refresh Token
export const GET_REFRESH_TOKEN = () => {
  return localStorage.getItem('REFRESH_TOKEN')
}

// 删除 Refresh Token
export const REMOVE_REFRESH_TOKEN = () => {
  localStorage.removeItem('REFRESH_TOKEN')
}

// 清除所有 Token
export const CLEAR_ALL_TOKENS = () => {
  localStorage.removeItem('TOKEN')
  localStorage.removeItem('REFRESH_TOKEN')
}
