<template>
  <div class="border border-gray-200 rounded-md overflow-hidden shadow-sm relative">
    <!-- Loader Overlay -->
    <div
      v-if="loading"
      class="absolute inset-0 flex flex-col items-center justify-center bg-white/80 z-50"
    >
      <div
        class="bg-white border border-gray-300 rounded-lg shadow-md loader-box text-center"
      >
        <p class="text-gray-700 text-lg font-medium mb-4">Loading entities...</p>
        <div class="w-full bg-gray-200 rounded-md overflow-hidden h-5">
          <div class="h-full animate-striped-progress"></div>
        </div>
      </div>
    </div>

    <!-- DataTable -->
    <DataTable
      ref="dataTable"
      :value="entities"
      stripedRows
      showGridlines
      responsiveLayout="scroll"
      class="p-datatable-sm"
    >
      <Column field="entity_manager_name" header="Group" sortable style="min-width: 200px" />
      <Column field="entity_name" header="Name" sortable style="min-width: 220px" />
      <Column field="entity_type" header="Entity Type" sortable style="min-width: 180px" />
      <Column field="jurisdiction" header="Jurisdiction" sortable style="min-width: 160px" />
      <Column field="organizational_id" header="Organizational Id" sortable style="min-width: 150px" />
      <Column field="formation_date" header="Formation Date" sortable style="min-width: 150px" />
      <Column field="fiscal_year_end" header="Fiscal Year End" sortable style="min-width: 140px" />
      <Column field="registered_agent" header="Registered Agent" sortable style="min-width: 180px" />
      <Column field="status_text" header="Status" sortable style="min-width: 100px" />
      <Column field="inactive_date" header="Inactive Date" sortable style="min-width: 130px" />
    </DataTable>

    <!-- Bottom Summary -->
    <div
      class="text-sm text-white font-medium text-left border border-gray-200 border-t-0 rounded-b-md px-4 py-2 bg-gray-700"
    >
      The total number of entities shown: {{ entities.length }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'

const props = defineProps({
  entities: { type: Array, required: true },
  loading: { type: Boolean, default: false }
})

const dataTable = ref(null)

// CSV export
const exportCSV = () => {
  if (dataTable.value) dataTable.value.exportCSV({ filename: 'entities_data.csv' })
}

defineExpose({ exportCSV })
</script>

<style scoped>
.p-datatable { font-size: 13px; }
.p-datatable .p-datatable-thead > tr > th {
  background-color: #f9fafb;
  color: #374151;
  font-weight: 600;
}
.p-datatable .p-datatable-tbody > tr > td {
  color: #4b5563;
}

/* Loader animation */
@keyframes moveStripes { 0% {background-position:0 0;} 100% {background-position:40px 0;} }
.animate-striped-progress {
  background-image: repeating-linear-gradient(
    45deg, #3b82f6, #3b82f6 10px, #60a5fa 10px, #60a5fa 20px
  );
  background-size: 40px 40px;
  animation: moveStripes 1s linear infinite;
  width: 100%;
  height: 12px;
  border-radius: 6px;
}
.loader-box { 
  width: 800px;
  max-width: 95%;
  padding: 20px;
}
</style>
