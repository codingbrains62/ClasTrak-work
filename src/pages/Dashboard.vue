<template>
    <!-- Title -->
    <h2 class="text-xl font-semibold text-blue-900">ABCD COMPANY GROUPS</h2>
    <!-- Filters and Search -->
      <div class="flex flex-wrap items-center gap-2">
        <!-- Group Dropdown -->
        <Select
          v-model="selectedGroup"
          :options="groups"
          optionLabel="name"
          optionValue="id" 
          placeholder="All Groups"
          class="w-72"
        />

        <!-- Search Input (exact image style) -->
        <span class="relative w-180 gap-2">
            <i
              class="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-base pointer-events-none"
            ></i>
            <InputText
              v-model="searchText"
              placeholder="     Search..."
              class="w-full pl-10 text-sm h-10 rounded-md border border-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
            />
          </span>

          <Button
          label="Search"
          icon="pi pi-search"
          size="small"
          class="!h-10 !text-sm"
           @click="applySearch" 
        />
        <Button
          label="Clear"
          icon="pi pi-times"
          size="small"
          class="p-button-secondary !h-10 !text-sm"
          @click="clearSearch"
        />

      </div>
    <!-- Add Entity Button -->
        <div class="flex items-center justify-between flex-wrap gap-3 mt-2">
        <!-- Left Side -->
        <div class="flex items-center gap-3">
            <!-- Add Entity Button -->
            <Button
              label="Add Entity"
              icon="pi pi-plus"
              class="p-button-success !h-10 !text-sm"
              size="small"
            />
            <!-- Filter Box (All + X) -->
              <span class="font-medium text-gray-700">Filters:</span>
              <div class="relative flex items-center">
                <!-- Readonly input-style filter box -->
                  <input
                    type="text"
                    readonly
                    :value="selectedFilter === 'active' ? 'Active' : selectedFilter === 'inactive' ? 'Inactive' : 'All'"
                    class="w-44 text-sm font-medium border border-gray-400 rounded-md py-1.5 px-3 pr-8 bg-gray-50 cursor-pointer focus:ring-1 focus:ring-blue-400 focus:border-blue-400"
                  />

                  <!-- Clear (X) button inside -->
                  <Button
                    icon="pi pi-times"
                    text
                    size="small"
                    class="!absolute right-1 !text-gray-500 hover:!text-red-500"
                    @click="clearFilterStatus"
                    v-tooltip.top="'Clear Status Filter'"
                  />
              </div>
        </div>
        <!-- Right Side -->
        <div class="flex items-center gap-2">
          <Button
              icon="pi pi-filter"
              text
              size="small"
              class="!text-gray-600 hover:!text-blue-600"
              v-tooltip.bottom="'Filter Options'"
              @click="filterModalVisible = true"
            />
          <Button
            icon="pi pi-download"
            text
            class="!text-gray-600 hover:!text-blue-600"
            size="small"
            v-tooltip.bottom="'Download Data'"
            @click="downloadCSV"
          />
          <Button
            icon="pi pi-cog"
            text
            class="!text-gray-600 hover:!text-blue-600"
            size="small"
            v-tooltip.bottom="'Settings'"
          />
        </div>
      </div>
    <!-- Data Table -->
    <!-- Entity Table -->
   <EntityTable ref="entityTableRef" :entities="entities" :loading="isLoading" />
    <!-- Filter Modal -->
    <!-- Filter Modal Component -->
      <FilterModal
        :visible="filterModalVisible"
        :selectedFilter="selectedFilter"
        @update:selectedFilter="val => selectedFilter = val"
        @update:visible="filterModalVisible = $event"
        @save="applyFilterModal"
      />

  <!-- </div> -->
</template>

<script setup>
import { ref, watch } from 'vue'
import { useAsyncState } from '@vueuse/core'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Select from 'primevue/select'
import FilterModal from '@/components/modals/FilterModal.vue'
import EntityTable from '@/components/EntityTable.vue'
import { getEntities } from '@/services/api'

const groups = ref([
  { id: -1, name: 'All Groups' },
  { id: 38, name: 'ABCD Company Group' },
  { id: 37, name: 'Group Name For Code' },
])

const selectedGroup = ref(groups.value[0].id)
const searchText = ref('')
const selectedFilter = ref('all')
const filterModalVisible = ref(false)
const entityTableRef = ref(null)

// Fetch entities dynamically from API
// --- VueUse useAsyncState ---
const { state: entities, isLoading, execute: fetchEntities } = useAsyncState(
  () =>
    getEntities({
      id: selectedGroup.value,
      searchText: searchText.value,
      thestatus: selectedFilter.value,
    }),
  [], 
  // default value before load
   // auto-run on mount
  { immediate: true }
)
// Clear filter button functionality
const clearFilterStatus = () => {
    selectedFilter.value = 'all';
    fetchEntities();
};
// Search API call
const applySearch = async () => {
  await fetchEntities()
}
// Clear search button functionality
const clearSearch = () => {
  searchText.value = ''
  fetchEntities()
}
const applyFilterModal = () => {
  fetchEntities();
  filterModalVisible.value = false;
};
// CSV download
const downloadCSV = () => {
  if (entityTableRef.value) entityTableRef.value.exportCSV()
}
// Initial fetch
fetchEntities()
// Refetch whenever filter changes
watch([selectedGroup, selectedFilter], () => {
  if (searchText.value) {
    applySearch()
  } else {
    fetchEntities()
  }
})
</script>
<style scoped>
.p-datatable { font-size: 13px; }
</style>
