<template>
  <header class=" bg-teal-700 w-[1500px] mb-20  h-[90px] left-0 p-4 shadow-md">
    <div class="container max-w-7xl   flex justify-between items-center text-gray-700">
      <h1 class="text-2xl text-gray-100 font-bold">Event Portal</h1>
      <nav class="space-x-4  ">
        <div class="hidden md:flex  items-center font-semibold ">
        <router-link class="hover:underline px-4 py-4 text-gray-100" to="/">Events</router-link>
        <router-link class="hover:underline px-4 py-4 text-gray-100" to="/add-event">Add Event</router-link>
        <router-link class="hover:underline  px-4 py-4 text-gray-100" to="/speakers">Speakers</router-link>
        <router-link class="hover:underline  px-4 py-4 text-gray-100" to="/schedule">Schedule</router-link>
        </div>
        <button class="block md:hidden py-3 mx-2 rounded focus:outline-none hover: bg-gray-200">
     

          <div class="absolute top-0 right-0 h-screen w-8/12 bg-white border">

   <div class="flex flex-col text-base cursor-pointer pt-10  items-center font-semibold ">
        <router-link class="hover:underline px-4 py-4  w-full text-gray-700" to="/">Events</router-link>
        <router-link class="hover:underline px-4 py-4 w-full text-gray-700" to="/add-event">Add Event</router-link>
        <router-link class="hover:underline  px-4 py-4 w-full text-gray-700" to="/speakers">Speakers</router-link>
        <router-link class="hover:underline  px-4 py-4 w-full text-gray-700" to="/schedule">Schedule</router-link>
        </div>



          </div>
        </button>
      </nav>
    </div>
  </header>
</template>
