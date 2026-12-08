/* eslint-disable */
require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const cars = [
  {
    name: "Corolla",
    brand: "Toyota",
    category: "Economy",
    image: "/cars/corolla.jpg",
    seats: 5,
    transmission: "Automatic",
    fuel: "Hybrid",
    rating: 4.5,
    pricePerDay: 45,
  },
  {
    name: "Clio",
    brand: "Renault",
    category: "Economy",
    image: "/cars/clio.jpg",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    rating: 4.2,
    pricePerDay: 32,
  },
  {
    name: "Egea",
    brand: "Fiat",
    category: "Economy",
    image: "/cars/egea.jpg",
    seats: 5,
    transmission: "Manual",
    fuel: "Diesel",
    rating: 4.1,
    pricePerDay: 30,
  },
  {
    name: "Golf",
    brand: "Volkswagen",
    category: "Compact",
    image: "/cars/golf.jpg",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    rating: 4.6,
    pricePerDay: 55,
  },
  {
    name: "Civic",
    brand: "Honda",
    category: "Sedan",
    image: "/cars/civic.jpg",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    rating: 4.5,
    pricePerDay: 60,
  },
  {
    name: "3 Series",
    brand: "BMW",
    category: "Sedan",
    image: "/cars/bmw-3.jpg",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    rating: 4.7,
    pricePerDay: 95,
  },
  {
    name: "C-Class",
    brand: "Mercedes-Benz",
    category: "Luxury",
    image: "/cars/c-class.jpg",
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    rating: 4.8,
    pricePerDay: 120,
  },
  {
    name: "A4",
    brand: "Audi",
    category: "Luxury",
    image: "/cars/a4.jpg",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    rating: 4.7,
    pricePerDay: 110,
  },
  {
    name: "RAV4",
    brand: "Toyota",
    category: "SUV",
    image: "/cars/rav4.jpg",
    seats: 5,
    transmission: "Automatic",
    fuel: "Hybrid",
    rating: 4.6,
    pricePerDay: 85,
  },
  {
    name: "Tucson",
    brand: "Hyundai",
    category: "SUV",
    image: "/cars/tucson.jpg",
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    rating: 4.4,
    pricePerDay: 75,
  },
  {
    name: "Wrangler",
    brand: "Jeep",
    category: "SUV",
    image: "/cars/wrangler.jpg",
    seats: 4,
    transmission: "Automatic",
    fuel: "Petrol",
    rating: 4.5,
    pricePerDay: 105,
  },
  {
    name: "Model 3",
    brand: "Tesla",
    category: "Electric",
    image: "/cars/model3.jpg",
    seats: 5,
    transmission: "Automatic",
    fuel: "Electric",
    rating: 4.8,
    pricePerDay: 130,
  },
  {
    name: "Transit Custom",
    brand: "Ford",
    category: "Van",
    image: "/cars/transit.jpg",
    seats: 9,
    transmission: "Manual",
    fuel: "Diesel",
    rating: 4.3,
    pricePerDay: 90,
  },
  {
    name: "911 Carrera",
    brand: "Porsche",
    category: "Luxury",
    image: "/cars/911.jpg",
    seats: 4,
    transmission: "Automatic",
    fuel: "Petrol",
    rating: 4.9,
    pricePerDay: 350,
  },
];

async function main() {
  console.log("🧹 Eski arabalar temizleniyor...");
  await prisma.car.deleteMany();

  console.log("🚗 Arabalar ekleniyor...");
  await prisma.car.createMany({ data: cars });

  console.log(`✅ ${cars.length} araba başarıyla eklendi!`);
}

main()
  .catch((e) => {
    console.error("❌ BİR HATA OLUŞTU:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
