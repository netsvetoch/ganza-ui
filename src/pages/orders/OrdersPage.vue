<script setup lang="ts">
import { Button } from "@/shared/ui/button";
import ContentLayout from "@/widgets/ContentLayout.vue";
</script>
<template>
	<ContentLayout>
		<template #title>Orders</template>
		<template #actions>
			<Button as-child>
				<RouterLink to="/orders/create">Create Order</RouterLink>
			</Button>
		</template>
	</ContentLayout>
</template>
