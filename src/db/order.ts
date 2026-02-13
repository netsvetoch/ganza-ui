import { createCollection, localOnlyCollectionOptions } from "@tanstack/vue-db";
import { z } from "zod";

const orderSchema = z.object({
	channelId: z.number(),
	createdAt: z.date(),
	customerId: z.number(),
	deliveryStatus: z.string(),
	fulfillmentStatus: z.string(),
	id: z.number(),
	number: z.string(),
	paymentStatus: z.string(),
	updatedAt: z.date(),
});

export type Order = z.infer<typeof orderSchema>;

export const orderCollection = createCollection(
	localOnlyCollectionOptions({
		getKey: item => item.id,
		id: "order",
		schema: orderSchema,
	})
);
