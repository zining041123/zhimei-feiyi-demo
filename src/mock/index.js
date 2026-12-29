// ============================================================
// Mock 拦截器：演示模式（无后端）
// 拦截 api 模块发出的请求，返回内置种子数据，保证前端满内容展示。
// 上线对接真实后端时，在 main.js 中注释掉 enableMock() 即可。
// ============================================================
import { products, videos, collections, activities, posts } from './data'

function ok(data) {
  return { code: 200, message: 'success', data }
}

// 分页
function paged(list, page = 0, size = 12) {
  const start = page * size
  const slice = list.slice(start, start + size)
  return {
    list: slice,
    total: list.length,
    page,
    size,
    totalPages: Math.ceil(list.length / size),
  }
}

// 根据 URL 匹配并返回 mock 数据
function handle(config) {
  const url = (config.url || '').split('?')[0]
  const method = (config.method || 'get').toLowerCase()
  const params = config.params || {}

  // 商品列表
  if (url === '/api/products' && method === 'get') {
    let list = products
    if (params.category) {
      list = list.filter((p) => p.category === params.category)
    }
    return ok(paged(list, params.page || 0, params.size || 12))
  }
  // 商品详情 /api/products/:id
  const productMatch = url.match(/^\/api\/products\/(\d+)$/)
  if (productMatch && method === 'get') {
    const p = products.find((x) => x.id === Number(productMatch[1]))
    return p ? ok(p) : { code: 404, message: '商品不存在', data: null }
  }
  // 视频列表
  if (url === '/api/videos' && method === 'get') {
    return ok(videos)
  }
  // 藏品列表
  if (url === '/api/collections' && method === 'get') {
    return ok(collections)
  }
  // 藏品详情 /api/collections/:id
  const colMatch = url.match(/^\/api\/collections\/(\d+)$/)
  if (colMatch && method === 'get') {
    const c = collections.find((x) => x.id === Number(colMatch[1]))
    return c ? ok(c) : { code: 404, message: '藏品不存在', data: null }
  }
  // 活动列表
  if (url === '/api/activities' && method === 'get') {
    return ok(activities)
  }
  // 帖子列表（支持 tag 过滤）
  if (url === '/api/posts' && method === 'get') {
    let list = posts
    if (params.tag) {
      list = list.filter((p) => (p.tags || '').split(',').includes(params.tag))
    }
    return ok(paged(list, params.page || 0, params.size || 10))
  }
  // 帖子详情 /api/posts/:id
  const postMatch = url.match(/^\/api\/posts\/(\d+)$/)
  if (postMatch && method === 'get') {
    const p = posts.find((x) => x.id === Number(postMatch[1]))
    return p ? ok(p) : { code: 404, message: '帖子不存在', data: null }
  }
  // 帖子评论 /api/posts/:id/comments
  const commentsMatch = url.match(/^\/api\/posts\/(\d+)\/comments$/)
  if (commentsMatch && method === 'get') {
    return ok([])
  }
  // 帖子点赞（演示模式直接返回成功）
  if (/^\/api\/posts\/\d+\/like$/.test(url)) {
    return ok(true)
  }
  // 发帖（演示模式：前端本地已处理，这里返回成功）
  if (url === '/api/posts' && method === 'post') {
    return ok({ id: Date.now() })
  }
  // 我的作品/帖子/报告（个人中心，演示返回空列表或示例）
  if (url === '/api/users/my/works') return ok(paged([], 0, 24))
  if (url === '/api/users/my/posts') return ok(paged(posts.slice(0, 3), 0, 24))
  if (url === '/api/users/my/reports') {
    return ok({ totalStudy: 12, totalWorks: 3, totalLikes: 156, level: '锦绣新秀' })
  }
  // 用户徽章
  if (/^\/api\/users\/\d+\/badges$/.test(url)) {
    return ok([{ id: 1, name: '初入绣坊', icon: '' }, { id: 2, name: '妙手生花', icon: '' }])
  }
  // 演示登录：任意账号密码均可登录
  if (url === '/api/auth/login' && method === 'post') {
    const body = config.data ? JSON.parse(config.data) : {}
    const username = body.username || '游客'
    return ok({
      token: 'demo-token-' + Date.now(),
      user: { id: 1, username, nickname: username, role: 'USER', points: 10, avatar: '' },
    })
  }
  // 演示注册
  if (url === '/api/auth/register' && method === 'post') {
    const body = config.data ? JSON.parse(config.data) : {}
    const username = body.username || '游客'
    return ok({
      token: 'demo-token-' + Date.now(),
      user: { id: 1, username, nickname: username, role: 'USER', points: 10, avatar: '' },
    })
  }
  // 当前用户：演示模式下从 localStorage 读取已登录用户
  if (url === '/api/auth/me' && method === 'get') {
    try {
      const raw = localStorage.getItem('user')
      if (raw) return ok(JSON.parse(raw))
    } catch (e) { /* ignore */ }
    return { code: 401, message: '未登录', data: null }
  }

  // 未匹配则放行给真实 axios（会走网络，最终由 axios 兜底报错）
  return null
}

export function enableMock(instance) {
  const originalAdapter = instance.defaults.adapter
  instance.defaults.adapter = async function (config) {
    const mockResult = handle(config)
    if (mockResult !== null) {
      // 模拟成功响应，返回给拦截器
      return Promise.resolve({
        data: mockResult,
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      })
    }
    return originalAdapter(config)
  }
}
