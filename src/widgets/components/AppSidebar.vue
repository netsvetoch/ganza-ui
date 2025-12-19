<script setup lang="ts">
import type { SidebarProps } from '@/shared/ui/sidebar'

import {
  Compass,
  File,
  House,
  LineChart,
  Megaphone,
  Palette,
  PencilLine,
  Settings,
  SquareCheck,
  Tag,
  Users,
} from "lucide-vue-next"

import NavMain from '@/widgets/components/NavMain.vue'
import NavBottom from '@/widgets/components/NavBottom.vue'
import NavUser from '@/widgets/components/NavUser.vue'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/shared/ui/sidebar'
import { useI18n } from '@/shared/composables'
import { useRoute, useRouter, type RouterLink } from 'vue-router'
import SettingsDialog from '../SettingsDialog.vue'
import { computed } from 'vue'

const props = defineProps<SidebarProps>()

const { t } = useI18n()

const route = useRoute()
const isSettingsDialogOpen = computed(() => route.query.settings === 'true')
const router = useRouter()

const data = computed(() => ({
  user: {
    name: "LightDesign",
    email: "mail@light-design.studio",
    avatar: "/",
  },
  navMain: [
    {
      title: t('navigation.dashboard'),
      url: "/dashboard",
      icon: House,
      isActive: true,
      items: [],
    },
    {
      title: t('navigation.orders'),
      url: "/orders",
      icon: SquareCheck,
      items: [],
    },
    {
      title: t('navigation.products'),
      url: "/products",
      icon: Tag,
      items: [],
    },
    {
      title: t('navigation.customers'),
      url: "/customers",
      icon: Users,
      items: [],
    },
    {
      title: t('navigation.discounts'),
      url: "/discounts",
      icon: Megaphone,
      items: [],
    },
    {
      title: t('navigation.reports'),
      url: "/reports",
      icon: LineChart,
      items: [],
    },
  ],
  navBottom: [
    {
      title: t('navigation.settings'),
      to: { path: route.path, query: { settings: 'true' } },
      icon: Settings,
    },
  ],
  navSecondary: [
    {
      title: t('navigation.blog'),
      url: "/blog",
      icon: PencilLine,
    },
    {
      title: t('navigation.pages'),
      url: "/pages",
      icon: File,
    },
    {
      title: t('navigation.navigation'),
      url: "/navigation",
      icon: Compass,
    },
    {
      title: t('navigation.themes'),
      url: "/themes",
      icon: Palette,
    }
  ],
}))

const updateSettingsOpen = (open: boolean) => {
  if (open) {
    router.replace({ path: route.path, query: { ...route.query, settings: 'true' } })
  } else {
    router.replace({ path: route.path, query: { ...route.query, settings: undefined } })
  }
}
</script>

<template>
  <Sidebar class="top-(--header-height) h-[calc(100svh-var(--header-height))]!" v-bind="props">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" as-child>
            <RouterLink to="/">
              <img src="/logo.svg" alt="Ganza" class="aspect-square size-8 rounded-lg" />
              <div class="grid flex-1 text-left text-sm leading-tight">
                <span class="truncate font-medium">{{ t('app.name') }}</span>
              </div>
            </RouterLink>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
    <SidebarContent>
      <NavMain :items="data.navMain" />
      <NavMain :items="data.navSecondary" />
      <NavBottom class="mt-auto" :items="data.navBottom" />
    </SidebarContent>
    <SidebarFooter>
      <NavUser :user="data.user" />
    </SidebarFooter>
  </Sidebar>
  <SettingsDialog :open="isSettingsDialogOpen" @update:open="updateSettingsOpen" />
</template>
