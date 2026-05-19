<script setup>
import { ref } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'

const navigation = [
  { name: 'MC1', to: '/mc1' },
  { name: 'MC2', to: '/mc2' },
  { name: 'MC4', to: '/mc4' },
]

const route = useRoute()
const mobileMenuOpen = ref(false)

const linkClasses = (target) => [
  route.path === target
    ? 'bg-gray-900 text-white'
    : 'text-gray-300 hover:bg-gray-700 hover:text-white',
  'rounded-md px-3 py-2 text-sm font-medium',
]

const mobileLinkClasses = (target) => [
  route.path === target
    ? 'bg-gray-900 text-white'
    : 'text-gray-300 hover:bg-gray-700 hover:text-white',
  'block rounded-md px-3 py-2 text-base font-medium',
]
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <nav class="bg-gray-800">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between">
          <div class="flex items-center">
            <div class="shrink-0">
              <div class="inline-flex h-9 items-center rounded-lg bg-indigo-500 px-3 text-xs font-semibold leading-none text-white whitespace-nowrap">Vast Challenge 2008</div>
            </div>
            <div class="hidden md:block">
              <div class="ml-10 flex items-baseline space-x-4">
                <RouterLink
                  v-for="item in navigation"
                  :key="item.name"
                  :to="item.to"
                  :class="linkClasses(item.to)"
                >
                  {{ item.name }}
                </RouterLink>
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
          <RouterLink
            v-for="item in navigation"
            :key="`mobile-${item.name}`"
            :to="item.to"
            :class="mobileLinkClasses(item.to)"
            @click="mobileMenuOpen = false"
          >
            {{ item.name }}
          </RouterLink>
        </div>
      </div>
    </nav>

    <main class="mx-auto w-full max-w-7xl p-4 md:p-6">
      <RouterView />
    </main>
  </div>
</template>
