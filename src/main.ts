import { resolveValue } from "@intlify/core-base";

import "./style.css";
import { VueQueryPlugin } from "@tanstack/vue-query";
import { createHead } from "@unhead/vue/client";
import { createI18n, registerMessageResolver } from "petite-vue-i18n";
import { createPinia } from "pinia";
import { createApp } from "vue";

import App from "./App.vue";
import en from "./locales/en";
import ru from "./locales/ru";
import { router } from "./router";

const pinia = createPinia();
const head = createHead();

registerMessageResolver(resolveValue);

const getLocale = () => {
	const saved = localStorage.getItem("lang");

	switch (saved) {
		case "en": {
			return "en";
		}
		case null: {
			return "en";
		}
		case "ru": {
			return "ru";
		}
		default: {
			return "en";
		}
	}
};

const i18n = createI18n({
	locale: getLocale(),
	messages: {
		en,
		ru,
	},
});

createApp(App).use(router).use(pinia).use(VueQueryPlugin).use(head).use(i18n).mount("#app");
