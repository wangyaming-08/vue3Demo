import axios from 'axios'
import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios'

// 定义统一响应数据结构
interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
  success: boolean
}
// 定义分页数据结构
export interface PaginatedData<T = unknown> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

// 错误类型定义
interface RequestError extends Error {
  code?: number
  status?: number
  config?: AxiosRequestConfig
}

// 创建axios实例
const request: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_API,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json;charset=UTF-8',
  },
})

// 请求拦截器
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 添加token认证（暂时不需要）
    return config
  },
  (error: RequestError) => {
    return Promise.reject(error)
  },
)

// 响应拦截器
request.interceptors.response.use(
  (respones: AxiosResponse<ApiResponse>) => {
    const { data } = respones
    // 根据业务需求处理响应数据
    if (data.code === 200) {
      return respones
    } else {
      // 统一错误处理
      const error: RequestError = new Error(data.message || '请求错误')
      error.code = data.code
      return Promise.reject(error)
    }
  },
  (error: RequestError) => {
    // 处理响应错误
    if (error) {
      const status = error?.status
      let errorMessage = '网络异常，请稍后重试'
      if (status) {
        switch (status) {
          case 400:
            errorMessage = '请求错误(400)'
            break
          case 401:
            errorMessage = '未授权，请重新登录(401)'
            break
          case 403:
            errorMessage = '拒绝访问(403)'
            break
          case 404:
            errorMessage = '请求出错(404)'
            break
          case 408:
            errorMessage = '请求超时(408)'
            break
          case 500:
            errorMessage = '服务器错误(500)'
            break
          case 501:
            errorMessage = '服务未实现(501)'
            break
          case 502:
            errorMessage = '网络错误(502)'
            break
          case 503:
            errorMessage = '服务不可用(503)'
            break
          case 504:
            errorMessage = '网络超时(504)'
            break
          case 505:
            errorMessage = 'HTTP版本不受支持(505)'
            break
          default:
            errorMessage = `连接出错(${status})!`
        }
      } else if (error.message === 'ECONNABORTED') {
        errorMessage = '请求超时，请稍后重试'
      }
      error.message = errorMessage
      error.status = status
      return Promise.reject(error)
    }
    return Promise.reject(new Error('未知错误'))
  },
)

export const requester = async <T = unknown>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<T> => {
  try {
    const response = await request<ApiResponse<T>>({
      url,
      ...config,
    })
    return response.data.data
  } catch (error) {
    throw error as RequestError
  }
}
