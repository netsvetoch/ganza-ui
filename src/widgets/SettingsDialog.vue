<script setup lang="ts">
import { useI18n } from "@/shared/composables";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { NativeSelect, NativeSelectOption } from "@/shared/ui/native-select";

const { locale, t } = useI18n();

const updateLocale = (value: string) => {
	locale.value = value;
	localStorage.setItem("lang", value);
};
</script>

<template>
	<Dialog>
		<DialogContent>
			<DialogHeader>
				<DialogTitle>{{ t("navigation.settings") }}</DialogTitle>
				<div class="grid grid-cols-2 gap-2 items-center">
					<div>{{ t("settings.language") }}</div>
					<div>
						<!-- @vue-ignore update:model-value is not properly typed -->
						<NativeSelect v-model="locale" @update:model-value="updateLocale">
							<NativeSelectOption value="en">English</NativeSelectOption>
							<NativeSelectOption value="ru">Русский</NativeSelectOption>
						</NativeSelect>
					</div>
				</div>
			</DialogHeader>
		</DialogContent>
	</Dialog>
</template>
