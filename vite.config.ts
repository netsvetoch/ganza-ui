import VueI18nPlugin from "@intlify/unplugin-vue-i18n/vite";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		vue(),
		tailwindcss(),
		VueI18nPlugin({
			include: path.resolve(import.meta.dirname, "./src/locales/**"),
			module: "petite-vue-i18n",
		}),
	],
	resolve: {
		alias: {
			"@": path.resolve(import.meta.dirname, "./src"),
		},
	},
});
