import { createRouter, createWebHashHistory, type RouteRecordRaw } from "vue-router";

import DashboardPage from "@/pages/DashboardPage.vue";
import CreateOrderPage from "@/pages/orders/CreateOrderPage.vue";
import OrdersPage from "@/pages/orders/OrdersPage.vue";

const routes = [
	{
		component: DashboardPage,
		name: "dashboard",
		path: "/dashboard",
	},
	{
		children: [
			{
				component: CreateOrderPage,
				name: "order-create",
				path: "create",
			},
			{
				component: OrdersPage,
				name: "order-list",
				path: "",
			},
		],
		path: "/orders",
	},
	{
		path: "/",
		redirect: "/dashboard",
	},
] satisfies RouteRecordRaw[];

export const router = createRouter({
	history: createWebHashHistory(),
	routes,
});
