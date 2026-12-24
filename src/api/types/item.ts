export interface Item {
  id: number
  name: string
  description: string
  createdAt: string
}

export interface ItemPayload {
  name: string
  description?: string
}
