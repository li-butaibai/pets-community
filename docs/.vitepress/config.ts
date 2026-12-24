import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Pets Community',
  description: 'Vue 3 前端项目文档',
  themeConfig: {
    nav: [{ text: '首页', link: '/' }],
    sidebar: [
      {
        text: '组件',
        items: [{ text: 'BaseTable', link: '/components/base-table' }],
      },
    ],
  },
})
