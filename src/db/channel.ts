import { createCollection, localOnlyCollectionOptions } from "@tanstack/vue-db";
import { z } from "zod";

export const channelSchema = z.object({
	id: z.number(),
	name: z.string(),
	slug: z.string(),
});

export const channelCollection = createCollection(
	localOnlyCollectionOptions({
		getKey: item => item.id,
		id: "channel",
		schema: channelSchema,
	})
);
