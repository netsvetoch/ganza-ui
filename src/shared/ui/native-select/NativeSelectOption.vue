<!-- @fallthroughAttributes true -->
<!-- @strictTemplates true -->

<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { cn } from "@/shared/helpers/utils.ts";

const props = defineProps<{ class?: HTMLAttributes["class"] }>();
</script>

<template>
	<!-- @vue-ignore -->
	<option data-slot="native-select-option" :class="cn('bg-popover text-popover-foreground', props.class)">
		<slot />
	</option>
</template>
