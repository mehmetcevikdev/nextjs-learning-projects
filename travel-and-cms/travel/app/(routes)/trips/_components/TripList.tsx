"use client";
import React, { Suspense, useEffect, useMemo } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Clock, MapPin } from "lucide-react";

import { packages } from "@/constans";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const filterSchema = z.object({
  search: z.string().optional(),
  priceMin: z.string().optional(),
  priceMax: z.string().optional(),
});

type FilterValues = z.infer<typeof filterSchema>;

// "$1,200" -> 1200
const parsePrice = (price: string) =>
  Number(price.replace(/[^0-9.]/g, "")) || 0;

const TripListContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const form = useForm<FilterValues>({
    resolver: zodResolver(filterSchema),
    defaultValues: {
      search: "",
      priceMin: "",
      priceMax: "",
    },
  });

  const search = searchParams.get("search") || "";
  const priceMin = searchParams.get("priceMin") || "";
  const priceMax = searchParams.get("priceMax") || "";

  // URL değişince formu senkronize et
  useEffect(() => {
    form.reset({ search, priceMin, priceMax });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, priceMin, priceMax]);

  // URL'deki filtrelere göre paketleri filtrele
  const filteredPackages = useMemo(() => {
    const searchItem = search.trim().toLowerCase();

    return packages.filter((pkg) => {
      const price = parsePrice(pkg.price);

      if (
        searchItem &&
        !pkg.title.toLowerCase().includes(searchItem) &&
        !pkg.location.toLowerCase().includes(searchItem)
      ) {
        return false;
      }
      if (priceMin && price < Number(priceMin)) return false;
      if (priceMax && price > Number(priceMax)) return false;

      return true;
    });
  }, [search, priceMin, priceMax]);

  function onSubmit(values: FilterValues) {
    const params = new URLSearchParams();
    if (values.search) params.set("search", values.search);
    if (values.priceMin) params.set("priceMin", values.priceMin);
    if (values.priceMax) params.set("priceMax", values.priceMax);

    router.push(`/trips?${params.toString()}`);
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Tour Packages</h1>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="mb-4 grid grid-cols-1 sm:grid-cols-4 gap-4 items-end"
      >
        <FieldSet className="contents">
          <FieldGroup className="contents">
            {/* SEARCH */}
            <Field>
              <FieldLabel>Search</FieldLabel>
              <Input
                type="text"
                placeholder="Title or location"
                {...form.register("search")}
              />
              {form.formState.errors.search && (
                <FieldDescription>
                  {form.formState.errors.search.message}
                </FieldDescription>
              )}
            </Field>

            {/* PRICE MIN */}
            <Field>
              <FieldLabel>Price Min</FieldLabel>
              <Input
                type="number"
                placeholder="Minimum price"
                {...form.register("priceMin")}
              />
              {form.formState.errors.priceMin && (
                <FieldDescription>
                  {form.formState.errors.priceMin.message}
                </FieldDescription>
              )}
            </Field>

            {/* PRICE MAX */}
            <Field>
              <FieldLabel>Price Max</FieldLabel>
              <Input
                type="number"
                placeholder="Maximum price"
                {...form.register("priceMax")}
              />
              {form.formState.errors.priceMax && (
                <FieldDescription>
                  {form.formState.errors.priceMax.message}
                </FieldDescription>
              )}
            </Field>
          </FieldGroup>
        </FieldSet>

        <Button type="submit">Filtrele</Button>
      </form>

      {filteredPackages.length === 0 && (
        <div className="text-center text-blue-500 font-semibold">
          No Packages Found.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPackages.map((pkg, index) => (
          <Card key={index} className="shadow-lg">
            <CardHeader className="relative">
              <Image
                width={500}
                height={500}
                src={pkg.image}
                alt={pkg.title}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              {pkg.discount ? (
                <Badge className="absolute top-1 left-5 bg-orange-500 text-white text-sm px-2">
                  {pkg.discount}
                </Badge>
              ) : null}
            </CardHeader>

            <CardContent>
              <CardTitle className="text-xl min-h-16">{pkg.title}</CardTitle>

              <CardDescription className="flex items-center text-sm text-gray-500 mt-2">
                <MapPin className="w-4 h-4 mr-2" /> {pkg.location}
              </CardDescription>

              <CardDescription className="flex items-center text-sm text-gray-500 mt-2">
                <Clock className="w-4 h-4 mr-2" /> {pkg.duration}
              </CardDescription>

              <div className="flex justify-between items-center mt-4">
                <div>
                  <span className="text-orange-500 font-bold text-xl">
                    {pkg.price}
                  </span>
                  {pkg.oldPrice && (
                    <span className="text-gray-400 line-through ml-2">
                      {pkg.oldPrice}
                    </span>
                  )}
                </div>
              </div>
            </CardContent>

            <CardFooter>
              <Button className="w-full bg-orange-500 hover:bg-orange-600">
                View Details
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

const TripList = () => {
  return (
    <Suspense
      fallback={<div className="container mx-auto p-4">Yükleniyor...</div>}
    >
      <TripListContent />
    </Suspense>
  );
};

export default TripList;
