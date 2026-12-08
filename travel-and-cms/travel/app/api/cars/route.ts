import { prismadb } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const category = searchParams.get("category");
  const priceMin = searchParams.get("priceMin");
  const priceMax = searchParams.get("priceMax");

  const filters = [];

  if (category) {
    filters.push({ category });
  }

  if (priceMin || priceMax) {
    const priceFilter: { gte?: number; lte?: number } = {};
    if (priceMin) priceFilter.gte = Number(priceMin);
    if (priceMax) priceFilter.lte = Number(priceMax);
    filters.push({ pricePerDay: priceFilter });
  }

  try {
    const cars = await prismadb.car.findMany({
      where: filters.length > 0 ? { AND: filters } : {},
      orderBy: { pricePerDay: "asc" },
    });

    return NextResponse.json(cars);
  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong!" },
      { status: 500 },
    );
  }
}