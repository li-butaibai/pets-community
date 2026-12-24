# 贡献指南

## 分支命名

- `feat/*` 新功能
- `fix/*` 缺陷修复
- `refactor/*` 重构
- `docs/*` 文档

## 提交规范

遵循 Conventional Commits：

```
feat(scope): 描述
fix(scope): 描述
refactor(scope): 描述
docs(scope): 描述
```

## 编码约定

- 使用 `<script setup lang="ts">`，开启严格类型，禁止 `any`
- API 请求 / 响应类型定义在 `src/api/types/` 下
- 页面组件放在 `src/views/`，通用组件放在 `src/components/common/`

## 新增页面清单

1. 在 `src/views/` 下创建页面组件
2. 在 `src/router/routes.ts` 注册路由并设置 `meta`
3. 如需接口，在 `src/api/` 添加模块与类型
4. 如需状态，在 `src/stores/` 添加 store

## 提交前自检

```bash
npm run typecheck
npm run lint
npm run lint:style
npm run test:unit
npm run build
```
