import { z } from 'zod'

export const loginSchema = z.object({
  username: z.string().min(1, '请输入用户名'),
  password: z.string().min(6, '密码至少 6 位'),
})

export type LoginForm = z.infer<typeof loginSchema>

export const itemSchema = z.object({
  name: z.string().min(1, '请输入名称').max(50, '名称不超过 50 字'),
  description: z.string().max(200, '描述不超过 200 字'),
})

export type ItemForm = z.infer<typeof itemSchema>
