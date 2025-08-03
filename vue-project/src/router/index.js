import { createRouter, createWebHistory } from 'vue-router'
import EventsOverview from '@/pages/EventOverview.vue'
import AddEvent from '@/pages/AddEvent.vue'
import EventDetails from '@/pages/EventDetails.vue'
import Speakers from '@/pages/Speakers.vue'

import ScheduleChecker from '@/pages/ScheduleChecker.vue'




const routes = [
  { path: '/', component: EventsOverview },
  { path: '/add-event', component: AddEvent },
  {
  path: '/event/:id',
  name: 'EventDetails',
  component: EventDetails
},
{ path: '/speakers', name: 'Speakers',
   component: Speakers },
   { path: '/schedule', name: 'ScheduleChecker', component: ScheduleChecker },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})


export default router
