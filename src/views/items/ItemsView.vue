<script setup lang="ts">
import { computed, ref } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { getItems, createItem, updateItem, deleteItem } from '@/api/item'
import type { Item, ItemPayload } from '@/api/types/item'
import { itemSchema } from '@/utils/validate'
import type { ItemForm } from '@/utils/validate'
import { useTable } from '@/composables/useTable'
import BaseTable from '@/components/common/BaseTable.vue'
import feedback from '@/utils/feedback'

defineOptions({ name: 'ItemsView' })

const columns = [
  { prop: 'name', label: '名称', width: 160 },
  { prop: 'description', label: '描述' },
  { prop: 'createdAt', label: '创建时间', width: 200 },
]

const { query, list, total, loading, search, reset } = useTable<Item, { keyword: string }>({
  fetchApi: (q) => getItems(q),
  defaultQuery: { keyword: '' },
})

const dialogVisible = ref(false)
const editingId = ref<number | null>(null)

const { handleSubmit, errors, values, resetForm } = useForm<ItemForm>({
  validationSchema: toTypedSchema(itemSchema),
})

function openCreate(): void {
  editingId.value = null
  resetForm({ values: { name: '', description: '' } })
  dialogVisible.value = true
}

function openEdit(row: Item): void {
  editingId.value = row.id
  resetForm({ values: { name: row.name, description: row.description } })
  dialogVisible.value = true
}

const onSubmit = handleSubmit(async (form) => {
  const payload: ItemPayload = { name: form.name, description: form.description }
  if (editingId.value !== null) {
    await updateItem(editingId.value, payload)
    feedback.success('更新成功')
  } else {
    await createItem(payload)
    feedback.success('创建成功')
  }
  dialogVisible.value = false
  void search()
})

async function handleDelete(row: Item): Promise<void> {
  const ok = await feedback.confirm(`确认删除「${row.name}」吗？`, '提示')
  if (!ok) return
  await deleteItem(row.id)
  feedback.success('删除成功')
  void search()
}

const dialogTitle = computed(() => (editingId.value === null ? '新增' : '编辑'))

void search()
</script>

<template>
  <div class="items">
    <el-card>
      <template #header>
        <div class="items-toolbar">
          <el-input
            v-model="query.keyword"
            placeholder="搜索名称"
            clearable
            class="items-search"
            @keyup.enter="search"
          />
          <el-button type="primary" @click="search">搜索</el-button>
          <el-button @click="reset">重置</el-button>
          <el-button v-permission="'item:create'" type="success" @click="openCreate">新增</el-button>
        </div>
      </template>

      <BaseTable
        v-model:page="query.page"
        v-model:page-size="query.pageSize"
        :columns="columns"
        :data="list"
        :loading="loading"
        :total="total"
      >
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="openEdit(row as Item)">编辑</el-button>
            <el-button link type="danger" @click="handleDelete(row as Item)">删除</el-button>
          </template>
        </el-table-column>
      </BaseTable>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="480px">
      <el-form label-position="top" @submit.prevent="onSubmit">
        <el-form-item label="名称" :error="errors.name">
          <el-input v-model="values.name" placeholder="请输入名称" />
        </el-form-item>
        <el-form-item label="描述" :error="errors.description">
          <el-input
            v-model="values.description"
            type="textarea"
            placeholder="请输入描述（可选）"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="onSubmit">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.items-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
}

.items-search {
  width: 240px;
}
</style>
