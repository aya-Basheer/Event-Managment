<template>
  <header />

  <div class="min-h-screen  bg-stone-100   flex items-center justify-center p-6">
    <div class="w-[1500px] max-w-5xl bg-teal-200/20 rounded-2xl shadow-2xl p-12">
      <!-- Title -->
      <h2 class="text-4xl font-bold text-teal-900 mb-12 text-center">
        Event Details
      </h2>

      <!-- Event Info -->
      <div class="flex flex-col gap-8 text-gray-800 text-lg leading-relaxed">

        <!-- Name -->
        <div class="flex items-center gap-3">
          <span class="text-green-700 text-[30px]">📛</span>
          <span class="font-semibold">Event Name:</span> {{ event.name }}
        </div>

        <!-- Type badge -->
        <div class="flex items-center gap-3">
          <i class="fas fa-tag text-blue-600 text-[30px]"></i>
          <span class="font-semibold">Type:</span>
          <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
            {{ event.type }}
          </span>
        </div>

        <!-- Date -->
        <div class="flex items-center gap-4">
          <div class="bg-yellow-100 text-yellow-600 rounded-full w-10 h-10 flex items-center justify-center text-[30px]">
            <i class="fas fa-calendar-alt text-yellow-600"></i>
          </div>
          <div>
            <span class="font-semibold">Date:</span> {{ event.date }}
          </div>
        </div>

        <!-- Location -->
        <div class="flex items-center gap-4">
          <div class="bg-red-100 text-red-500 rounded-full w-10 h-10 flex items-center justify-center text-[30px]">
            <i class="fas fa-map-marker-alt text-red-600"></i>
          </div>
          <div>
            <span class="font-semibold">Location:</span> {{ event.location }}
          </div>
        </div>

        <!-- Audience -->
        <div class="flex items-center gap-3">
          <i class="fas fa-users text-purple-600 text-xl"></i>
          <span class="font-semibold">Audience:</span> {{ event.audience || 'Not specified' }}
        </div>

        <!-- Speakers -->
        <div class="flex items-start gap-3">
          <i class="fas fa-microphone text-pink-600 text-[30px] mt-1"></i>
          <div>
            <span class="font-semibold">Speakers:</span>
            <ul class="list-disc list-inside mt-1">
              <li v-for="(speaker, index) in event.speakers" :key="index">
                {{ speaker }}
              </li>
            </ul>
          </div>
        </div>

      </div>

      <!-- Back button -->
      <div class="text-center mt-12">
        <router-link
          to="/"
          class="inline-block bg-teal-800 text-white px-6 py-2 rounded-full hover:bg-teal-600 transition"
        >
          ⬅ Back to Events List
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const event = ref({})

onMounted(() => {
  const allEvents = JSON.parse(localStorage.getItem('events') || '[]')
  const eventId = Number(route.params.id)
  event.value = allEvents.find(e => e.id === eventId) || {}
})
</script>
