# BaseTable

通用表格 / 分页封装。

## Props

| 属性     | 说明       | 类型                          | 默认值 |
| -------- | ---------- | ----------------------------- | ------ |
| columns  | 列配置     | `{ prop, label, width? }[]`   | `[]`   |
| data     | 表格数据   | `unknown[]`                   | `[]`   |
| loading  | 加载状态   | `boolean`                     | `false` |
| total    | 总条数     | `number`                      | `0`    |
| page     | 当前页码   | `number`                      | `1`    |
| pageSize | 每页条数   | `number`                      | `10`   |

## Events

- `update:page` — 页码变化
- `update:pageSize` — 每页条数变化

## Slots

- `default` — 插入额外列（例如操作列）
