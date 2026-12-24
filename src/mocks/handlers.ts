import { delay, http, HttpResponse } from 'msw'

interface ItemRecord {
  id: number
  name: string
  description: string
  createdAt: string
}

interface LoginBody {
  username: string
  password: string
}

const demoItems: ItemRecord[] = [
  { id: 1, name: '宠物粮食', description: '优质猫粮 5kg 装', createdAt: '2026-12-01 10:00:00' },
  { id: 2, name: '宠物玩具', description: '逗猫棒 / 磨牙球', createdAt: '2026-12-02 11:30:00' },
  { id: 3, name: '宠物洗护', description: '宠物香波与护毛素', createdAt: '2026-12-03 09:15:00' },
]

const mockProfile = {
  id: '1',
  username: 'admin',
  nickname: '管理员',
  avatar: '',
  roles: ['admin'],
  permissions: ['item:read', 'item:create', 'item:update', 'item:delete'],
}

export const handlers = [
  http.post('/api/auth/login', async ({ request }) => {
    await delay(300)
    const body = (await request.json()) as LoginBody
    if (body.username === 'admin' && body.password === '123456') {
      return HttpResponse.json({
        code: 0,
        message: 'ok',
        data: { accessToken: 'mock-access-token', refreshToken: 'mock-refresh-token' },
      })
    }
    return HttpResponse.json(
      { code: 1001, message: '用户名或密码错误', data: null },
      { status: 401 },
    )
  }),

  http.post('/api/auth/refresh', async () => {
    await delay(200)
    return HttpResponse.json({
      code: 0,
      message: 'ok',
      data: { accessToken: 'mock-access-token', refreshToken: 'mock-refresh-token' },
    })
  }),

  http.get('/api/auth/profile', () => {
    return HttpResponse.json({ code: 0, message: 'ok', data: mockProfile })
  }),

  http.get('/api/items', () => {
    return HttpResponse.json({
      code: 0,
      message: 'ok',
      data: { list: demoItems, total: demoItems.length, page: 1, pageSize: 10 },
    })
  }),

  http.post('/api/items', async ({ request }) => {
    const body = (await request.json()) as { name: string; description?: string }
    const newItem: ItemRecord = {
      id: Date.now(),
      name: body.name,
      description: body.description ?? '',
      createdAt: new Date().toLocaleString('zh-CN'),
    }
    demoItems.unshift(newItem)
    return HttpResponse.json({ code: 0, message: 'ok', data: newItem })
  }),

  http.put('/api/items/:id', async ({ params, request }) => {
    const body = (await request.json()) as { name: string; description?: string }
    const id = Number(params.id)
    const item = demoItems.find((it) => it.id === id)
    if (item) {
      item.name = body.name
      item.description = body.description ?? ''
    }
    return HttpResponse.json({ code: 0, message: 'ok', data: item ?? null })
  }),

  http.delete('/api/items/:id', ({ params }) => {
    const id = Number(params.id)
    const index = demoItems.findIndex((it) => it.id === id)
    if (index !== -1) demoItems.splice(index, 1)
    return HttpResponse.json({ code: 0, message: 'ok', data: null })
  }),
]
