export type ProductCategory = "fruits" | "cattle-feeds";

export type QuantityUnit = "Kg" | "Crates" | "Bags";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  image: string;
  defaultUnit: QuantityUnit;
}

export interface CartItem {
  product: Product;
  quantity: number;
  unit: QuantityUnit;
}

export interface EnquiryItemInput {
  id: string;
  name: string;
  category: ProductCategory;
  quantity: number;
  unit: QuantityUnit;
}

export interface EnquiryPayload {
  customerName: string;
  phone: string;
  location: string;
  notes?: string;
  items: EnquiryItemInput[];
  honeypot?: string;
}
