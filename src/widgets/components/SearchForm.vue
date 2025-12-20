<script setup lang="ts">
import { Search } from "lucide-vue-next"

import { Label } from '@/shared/ui/label'
import { SidebarInput } from '@/shared/ui/sidebar'
import { useI18n } from "@/shared/composables";

const { t } = useI18n()
</script>

<template>
  <form>
    <div class="relative">
      <Label for="search" class="sr-only">
        Search
      </Label>
      <SidebarInput
        id="search"
        :placeholder="t('header.search')"
        class="h-8 pl-7"
      />
      <Search class="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
    </div>
  </form>
</template>
