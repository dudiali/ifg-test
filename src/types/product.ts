export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: ProductReview[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: ProductMeta;
  images: string[];
  thumbnail: string;
}

export interface ProductReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface ProductMeta {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface ProductQueryParams {
  limit: number;
  skip: number;
  search?: string;
  category?: string;
  sortBy?: string;
  order?: "asc" | "desc";
}

export interface ProductCategoriesResponse {
  slug: string;
  name: string;
  url: string;
}

export interface CreateProductRequest {
  title: string;
  description: string;
  category: string;
  price: number;
  brand: string;
  stock: number;
}

export interface UpdateProductRequest {
  title?: string;
  description?: string;
  category?: string;
  price?: number;
  brand?: string;
  stock?: number;
}
