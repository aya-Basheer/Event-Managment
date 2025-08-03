<template>
  <header/>
  <div class="min-h-screen bg-gray-100  flex items-center justify-center">
    <div class="w-full max-w-3xl border-teal-700 bg-teal-100/10 p-10 rounded-2xl shadow-xl border ">
      <h2 class="text-3xl font-semibold text-teal-700 mb-8 text-center">  Add new Event</h2>

      <form @submit.prevent="handleSubmit" class="space-y-6">
        <!-- اسم الفعالية -->
        <div>
          <label class="block mb-2 text-gray-700 font-medium">Event Name</label>
          <input
            v-model="form.name"
            type="text"
            class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-400"
            :class="{'border-red-500': errors.name}"
          />
          <p v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
        </div>

        <!-- النوع -->
        <div>
          <label class="block mb-2 text-gray-700 font-medium">Type  </label>
          <select
            v-model="form.type"
            class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-800"
            :class="{'border-red-500': errors.type}"
          >
            <option value="">  Choose type of event </option>
            <option> Worshop</option>
            <option>Camp</option>
            <option>Conference</option>
          </select>
          <p v-if="errors.type" class="text-red-500 text-sm mt-1">{{ errors.type }}</p>
        </div>

        <!-- التاريخ -->
        <div>
          <label class="block mb-2 text-gray-700 font-medium"> Date</label>
          <input
            v-model="form.date"
            type="date"
            class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-400"
            :class="{'border-red-500': errors.date}"
          />
          <p v-if="errors.date" class="text-red-500 text-sm mt-1">{{ errors.date }}</p>
        </div>

        <!-- الموقع -->
        <div>
          <label class="block mb-2 text-gray-700 font-medium">Location</label>
          <input
            v-model="form.location"
            type="text"
            class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-400"
            :class="{'border-red-500': errors.location}"
          />
          <p v-if="errors.location" class="text-red-500 text-sm mt-1">{{ errors.location }}</p>
        </div>

        <!-- المتحدثون -->
        <div>
          <label class="block mb-2 text-gray-700 font-medium">Speakers ( Separate with comma)</label>
          <input
            v-model="form.speakers"
            type="text"
            class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-400"
          />
        </div>

        <!-- الفئة المستهدفة -->
        <div>
          <label class="block mb-2 text-gray-700 font-medium"> Target Audience</label>
          <input
            v-model="form.audience"
            type="text"
            class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-400"
          />
        </div>

        <!-- زر الإرسال -->
        <div class="text-center pt-4">
          <button
            type="submit"
            class="bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300"
          >
             Save Event
          </button>
        </div>
      </form>
    </div>
  </div>
</template>


<script>
export default {
  data() {
    return {
      form: {
        name: '',
        type: '',
        date: '',
        location: '',
        speakers: '',
        audience: '',
      },
      errors: {},
    };
  },
  methods: {
    validateForm() {
      this.errors = {};
      if (!this.form.name.trim()) this.errors.name = 'Name is requierd.';
      if (!this.form.type) this.errors.type = 'Please choose type of event.';
      if (!this.form.date) this.errors.date = 'please  chose date.';
      if (!this.form.location.trim()) this.errors.location = 'location required.';

      return Object.keys(this.errors).length === 0;
    },
   handleSubmit() {
  if (this.validateForm()) {
    const newEvent = {
      id: Date.now(),
      ...this.form,
      speakers: this.form.speakers.split(',').map(s => s.trim()),
    };

    // 1. قراءة الفعاليات الموجودة (أو مصفوفة فارغة)
    const existingEvents = JSON.parse(localStorage.getItem('events') || '[]');
    existingEvents.push(newEvent);

    // 2. تخزين القائمة الجديدة
    localStorage.setItem('events', JSON.stringify(existingEvents));

    // 3. رسالة نجاح
    alert('✅  Succfully saved!');

    // 4. إعادة التوجيه
    this.$router.push('/');
  }
}
,
    resetForm() {
      this.form = {
        name: '',
        type: '',
        date: '',
        location: '',
        speakers: '',
        audience: '',
      };
    },
  },
};
</script>

<style scoped>
input:focus, select:focus {
  outline: none;
  border-color: #148793;
  box-shadow: 0 0 0 1px #065a73;
}
</style>
