import { Suspense } from "react";
import RentacarList from "./_components/RentacarList";

export default function Page() {
  return (
    <Suspense
      fallback={<div className="container mx-auto p-4">Yükleniyor...</div>}
    >
      <RentacarList />
    </Suspense>
  );
}