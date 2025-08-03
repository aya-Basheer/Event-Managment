<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="w-full max-w-4xl px-6 py-16">
      <!-- Page Title -->
      <h2 class="text-4xl pt-15 pb-15 font-bold text-center text-teal-800 mb-20 mt-10">
        🔍 Schedule Conflict Check
      </h2>

      <!-- Conflict Check Form -->
      <form @submit.prevent="checkConflict" class="bg-teal-100/15 shadow-lg rounded-lg p-10 h-[500px] space-y-8 mx-auto">
        <div>
          <label class="block text-gray-700 mb-1 font-medium text-lg">📅 Event Date</label>
          <input
            type="date"
            v-model="date"
            class="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring focus:ring-teal-700 text-base"
            required
          />
        </div>
        <div>
          <label class="block text-gray-700 mb-1 font-medium text-lg">📍 Event Location</label>
          <input
            type="text"
            v-model="location"
            placeholder="e.g. Hall A"
            class="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring focus:ring-teal-700 text-base"
            required
          />
        </div>
        <div class="text-center pt-15">
          <button
            type="submit"
            class="bg-teal-900 hover:bg-teal-700 text-white font-semibold px-8 py-3 rounded-lg transition text-lg"
          >
            Check Conflict
          </button>
        </div>
      </form>

      <!-- Result Message -->
      <div v-if="message" class="mt-8 text-center">
        <p
          :class="conflict
            ? 'text-red-600 bg-red-50 border border-red-200'
            : 'text-green-700 bg-green-50 border border-green-200'"
          class="inline-block px-6 py-4 rounded shadow-sm text-xl font-medium"
        >
          {{ message }}
        </p>
      </div>

      <!-- Conflicts Table -->
      <div v-if="conflicts.length" class="mt-10">
        <!-- Table Filter -->
        <div class="mb-6">
          <input
            type="date"
            v-model="filterDate"
            @input="applyFilter"
            class="w-full md:w-1/2 border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring focus:ring-green-400 text-base"
            placeholder="Filter by date"
          />
        </div>

        <table class="w-full table-auto border border-gray-200 shadow-lg text-base bg-white">
          <thead class="bg-gray-100 text-gray-700 font-semibold">
            <tr>
              <th class="p-4 border">Name</th>
              <th class="p-4 border">Type</th>
              <th class="p-4 border">Date</th>
              <th class="p-4 border">Location</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(ev, i) in filteredConflicts"
              :key="i"
              class="text-center hover:bg-gray-50 bg-red-50"
            >
              <td class="p-4 border">{{ ev.name || ev.title }}</td>
              <td class="p-4 border">{{ ev.type }}</td>
              <td class="p-4 border">{{ ev.date }}</td>
              <td class="p-4 border">{{ ev.location }}</td>
            </tr>
          </tbody>
        </table>

        <!-- Recheck Button -->
        <div class="text-center mt-8">
          <button
            @click="checkConflict"
            class="bg-teal-800 hover:bg-teal-700 text-white font-semibold px-8 py-3 rounded-lg transition text-lg"
          >
            Recheck
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const conflicts = ref([])
const date = ref('')
const location = ref('')
const filterDate = ref('')
const message = ref('')
const conflict = ref(false)

function checkConflict() {
  const events = JSON.parse(localStorage.getItem('events') || '[]')
  conflicts.value = events.filter(
    e =>
      e.date === date.value &&
      e.location.trim().toLowerCase() === location.value.trim().toLowerCase()
  )
  conflict.value = conflicts.value.length > 0
  message.value = conflict.value
    ? `⚠️ Found ${conflicts.value.length} conflict${conflicts.value.length > 1 ? 's' : ''}.`
    : '✅ No conflicts found. You can schedule your event.'
  filterDate.value = date.value
}

const filteredConflicts = computed(() => {
  if (!filterDate.value) return conflicts.value
  return conflicts.value.filter(ev => ev.date === filterDate.value)
})
</script>
