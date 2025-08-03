<template>
  <header />

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h2 class="text-3xl sm:text-4xl font-bold text-center text-teal-900 mb-12">
      Special Speakers 🎤
    </h2>

    <div v-if="speakers.length" class="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="(speaker, index) in speakers"
        :key="index"
        class="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col sm:flex-row"
      >
        <!-- صورة رمزية -->
        <div class="w-full sm:w-1/3 h-64 sm:h-auto bg-gray-100 flex items-center justify-center">
          <div class="w-24 h-24 rounded-full bg-teal-700 text-white text-3xl flex items-center justify-center">
            {{ speaker.name.charAt(0) }}
          </div>
        </div>

        <!-- التفاصيل -->
        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="text-xl font-bold text-green-700 mb-1">
              {{ speaker.name }}
            </h3>

            <p class="text-sm text-gray-500 mb-2">
              participate in
              <span class="font-medium text-green-700">{{ speaker.count }}</span>
              {{ speaker.count === 1 ? 'event' : 'events' }}
            </p>

            <p class="text-gray-700 text-sm mb-2">
              {{ speaker.events[0] }}
            </p>

            <p class="text-gray-600 text-sm">
              {{ speaker.bio || 'He works in a company and has done a lot of seminars.' }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center text-gray-500 mt-16 text-lg">
      No speakers currently.
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const speakers = ref([])

onMounted(() => {
  const events = JSON.parse(localStorage.getItem('events') || '[]')
  const speakerMap = {}

  events.forEach(event => {
    if (Array.isArray(event.speakers)) {
      event.speakers.forEach(name => {
        const trimmed = name.trim()
        if (!speakerMap[trimmed]) {
          speakerMap[trimmed] = {
            name: trimmed,
            count: 1,
            events: [event.name || event.title],
            bio: event.speakerBios?.[trimmed] || ''
          }
        } else {
          speakerMap[trimmed].count++
          speakerMap[trimmed].events.push(event.name || event.title)
        }
      })
    }
  })

  speakers.value = Object.values(speakerMap)
})
</script>
