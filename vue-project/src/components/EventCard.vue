<template>
  <div
    class="bg-white rounded-lg shadow hover:shadow-md transition border border-gray-100 p-5 flex flex-col h-full"
  >
    <!-- صف المعلومات -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center mb-6">
      <!-- Name -->
      <router-link
        :to="`/event/${event.id}`"
        class="flex items-center gap-2 text-green-700 font-bold hover:underline"
      >
        <i class="fas fa-calendar-alt text-yellow-600"></i>
        <span class="truncate">{{ event.name }}</span>
      </router-link>

      <!-- Type -->
      <div class="flex items-center gap-2">
        <i class="fas fa-tag text-blue-600"></i>
        <span class="text-sm font-medium">{{ event.type }}</span>
      </div>

      <!-- Date -->
      <div class="flex items-center gap-2">
        <i class="fas fa-calendar-alt text-yellow-600"></i>
        <span class="text-sm font-medium">{{ event.date }}</span>
      </div>

      <!-- Location -->
      <div class="flex items-center gap-2">
        <i class="fas fa-map-marker-alt text-red-600"></i>
        <span class="text-sm font-medium">{{ event.location }}</span>
      </div>
    </div>

    <!-- زر التفاصيل -->
    <div class="mt-auto text-end">
      <router-link
        :to="`/event/${event.id}`"
        class="text-sm text-white bg-stone-600 hover:bg-stone-500 px-4 py-2 rounded transition"
      >
        <i class="fas fa-info-circle mr-1"></i>
        View Details
      </router-link>
    </div>
  </div>
</template>

<script setup>
defineProps({
  event: Object
})
</script>
