<template>
  <Dialog
    header="Filters"
    :visible="visible"
    @update:visible="$emit('update:visible', $event)"
    modal
    closable
    :style="{ width: '350px' }"
  >
    <div class="space-y-4">
      <div class="flex items-center gap-2">
        <label class="font-medium">Filter:</label>
        <Button
          label="All"
          :class="selectedFilter === 'all' ? 'p-button-primary' : 'p-button-outlined'"
          @click="$emit('update:selectedFilter', 'all')"
        />
        <Button
          label="Active"
          :class="selectedFilter === 'active' ? 'p-button-primary' : 'p-button-outlined'"
          @click="$emit('update:selectedFilter', 'active')"
        />
        <Button
          label="Inactive"
          :class="selectedFilter === 'inactive' ? 'p-button-primary' : 'p-button-outlined'"
          @click="$emit('update:selectedFilter', 'inactive')"
        />
      </div>

      <div class="flex justify-end gap-2 mt-4">
        <Button label="Cancel" icon="pi pi-times" class="p-button-secondary" @click="$emit('update:visible', false)" />
        <Button label="Save" icon="pi pi-check" class="p-button-primary" @click="$emit('save')" />
      </div>
    </div>
  </Dialog>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'

const props = defineProps({
  visible: Boolean,
  selectedFilter: String
})

const emit = defineEmits(['update:selectedFilter', 'update:visible', 'save'])
</script>
