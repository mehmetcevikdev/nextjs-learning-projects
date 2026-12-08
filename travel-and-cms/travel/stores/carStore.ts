import { create } from "zustand";

export interface Car {
  id: string;
  name: string;
  brand: string;
  category: string;
  image: string;
  seats: number;
  transmission: string;
  fuel: string;
  rating: number;
  pricePerDay: number;
}

interface CarsState {
  cars: Car[];
  loading: boolean;
  error: boolean;
  fetchCars: (filters?: Record<string, string | undefined>) => void;
}

export const useCarsStore = create<CarsState>((set) => ({
  cars: [],
  loading: true,
  error: false,

  fetchCars: (filters = {}) => {
    set({ loading: true, error: false });

    const params = new URLSearchParams();
    if (filters.category) params.append("category", filters.category);
    if (filters.priceMin) params.append("priceMin", filters.priceMin);
    if (filters.priceMax) params.append("priceMax", filters.priceMax);

    fetch("/api/cars?" + params.toString())
      .then((res) => res.json())
      .then((data) => set({ cars: data, loading: false }))
      .catch((err) => {
        console.log(err);
        set({ error: true, loading: false });
      });
  },
}));