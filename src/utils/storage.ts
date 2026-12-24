interface StorageEnvelope<T> {
  value: T
  expiresAt: number | null
}

const PREFIX = 'pets-community:'

class TtlStorage {
  constructor(
    private readonly storage: Storage,
    private readonly namespace: string,
  ) {}

  private buildKey(key: string): string {
    return `${PREFIX}${this.namespace}:${key}`
  }

  set<T>(key: string, value: T, ttlMs?: number): void {
    const envelope: StorageEnvelope<T> = {
      value,
      expiresAt: ttlMs ? Date.now() + ttlMs : null,
    }
    try {
      this.storage.setItem(this.buildKey(key), JSON.stringify(envelope))
    } catch {
      // 忽略配额 / 序列化异常，避免因存储失败导致应用崩溃
    }
  }

  get<T>(key: string): T | null {
    const raw = this.storage.getItem(this.buildKey(key))
    if (raw === null) return null
    try {
      const envelope = JSON.parse(raw) as StorageEnvelope<T>
      if (envelope.expiresAt !== null && envelope.expiresAt < Date.now()) {
        this.storage.removeItem(this.buildKey(key))
        return null
      }
      return envelope.value
    } catch {
      this.storage.removeItem(this.buildKey(key))
      return null
    }
  }

  remove(key: string): void {
    this.storage.removeItem(this.buildKey(key))
  }

  clear(): void {
    const prefix = this.buildKey('')
    const keys: string[] = []
    for (let i = 0; i < this.storage.length; i++) {
      const rawKey = this.storage.key(i)
      if (rawKey && rawKey.startsWith(prefix)) keys.push(rawKey)
    }
    keys.forEach((rawKey) => this.storage.removeItem(rawKey))
  }
}

export const localCache = new TtlStorage(window.localStorage, 'local')
export const sessionCache = new TtlStorage(window.sessionStorage, 'session')
