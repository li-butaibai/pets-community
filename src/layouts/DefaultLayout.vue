<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useTabsViewStore } from '@/stores/tabsView'
import { useAuthStore } from '@/stores/auth'
import { useUserStore } from '@/stores/user'
import { useTheme } from '@/composables/useTheme'
import AppIcon from '@/components/common/AppIcon.vue'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const tabsViewStore = useTabsViewStore()
const authStore = useAuthStore()
const userStore = useUserStore()
const { isDark, toggle: toggleTheme } = useTheme()

const displayName = computed(
  () => userStore.profile?.nickname ?? userStore.profile?.username ?? '用户',
)

const menuItems = computed(() => {
  const layout = route.matched[0]
  const children = layout?.children ?? []
  return children.filter((child) => !child.meta?.hidden)
})

async function handleLogout(): Promise<void> {
  authStore.logout()
  tabsViewStore.reset()
  await router.push('/login')
}
</script>

<template>
  <div class="layout">
    <aside class="layout-aside" :class="{ 'layout-aside-collapsed': appStore.sidebarCollapsed }">
      <div class="layout-brand">
        <AppIcon name="mdi:paw" :size="24" />
        <span v-show="!appStore.sidebarCollapsed">Pets Community</span>
      </div>
      <el-menu :default-active="route.path" router>
        <el-menu-item v-for="item in menuItems" :key="item.path" :index="`/${item.path}`">
          <AppIcon :name="item.meta?.icon ?? 'mdi:circle-outline'" :size="18" />
          <span>{{ item.meta?.title }}</span>
        </el-menu-item>
      </el-menu>
    </aside>

    <div class="layout-main">
      <header class="layout-header">
        <el-button text @click="appStore.toggleSidebar">
          <AppIcon name="mdi:menu" :size="20" />
        </el-button>
        <div class="layout-header-title">{{ route.meta.title }}</div>
        <div class="layout-header-actions">
          <el-button text @click="toggleTheme">
            <AppIcon :name="isDark ? 'mdi:white-balance-sunny' : 'mdi:weather-night'" :size="20" />
          </el-button>
          <el-dropdown>
            <span class="layout-user">{{ displayName }}</span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="handleLogout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>

      <main class="layout-content">
        <router-view v-slot="{ Component }">
          <keep-alive :include="tabsViewStore.cachedViews">
            <component :is="Component" :key="route.fullPath" />
          </keep-alive>
        </router-view>
      </main>
    </div>
  </div>
</template>

<style scoped lang="scss">
.layout {
  display: flex;
  min-height: 100vh;
  background: var(--app-bg);
}

.layout-aside {
  width: 220px;
  flex-shrink: 0;
  background: var(--app-sidebar-bg);
  border-right: 1px solid var(--app-border);
  transition: width 0.2s ease;
}

.layout-aside-collapsed {
  width: 64px;
}

.layout-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 56px;
  padding: 0 16px;
  font-weight: 600;
  color: var(--app-text);
}

.layout-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.layout-header {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 56px;
  padding: 0 16px;
  background: var(--app-panel-bg);
  border-bottom: 1px solid var(--app-border);
}

.layout-header-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--app-text);
}

.layout-header-actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 8px;
}

.layout-user {
  cursor: pointer;
  color: var(--app-text);
}

.layout-content {
  flex: 1;
  padding: 16px;
  overflow: auto;
}
</style>
