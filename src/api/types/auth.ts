export interface LoginPayload {
  username: string
  password: string
}

export interface LoginResult {
  accessToken: string
  refreshToken: string
}

export interface UserProfile {
  id: string
  username: string
  nickname: string
  avatar: string
  roles: string[]
  permissions: string[]
}
