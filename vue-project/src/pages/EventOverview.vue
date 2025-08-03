<template>
  <Headermodify/>
  <div class="mx-auto w-[1500px]  px-4 sm:px-6 lg:px-8 py-6">
    
  <div class="mb-4">
  <input
    v-model="searchQuery"
    type="text"
    placeholder="🔍 Search for event...."
    class="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-green-400"
  />
</div>


   
 
    <div ></div>
 <table class="min-w-full border p-12 border-gray-200">
        <!-- رأس الجدول -->
        <thead class="bg-stone-400  text-white">
          <div class="grid grid-cols-4 gap-6 items-center mb-4">
          <tr>
            <th class="py-3 px-6  mx-10 text-left">Name</th>
            <th class="py-3 px-6 mx-10 text-left">Type</th>
            <th class="py-3 px-6 mx-10 text-left">Date</th>
            <th class="py-3 px-6 text-left">Location</th>
            <th class="py-3 px-6 text-center">Detials</th>
          </tr>
          </div>
        </thead></table>
 <div class="flex flex-col    justify-center ">

<EventCard v-for="event in filteredEvents" :key="event.id" :event="event" />
</div>
<!--
 <div v-else class="text-center text-gray-500 mt-10">
      'لا توجد فعاليات حالياً.'
    </div>

-->

  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import EventCard from '@/components/EventCard.vue'
import FilterPanel from '@/components/FilterPanel.vue'

// البيانات
const events = ref([])
const filteredEvents = ref([])
const searchQuery = ref('')

// تحميل الفعاليات من localStorage
function loadEvents() {
  const saved = JSON.parse(localStorage.getItem('events') || '[]')
  events.value = saved
  filteredEvents.value = saved
  console.log(saved)
}

// فلترة بالمعايير (مثل الموقع أو النوع)
function applyFilter(criteria = '') {
  const search = searchQuery.value.toLowerCase().trim()
  const crit = criteria.toLowerCase().trim()

  filteredEvents.value = events.value.filter(event => {
    const name = (event.name || event.title || '').toLowerCase()
    const location = (event.location || '').toLowerCase()
    const type = (event.type || '').toLowerCase()

    const matchesSearch =
      name.includes(search) ||
      location.includes(search) ||
      type.includes(search)

    const matchesCriteria =
      name.includes(crit) ||
      location.includes(crit)

    return matchesSearch && matchesCriteria
  })
}


// مراقبة البحث وتحديث النتائج فورًا
watch(searchQuery, () => {
  applyFilter()
})

// عند التحميل الأول
onMounted(() => {
  loadEvents()
})
</script>