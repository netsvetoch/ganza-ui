<script setup lang="ts">
import { RouterView } from "vue-router";

import { SidebarInset, SidebarProvider } from "@/shared/ui/sidebar";
import AppSidebar from "@/widgets/components/AppSidebar.vue";
import SiteHeader from "@/widgets/components/SiteHeader.vue";
</script>

<template>
	<div class="[--header-height:calc(--spacing(14))]">
		<SidebarProvider class="flex flex-col">
			<SiteHeader />
			<div class="flex flex-1">
				<AppSidebar />
				<SidebarInset>
					<RouterView />
				</SidebarInset>
			</div>
		</SidebarProvider>
	</div>
</template>
