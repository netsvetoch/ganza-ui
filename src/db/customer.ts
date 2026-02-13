import { createCollection, localOnlyCollectionOptions } from "@tanstack/vue-db";
import { z } from "zod";

export const customerSchema = z.object({
	firstName: z.string(),
	id: z.number(),
	lastName: z.string().nullable(),
	middleName: z.string().nullable(),
});

export const customerCollection = createCollection(
	localOnlyCollectionOptions({
		getKey: item => item.id,
		id: "customer",
		schema: customerSchema,
	})
);
