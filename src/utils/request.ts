import useUserStore from '@/store/modules/user'
import axios from 'axios'
import type { InternalAxiosRequestConfig } from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'
import pinia from '@/store'

// 创建 axios 实例，配置基本路径和超时时间
const request = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 5000
})

request.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const userStore = useUserStore(pinia)
  if (userStore.token) {
    config.headers = config.headers || {}
    config.headers.token = userStore.token
  }
  return config
})

request.interceptors.response.use(
  (response) => {
    const code = response.data.code
    if (code !== 200) {
      ElMessage({
        type: 'error',
        message: response.data.message,
      })
      return Promise.reject(new Error(response.data.message))
    }
    return response.data
  },

  (error) => {
    const { response } = error

    if (response?.status === 401) {
      ElMessage.error('登录已过期，请重新登录')
      router.push('/login')
      return Promise.reject(error)
    }

    let message = ''
    const status = response?.status
    switch (status) {
      case 403:
        message = '无权访问'
        break
      case 404:
        message = '请求地址错误'
        break
      case 500:
        message = '服务器错误'
        break
      default:
        message = '网络问题'
        break
    }
    ElMessage({
      type: 'error',
      message
    })
    return Promise.reject(error)
  }
)

export default request;