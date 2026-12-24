# Pets Community

基于 **Vue 3 + TypeScript + Vite** 的前端工程模板，内置路由权限、Pinia、Axios 封装、MSW Mock、质量门禁、测试与容器化部署。

## 技术栈

| 分类   | 选型                                                        |
| ------ | ----------------------------------------------------------- |
| 框架   | Vue 3 (`<script setup lang="ts">`) + TypeScript (strict)    |
| 构建   | Vite                                                        |
| 状态   | Pinia                                                       |
| 路由   | Vue Router（前端静态权限 + keep-alive）                     |
| UI     | Element Plus（按需组件 + 全量样式）                         |
| CSS    | Tailwind CSS + SCSS                                         |
| HTTP   | Axios（重试 / 取消 / 401 刷新）                             |
| Mock   | MSW                                                         |
| 校验   | Zod + VeeValidate                                           |
| 测试   | Vitest + @vue/test-utils + Playwright                       |
| 文档   | VitePress                                                   |

## 环境要求

- Node.js >= 20.19（推荐 22 LTS）
- npm >= 10

## 快速开始

```bash
npm install
npx msw init public/ --save   # 首次需要：生成 MSW Service Worker
npm run dev
```

默认启动地址 http://localhost:5173 ，演示账号 `admin / 123456`。

## 脚本

| 命令                     | 说明                        |
| ------------------------ | --------------------------- |
| `npm run dev`            | 启动开发服务器              |
| `npm run build`          | 类型检查 + 生产构建         |
| `npm run build:test`     | 按 test 环境构建            |
| `npm run build:staging`  | 按 staging 环境构建         |
| `npm run build:analyze`  | 生成构建分析报告 stats.html |
| `npm run preview`        | 预览构建产物                |
| `npm run typecheck`      | TypeScript 类型检查         |
| `npm run lint`           | ESLint 检查                 |
| `npm run lint:style`     | Stylelint 检查              |
| `npm run format`         | Prettier 格式化             |
| `npm run test:unit`      | 单元测试                    |
| `npm run test:coverage`  | 单元测试 + 覆盖率           |
| `npm run test:e2e`       | Playwright E2E              |
| `npm run docs:dev`       | 本地文档                    |

## 环境变量

详见 `.env.example`。核心变量：

| 变量                | 说明                    |
| ------------------- | ----------------------- |
| `VITE_APP_TITLE`    | 应用标题                |
| `VITE_API_BASE_URL` | 接口基础地址            |
| `VITE_USE_MOCK`     | 是否启用 MSW            |
| `VITE_SOURCEMAP`    | sourcemap 策略          |
| `VITE_DROP_CONSOLE` | 生产是否剔除 console    |

## 目录结构

```
src/
├── api/          # 接口模块与类型
├── components/   # 通用 / 业务组件
├── composables/  # 组合式函数
├── constants/    # 常量
├── directives/   # 指令（v-permission）
├── layouts/      # 布局
├── mocks/        # MSW Mock
├── plugins/      # 插件（监控）
├── router/       # 路由与守卫
├── stores/       # Pinia
├── utils/        # 工具（http / storage / feedback ...）
└── views/        # 页面
```

## 提交规范

使用 Conventional Commits：`feat:` / `fix:` / `refactor:` / `docs:` 等。提交前自动执行 lint-staged 与 commitlint。

## Docker 部署

```bash
docker build -t pets-community .
docker run -p 80:80 pets-community
```

更多约定见 [CONTRIBUTING.md](./CONTRIBUTING.md)。
