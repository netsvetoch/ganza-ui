<script setup lang="ts">
  defineProps<{items: Record<string, string | number>}>()
</script>
<template>
  <div class="flex flex-col gap-2">
    <div v-for="(value, key) in items" :key="key" class="flex items-baseline gap-1">
      <div class="whitespace-nowrap">{{key}}</div>
      <div class="border-b border-dotted border-gray-300 flex-1 h-[24px]"/>
      <div class="text-sm text-primary whitespace-nowrap">
        {{ value }}
      </div>
    </div>
  </div>
</template>