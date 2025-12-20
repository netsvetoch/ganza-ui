<script setup lang="ts">
import { PencilIcon, SearchIcon } from "lucide-vue-next";
import { ref, watchEffect } from "vue";

import { useI18n } from "@/shared/composables";
import { Button } from "@/shared/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import DottedList from "@/shared/ui/DottedList.vue";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/shared/ui/input-group";
import {
	TagsInput,
	TagsInputInput,
	TagsInputItem,
	TagsInputItemDelete,
	TagsInputItemText,
} from "@/shared/ui/tags-input";
import { useBreadcrumbs } from "@/store/breadcrumbs";
import ContentLayout from "@/widgets/ContentLayout.vue";

const formatCurrency = (amount: number) => {
	return new Intl.NumberFormat("en-US", { currency: "USD", style: "currency" }).format(amount);
};

const tags = ref<string[]>([]);

const { t } = useI18n();

const { setBreadcrumbs } = useBreadcrumbs();

watchEffect(() => {
	setBreadcrumbs([
		{
			label: t("order.list.title"),
			to: { name: "order-list" },
		},
		{
			label: t("order.create.title"),
			to: { name: "order-create" },
		},
	]);
});
</script>
<template>
	<ContentLayout>
		<template #title>{{ t("order.create.title") }}</template>
		<template #actions>
			<Button>{{ t("order.create.save") }}</Button>
		</template>
		<div class="grid gap-3 layout-grid">
			<div class="flex flex-col gap-3">
				<Card>
					<CardHeader>
						<CardTitle>{{ t("order.create.products.title") }}</CardTitle>
					</CardHeader>
					<CardContent>
						<div class="flex gap-2">
							<InputGroup>
								<InputGroupInput :placeholder="t('order.create.products.placeholder')" />
								<InputGroupAddon>
									<SearchIcon />
								</InputGroupAddon>
							</InputGroup>
							<Button variant="outline">{{ t("order.create.products.browse") }}</Button>
							<Button variant="outline">{{ t("order.create.products.add-custom-item") }}</Button>
						</div>
					</CardContent>
				</Card>
				<Card>
					<CardHeader>
						<CardTitle>{{ t("order.create.payment.title") }}</CardTitle>
					</CardHeader>
					<CardContent>
						<DottedList
							:items="{
								[t('order.create.payment.items.subtotal')]: formatCurrency(0),
								[t('order.create.payment.items.add-discount')]: formatCurrency(0),
								[t('order.create.payment.items.add-shipping-or-delivery')]: formatCurrency(0),
								[t('order.create.payment.items.estimated-tax')]: formatCurrency(0),
								[t('order.create.payment.items.total')]: formatCurrency(0),
							}"
						/>
					</CardContent>
				</Card>
			</div>
			<div class="flex flex-col gap-3">
				<Card>
					<CardHeader>
						<div class="flex items-center justify-between gap-2">
							<CardTitle>{{ t("order.create.notes.title") }}</CardTitle>
							<CardAction>
								<Button variant="ghost" size="icon">
									<PencilIcon />
								</Button>
							</CardAction>
						</div>
					</CardHeader>
					<CardContent>{{ t("order.create.notes.placeholder") }}</CardContent>
				</Card>
				<Card>
					<CardHeader>
						<CardTitle>{{ t("order.create.customer.title") }}</CardTitle>
					</CardHeader>
					<CardContent>
						<InputGroup>
							<InputGroupInput :placeholder="t('order.create.customer.placeholder')" />
							<InputGroupAddon>
								<SearchIcon />
							</InputGroupAddon>
						</InputGroup>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>{{ t("order.create.tags.title") }}</CardTitle>
					</CardHeader>
					<CardContent>
						<TagsInput v-model="tags">
							<TagsInputItem v-for="tag in tags" :key="tag" :value="tag">
								<TagsInputItemText />
								<TagsInputItemDelete />
							</TagsInputItem>
							<TagsInputInput />
						</TagsInput>
					</CardContent>
				</Card>
			</div>
		</div>
	</ContentLayout>
</template>

<style scoped>
.layout-grid {
	grid-template-columns: minmax(600px, 1fr) 300px;
}
</style>
