import type { Directive } from 'vue'
import { usePermissionStore } from '@/stores/permission'

export const permission: Directive<HTMLElement, string> = {
  mounted(el, binding) {
    const store = usePermissionStore()
    const codes = binding.value ? binding.value.split(',') : []
    if (!store.hasPermission(codes)) {
      el.parentNode?.removeChild(el)
    }
  },
}
