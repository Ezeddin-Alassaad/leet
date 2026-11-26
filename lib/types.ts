export type Locale = "ar" | "en";

export type Category = {
  id: string;
  name_ar: string;
  name_en: string;
  slug: string;
  sort_order: number;
  is_active: boolean; // تمت إضافته هنا
};

export type Product = {
  id: string;
  category_id: string;
  name_ar: string;
  name_en: string;
  description_ar: string | null;
  description_en: string | null;
  price: number;
  image_url: string | null;
  is_available: boolean;
  is_active: boolean;
  sort_order: number;
};

export type MenuData = {
  categories: Category[];
  products: Product[];
};

export type CafeTable = {
  id: string;
  branch_id: string;
  table_number: string;
  public_token: string;
  is_active: boolean;
};