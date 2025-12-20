<script setup lang="ts">
import ContentHeader from "@/widgets/ContentHeader.vue";
</script>
<template>
	<div class="flex flex-col gap-4 p-4">
		<ContentHeader>
			<template #title>
				<slot name="title" />
			</template>
			<template #actions>
				<slot name="actions" />
			</template>
		</ContentHeader>
		<slot />
	</div>
</template>
