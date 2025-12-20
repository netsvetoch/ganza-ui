<script setup lang="ts"></script>
<template>
	<div class="flex justify-between items-center">
		<div class="text-2xl font-bold">
			<slot name="title" />
		</div>
		<div class="flex items-center gap-2">
			<slot name="actions" />
		</div>
	</div>
</template>
