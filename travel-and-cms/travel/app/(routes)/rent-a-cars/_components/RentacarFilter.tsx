"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const filterSchema = z.object({
  category: z.string().optional(),
  priceMin: z.string().optional(),
  priceMax: z.string().optional(),
});

export type FilterValues = z.infer<typeof filterSchema>;

const categories = [
  "Economy",
  "Compact",
  "Sedan",
  "SUV",
  "Luxury",
  "Electric",
  "Van",
];

const RentacarFilter = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const form = useForm<FilterValues>({
    resolver: zodResolver(filterSchema),
    defaultValues: {
      category: searchParams.get("category") || "",
      priceMin: searchParams.get("priceMin") || "",
      priceMax: searchParams.get("priceMax") || "",
    },
  });

  function onSubmit(values: FilterValues) {
    const params = new URLSearchParams();
    if (values.category) params.set("category", values.category);
    if (values.priceMin) params.set("priceMin", values.priceMin);
    if (values.priceMax) params.set("priceMax", values.priceMax);

    router.push(`/rent-a-cars?${params.toString()}`);
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="mb-4 grid grid-cols-1 sm:grid-cols-4 gap-4"
    >
      <FieldSet className="contents">
        <FieldGroup className="contents">
          <Field>
            <FieldLabel>Category</FieldLabel>
            <select
              {...form.register("category")}
              className="h-9 w-full rounded-md border bg-transparent px-3 text-sm"
            >
              <option value="">All</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>

          <Field>
            <FieldLabel>Price Min ($/day)</FieldLabel>
            <Input
              type="number"
              placeholder="Min"
              {...form.register("priceMin")}
            />
          </Field>

          <Field>
            <FieldLabel>Price Max ($/day)</FieldLabel>
            <Input
              type="number"
              placeholder="Max"
              {...form.register("priceMax")}
            />
          </Field>
        </FieldGroup>
      </FieldSet>

      <Button type="submit" className="self-end mb-1">
        Filtrele
      </Button>
    </form>
  );
};

export default RentacarFilter;
