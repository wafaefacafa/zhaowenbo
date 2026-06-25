// EXPORTS: IRoute, IRouteDay, IRouteReview, DifficultyLevel, RouteType

export type DifficultyLevel = 'easy' | 'moderate' | 'hard' | 'expert';

export type RouteType = 'hiking' | 'camping' | 'climbing' | 'kayaking' | 'cycling' | 'skiing';

export interface IRouteDay {
  day: number;
  title: string;
  description: string;
  distance: string;
  altitude: string;
  highlights: string[];
}

export interface IRouteReview {
  id: string;
  userName: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface IRoute {
  id: string;
  title: string;
  subtitle: string;
  coverImage: string;
  type: RouteType;
  difficulty: DifficultyLevel;
  duration: string;
  distance: string;
  maxAltitude: string;
  rating: number;
  reviewCount: number;
  price: number;
  location: string;
  province: string;
  description: string;
  highlights: string[];
  itinerary: IRouteDay[];
  included: string[];
  excluded: string[];
  gearRecommended: string[];
  reviews: IRouteReview[];
  featured: boolean;
  tags: string[];
}
