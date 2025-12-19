import type { Paths } from "type-fest";

import { useI18n as useI18nVue } from "petite-vue-i18n";

import type en from "@/locales/en";

type TranslationKey = Paths<typeof en, { leavesOnly: true }>;

export const useI18n = () => {
	const { t, ...rest } = useI18nVue();

	return { t: t as (key: TranslationKey) => string, ...rest };
};
