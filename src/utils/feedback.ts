import { ElLoading, ElMessage, ElMessageBox } from 'element-plus'

export interface FeedbackService {
  success(message: string): void
  warning(message: string): void
  error(message: string): void
  info(message: string): void
  confirm(message: string, title?: string): Promise<boolean>
  showLoading(text?: string): () => void
}

const feedback: FeedbackService = {
  success(message) {
    ElMessage.success(message)
  },
  warning(message) {
    ElMessage.warning(message)
  },
  error(message) {
    ElMessage.error(message)
  },
  info(message) {
    ElMessage.info(message)
  },
  async confirm(message, title = '提示') {
    try {
      await ElMessageBox.confirm(message, title, {
        type: 'warning',
        confirmButtonText: '确定',
        cancelButtonText: '取消',
      })
      return true
    } catch {
      return false
    }
  },
  showLoading(text = '加载中...') {
    const instance = ElLoading.service({ lock: true, text })
    return () => instance.close()
  },
}

export default feedback
