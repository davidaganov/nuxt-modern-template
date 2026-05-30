import type { MountingOptions } from "@vue/test-utils"
import { mount } from "@vue/test-utils"
import type { Component } from "vue"
// @webstack:utils-imports

export function mountWithPlugins(
  component: Component,
  options: Omit<MountingOptions, "global"> & {
    global?: MountingOptions["global"]
  } = {}
) {
  // @webstack:utils-init

  return mount(component, {
    global: {
      stubs: {
        NuxtLink: {
          template: "<a><slot /></a>"
        }
      },
      ...options.global
    },
    attachTo: document.body,
    ...options
  })
}
