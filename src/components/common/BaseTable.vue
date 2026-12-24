<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    columns: Array<{ prop: string; label: string; width?: number }>
    data: unknown[]
    loading?: boolean
    total?: number
    page?: number
    pageSize?: number
  }>(),
  {
    loading: false,
    total: 0,
    page: 1,
    pageSize: 10,
  },
)

const emit = defineEmits<{
  (e: 'update:page', value: number): void
  (e: 'update:pageSize', value: number): void
}>()

const currentPage = computed({
  get: () => props.page,
  set: (value: number) => emit('update:page', value),
})

const currentPageSize = computed({
  get: () => props.pageSize,
  set: (value: number) => emit('update:pageSize', value),
})
</script>

<template>
  <div class="base-table">
    <el-table v-loading="loading" :data="data" stripe>
      <el-table-column
        v-for="col in columns"
        :key="col.prop"
        :prop="col.prop"
        :label="col.label"
        :width="col.width"
      />
      <slot />
    </el-table>

    <div v-if="total > 0" class="base-table-pagination">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="currentPageSize"
        :total="total"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next"
        background
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
.base-table-pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
