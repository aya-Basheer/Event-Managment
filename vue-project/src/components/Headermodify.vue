<template>
  <header class="bg-teal-700 h-[90px] shadow-md sticky top-0 z-50">
    <div class="container mx-auto flex items-center justify-between px-4 py-4">
      <!-- Logo / Title -->
      <div class="flex items-center gap-4">
        <router-link to="/" class="block w-10 md:w-14">
          <!-- يمكنك وضع لوجو هنا -->
        </router-link>
        <h1 class="text-gray-200 font-bold text-xl md:text-[30px]">Event Management</h1>
      </div>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-6">
        <ul class="flex gap-6 text-[18px] font-semibold text-gray-100">
          <li>
            <router-link class="py-2 px-2 hover:text-gray-300" to="/">Events</router-link>
          </li>
          <li>
            <router-link class="py-2 px-2 hover:text-gray-300" to="/add-event">Add Event</router-link>
          </li>
          <li>
            <router-link class="py-2 px-2 hover:text-gray-300" to="/speakers">Speakers</router-link>
          </li>
          <li>
            <router-link class="py-2 px-2 hover:text-gray-300" to="/schedule">Schedule</router-link>
          </li>
        </ul>

        <!-- Icons -->
        <div class="flex items-center gap-3">
          <button @click="toggleLang" class="text-gray-200 hover:text-gray-300">
            <i class="fas fa-globe"></i>
          </button>
          <button @click="toggleTheme" class="text-gray-200 hover:text-green-300">
            <i class="fas fa-moon"></i>
          </button>
          <button @click="toggleSearch" class="text-gray-200 hover:text-green-300">
            <i class="fas fa-search"></i>
          </button>
        </div>
      </nav>

      <!-- Hamburger Icon (Mobile Only) -->
      <button @click="toggleMobileMenu" class="md:hidden text-white text-2xl">
        <i class="fas fa-bars"></i>
      </button>
    </div>

    <!-- Mobile Menu -->
    <div v-show="isMobileMenuOpen" class="md:hidden bg-teal-600 px-6 py-4 space-y-4 text-white text-lg">
      <ul class="space-y-2">
        <li><router-link @click="closeMobileMenu" to="/">Events</router-link></li>
        <li><router-link @click="closeMobileMenu" to="/add-event">Add Event</router-link></li>
        <li><router-link @click="closeMobileMenu" to="/speakers">Speakers</router-link></li>
        <li><router-link @click="closeMobileMenu" to="/schedule">Schedule</router-link></li>
      </ul>
      <div class="flex gap-4 pt-4 border-t border-white/20">
        <button @click="toggleLang"><i class="fas fa-globe"></i></button>
        <button @click="toggleTheme"><i class="fas fa-moon"></i></button>
        <button @click="toggleSearch"><i class="fas fa-search"></i></button>
      </div>
    </div>

    <!-- Search Overlay -->
    <div
      v-show="isSearchOpen"
      class="fixed inset-0 text-gray-900 bg-black/80 flex items-center justify-center z-50 flex-col"
    >
      <input
        type="text"
        placeholder="Search..."
        class="px-6 py-3 w-[90%] max-w-xl bg-teal-100 text-lg rounded shadow-md"
      />
      <button @click="toggleSearch" class="mt-6 text-white underline hover:text-green-300">
        Close
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const isSearchOpen = ref(false)
const isMobileMenuOpen = ref(false)

const toggleSearch = () => {
  isSearchOpen.value = !isSearchOpen.value
}

const toggleLang = () => {
  alert('Arabic language support will be added later.')
}

const toggleTheme = () => {
  const html = document.documentElement
  const currentTheme = html.getAttribute('data-theme')
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark'
  html.setAttribute('data-theme', newTheme)
  localStorage.setItem('theme', newTheme)

  if (newTheme === 'dark') {
    document.body.style.backgroundColor = '#121212'
    document.body.style.color = '#f1f1f1'
  } else {
    document.body.style.backgroundColor = '#ffffff'
    document.body.style.color = '#000000'
  }
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme)
})
</script>
