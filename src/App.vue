<script setup>
import { ref } from 'vue'
import HelloWorld from './components/HelloWorld.vue'

const navigation = [
  { name: 'Dashboard', href: '#', current: true },
  { name: 'MC1', href: '/mc1', current: false },
  { name: 'MC2', href: '/mc2', current: false },
  { name: 'MC3', href: '/mc3', current: false },
]

const mobileMenuOpen = ref(false)
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <nav class="bg-gray-800">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between">
          <div class="flex items-center">
            <div class="shrink-0">
              <div class="grid h-9 w-9 place-items-center rounded-lg bg-indigo-500 text-sm font-semibold text-white">VC</div>
            </div>
            <div class="hidden md:block">
              <div class="ml-10 flex items-baseline space-x-4">
                <a
                  v-for="item in navigation"
                  :key="item.name"
                  :href="item.href"
                  :aria-current="item.current ? 'page' : undefined"
                  :class="[
                    item.current
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                    'rounded-md px-3 py-2 text-sm font-medium',
                  ]"
                >
                  {{ item.name }}
                </a>
              </div>
            </div>
          </div>

          <div class="-mr-2 flex md:hidden">
            <button
              type="button"
              class="relative inline-flex items-center justify-center rounded-md bg-gray-800 p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800"
              :aria-expanded="mobileMenuOpen"
              @click="mobileMenuOpen = !mobileMenuOpen"
            >
              <span class="absolute -inset-0.5" />
              <span class="sr-only">Open main menu</span>
              <svg v-if="!mobileMenuOpen" class="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5m-16.5 5.25h16.5m-16.5 5.25h16.5" />
              </svg>
              <svg v-else class="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div v-if="mobileMenuOpen" class="border-t border-gray-700 md:hidden">
        <div class="space-y-1 px-2 pb-3 pt-2 sm:px-3">
          <a
            v-for="item in navigation"
            :key="`mobile-${item.name}`"
            :href="item.href"
            :aria-current="item.current ? 'page' : undefined"
            :class="[
              item.current
                ? 'bg-gray-900 text-white'
                : 'text-gray-300 hover:bg-gray-700 hover:text-white',
              'block rounded-md px-3 py-2 text-base font-medium',
            ]"
            @click="mobileMenuOpen = false"
          >
            {{ item.name }}
          </a>
        </div>
      </div>
    </nav>

    <main class="mx-auto w-full max-w-7xl p-4 md:p-6">
      <HelloWorld />
    </main>
  </div>
</template>
