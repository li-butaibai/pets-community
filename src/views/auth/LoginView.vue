<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { loginSchema } from '@/utils/validate'
import type { LoginForm } from '@/utils/validate'
import { useAuthStore } from '@/stores/auth'
import feedback from '@/utils/feedback'
import AppIcon from '@/components/common/AppIcon.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)

const { handleSubmit, errors, values } = useForm<LoginForm>({
  validationSchema: toTypedSchema(loginSchema),
  initialValues: { username: 'admin', password: '123456' },
})

const onSubmit = handleSubmit(async (form) => {
  loading.value = true
  try {
    await authStore.login(form)
    feedback.success('登录成功')
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    await router.replace(redirect)
  } catch {
    // 错误已由 HTTP 层统一提示
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="login">
    <el-card class="login-card">
      <template #header>
        <div class="login-title">
          <AppIcon name="mdi:paw" :size="22" />
          <span>Pets Community</span>
        </div>
      </template>

      <el-form label-position="top" @submit.prevent="onSubmit">
        <el-form-item label="用户名" :error="errors.username">
          <el-input v-model="values.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码" :error="errors.password">
          <el-input
            v-model="values.password"
            type="password"
            show-password
            placeholder="请输入密码"
          />
        </el-form-item>
        <el-button type="primary" class="login-submit" native-type="submit" :loading="loading">
          登录
        </el-button>
      </el-form>

      <div class="login-hint">演示账号：admin / 123456</div>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.login {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--app-bg);
}

.login-card {
  width: 380px;
}

.login-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 600;
  color: var(--app-text);
}

.login-submit {
  width: 100%;
}

.login-hint {
  margin-top: 12px;
  font-size: 12px;
  color: var(--app-text-secondary);
  text-align: center;
}
</style>
