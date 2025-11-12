<template>
  <aside class="bg-gray-100 w-18 p-4 border-r border-gray-300 h-screen flex flex-col items-center">
    <ul class="space-y-2 w-full">
      <li v-for="item in menuItems" :key="item.icon" class="flex justify-center">
        <Button
          :icon="item.icon"
          class="p-button-text w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-200"
          :class="[
            activeItem === item.icon
              ? '!bg-blue-100 !text-blue-600 shadow-md'
              : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600',
          ]"
          @click="setActive(item.icon)"
          v-tooltip.bottom="item.label"
        />
      </li>
    </ul>
  </aside>
</template>

<script setup>
import { ref } from 'vue'
import Button from 'primevue/button';

const menuItems = [
  { label: '', icon: 'pi pi-home' },
  { label: '', icon: 'pi pi-users' },
  { label: '', icon: 'pi pi-calendar' },
  { label: '', icon: 'pi pi-file' },
]

const activeItem = ref('pi pi-home')
// Function to change active item
const setActive = (icon) => {
  activeItem.value = icon
}
</script>
<style scoped>
/* Optional subtle transition */
.p-button {
  transition: all 0.2s ease-in-out;
}
</style>
