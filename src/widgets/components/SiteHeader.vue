<script setup lang="ts">
import { SidebarIcon } from "lucide-vue-next"

import SearchForm from '@/widgets/components/SearchForm.vue'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/shared/ui/breadcrumb'
import { Button } from '@/shared/ui/button'
import { Separator } from '@/shared/ui/separator'
import { useSidebar } from '@/shared/ui/sidebar'
import { useBreadcrumbs } from "@/store/breadcrumbs"
import { RouterLink } from "vue-router"
const { toggleSidebar } = useSidebar()

const breadcrumbs = useBreadcrumbs()
</script>

<template>
  <header class="bg-background sticky top-0 z-50 flex w-full items-center border-b">
    <div class="flex h-(--header-height) w-full items-center gap-2 px-4">
      <Button class="h-8 w-8" variant="ghost" size="icon" @click="toggleSidebar">
        <SidebarIcon />
      </Button>
      <Separator orientation="vertical" class="mr-2 h-4" />
      <Breadcrumb class="hidden sm:block">
        <BreadcrumbList>
          <template v-for="(breadcrumb, index) in breadcrumbs.items" :key="breadcrumb.label">
            <BreadcrumbItem>
              <BreadcrumbLink :to="breadcrumb.to" :as="RouterLink">
                {{ breadcrumb.label }}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator v-if="index < breadcrumbs.items.length - 1" />
          </template>
        </BreadcrumbList>
      </Breadcrumb>
      <SearchForm class="w-full sm:ml-auto sm:w-auto" />
    </div>
  </header>
</template>
