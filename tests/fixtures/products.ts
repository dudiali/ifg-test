import type { Product, ProductsResponse } from "@/types/product";

export const productA: Product = {
  id: 1,
  title: "iPhone 15",
  description: "Apple smartphone",
  category: "smartphones",
  price: 999,
  discountPercentage: 5,
  rating: 4.8,
  stock: 10,
  tags: ["phone", "apple"],
  brand: "Apple",
  sku: "SKU-APL-0001",
  weight: 1,
  dimensions: { width: 10, height: 15, depth: 1 },
  warrantyInformation: "1 year",
  shippingInformation: "Ships in 2 days",
  availabilityStatus: "In Stock",
  reviews: [],
  returnPolicy: "30 days",
  minimumOrderQuantity: 1,
  meta: {
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    barcode: "123456789",
    qrCode: "https://example.com/qr/1",
  },
  images: ["https://example.com/iphone.jpg"],
  thumbnail: "https://example.com/iphone-thumb.jpg",
};

export const productB: Product = {
  ...productA,
  id: 2,
  title: "Samsung Galaxy",
  price: 799,
  rating: 4.5,
  stock: 20,
  brand: "Samsung",
  category: "smartphones",
  sku: "SKU-SAM-0002",
};

export const productC: Product = {
  ...productA,
  id: 3,
  title: "MacBook Air",
  price: 1299,
  rating: 4.9,
  stock: 5,
  brand: "Apple",
  category: "laptops",
  sku: "SKU-APL-0003",
};

export const productsResponse: ProductsResponse = {
  products: [productA, productB, productC],
  total: 3,
  skip: 0,
  limit: 0,
};
