"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Fuel, Settings2, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCarsStore } from "@/stores/carStore";
import RentacarFilter from "./RentacarFilter";
import type { FilterValues } from "./RentacarFilter";

const RentacarList = () => {
  const { error, fetchCars, cars, loading } = useCarsStore();
  const searchParams = useSearchParams();

  useEffect(() => {
    const filters: FilterValues = {
      category: searchParams.get("category") || "",
      priceMin: searchParams.get("priceMin") || "",
      priceMax: searchParams.get("priceMax") || "",
    };
    fetchCars(filters);
  }, [searchParams, fetchCars]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Rent a Car</h1>

      <RentacarFilter />

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-80 w-full rounded-lg" />
          ))}
        </div>
      )}

      {error && (
        <div className="text-center text-red-500 font-semibold">
          Something went wrong
        </div>
      )}

      {!loading && !error && cars.length === 0 && (
        <div className="text-center text-blue-500 font-semibold">
          No Cars Found.
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cars.map((car) => (
            <Card key={car.id} className="shadow-md">
              <CardHeader className="relative">
                {car.image ? (
                  <Image
                    src={car.image}
                    alt={`${car.brand} ${car.name}`}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                ) : (
                  <div className="w-full h-48 rounded bg-gray-200 flex items-center justify-center text-gray-500">
                    Fotoğraf yok
                  </div>
                )}
                <Badge className="absolute top-1 left-5 bg-orange-500 text-white">
                  {car.category}
                </Badge>
              </CardHeader>

              <CardContent>
                <CardTitle className="text-xl">
                  {car.brand} {car.name}
                </CardTitle>
                <CardDescription className="mt-1">{car.rating} ★</CardDescription>

                <div className="flex gap-4 text-sm text-gray-500 mt-3">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" /> {car.seats}
                  </span>
                  <span className="flex items-center gap-1">
                    <Settings2 className="w-4 h-4" /> {car.transmission}
                  </span>
                  <span className="flex items-center gap-1">
                    <Fuel className="w-4 h-4" /> {car.fuel}
                  </span>
                </div>

                <p className="mt-4">
                  <span className="text-orange-500 font-bold text-xl">
                    ${car.pricePerDay}
                  </span>
                  <span className="text-gray-500"> / day</span>
                </p>
              </CardContent>

              <CardFooter>
                <Button className="w-full bg-orange-500 hover:bg-orange-600">
                  Rent Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default RentacarList;