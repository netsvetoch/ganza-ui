import { createRouter, createWebHashHistory } from "vue-router";

import HomePage from "@/pages/HomePage.vue";

const routes = [{ component: HomePage, path: "/" }];

export const router = createRouter({
	history: createWebHashHistory(),
	routes,
});
