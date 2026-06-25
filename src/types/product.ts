// EXPORTS: IProduct, IProductCategory, IProductReview

export interface IProductCategory {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface IProductReview {
  id: string;
  userId: string;
  userName: string;
  avatar: string;
  rating: number;
  content: string;
  date: string;
  images?: string[];
}

export interface IProduct {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  sales: number;
  image: string;
  images: string[];
  tags: string[];
  description: string;
  specs: Record<string, string>;
  stock: number;
  isNew: boolean;
  isHot: boolean;
  reviews: IProductReview[];
}
