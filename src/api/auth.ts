import { request } from '@/utils/http'
import type { LoginPayload, LoginResult, UserProfile } from './types/auth'

export function login(payload: LoginPayload): Promise<LoginResult> {
  return request<LoginResult>({ url: '/auth/login', method: 'post', data: payload })
}

export function fetchProfile(): Promise<UserProfile> {
  return request<UserProfile>({ url: '/auth/profile', method: 'get' })
}
