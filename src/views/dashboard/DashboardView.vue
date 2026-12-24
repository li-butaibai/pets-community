<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
import { usePermission } from '@/composables/usePermission'
import feedback from '@/utils/feedback'
import AppIcon from '@/components/common/AppIcon.vue'

const { isDark, toggle } = useTheme()
const { hasPermission } = usePermission()

const stats = [
  { label: '宠物总数', value: 128, icon: 'mdi:paw' },
  { label: '社区成员', value: 56, icon: 'mdi:account-group' },
  { label: '本周新增', value: 12, icon: 'mdi:plus-circle' },
  { label: '待处理', value: 3, icon: 'mdi:bell' },
]

function showSuccess(): void {
  feedback.success('这是一条成功提示')
}

function showConfirm(): void {
  void feedback.confirm('确认执行该操作吗？', '提示').then((ok) => {
    if (ok) feedback.success('已确认')
  })
}
</script>

<template>
  <div class="dashboard">
    <div class="dashboard-stats">
      <el-card v-for="card in stats" :key="card.label" class="dashboard-stat">
        <AppIcon :name="card.icon" :size="28" />
        <div class="dashboard-stat-value">{{ card.value }}</div>
        <div class="dashboard-stat-label">{{ card.label }}</div>
      </el-card>
    </div>

    <el-card class="dashboard-panel">
      <template #header>交互演示</template>
      <el-space wrap>
        <el-button @click="toggle">{{ isDark ? '切换浅色' : '切换深色' }}</el-button>
        <el-button type="success" @click="showSuccess">成功提示</el-button>
        <el-button type="warning" @click="showConfirm">确认框</el-button>
        <el-button v-if="hasPermission('item:create')" type="primary">
          你有 item:create 权限
        </el-button>
        <el-button v-permission="'item:delete'" type="danger">仅 item:delete 权限可见</el-button>
      </el-space>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.dashboard-stats {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
}

.dashboard-stat {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dashboard-stat-value {
  font-size: 24px;
  font-weight: 600;
  color: var(--app-text);
}

.dashboard-stat-label {
  font-size: 13px;
  color: var(--app-text-secondary);
}
</style>
