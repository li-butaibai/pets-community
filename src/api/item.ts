import { request } from '@/utils/http'
import type { Item, ItemPayload } from './types/item'

export function getItems(params: PageParams): Promise<PageResult<Item>> {
  return request<PageResult<Item>>({ url: '/items', method: 'get', params })
}

export function createItem(payload: ItemPayload): Promise<Item> {
  return request<Item>({ url: '/items', method: 'post', data: payload })
}

export function updateItem(id: number, payload: ItemPayload): Promise<Item> {
  return request<Item>({ url: `/items/${id}`, method: 'put', data: payload })
}

export function deleteItem(id: number): Promise<null> {
  return request<null>({ url: `/items/${id}`, method: 'delete' })
}
