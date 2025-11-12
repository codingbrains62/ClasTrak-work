<template>
  <div class="flex flex-col h-screen">
    <!-- Header -->
    <HeaderBar @toggle-sidebar="sidebarVisible = !sidebarVisible" />

    <!-- Sidebar + Main Content -->
    <div class="flex flex-1 overflow-hidden">
      <SidebarMenu :visible="sidebarVisible" />
      <main class="flex-1 bg-white overflow-y-auto p-6">
        <router-view />
      </main>
    </div>

    <!-- Footer -->
    <FooterBar />
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Correct paths to common components
import HeaderBar from '../components/common/HeaderBar.vue'
import SidebarMenu from '../components/common/SidebarMenu.vue'
import FooterBar from '../components/common/FooterBar.vue'

const sidebarVisible = ref(true)
</script>

<style>
body {
  margin: 0;
  font-family: 'Inter', sans-serif;
  background: #f9fafb;
}
</style>
