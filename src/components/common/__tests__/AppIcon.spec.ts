import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import AppIcon from '@/components/common/AppIcon.vue'

describe('AppIcon', () => {
  it('渲染指定图标', () => {
    const wrapper = mount(AppIcon, {
      props: { name: 'mdi:home', size: 24 },
    })

    expect(wrapper.find('svg').exists()).toBe(true)
  })
})
