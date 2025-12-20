import type { RouteLocationRaw } from "vue-router";

import { defineStore } from "pinia";
import { ref } from "vue";

interface BreadcrumbItem {
	label: string;
	to: RouteLocationRaw;
}

export const useBreadcrumbs = defineStore("breadcrumbs", () => {
	const items = ref<BreadcrumbItem[]>([]);

	const setBreadcrumbs = (newItems: BreadcrumbItem[]) => {
		items.value = newItems;
	};

	return { items, setBreadcrumbs };
});
