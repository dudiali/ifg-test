import { Suspense } from "react";
import InventoryPage from "@/features/products/components/InventoryPage";

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-6">Loading inventory...</div>}>
      <InventoryPage />
    </Suspense>
  );
}
