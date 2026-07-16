export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  details: string[];
  materials: string;
  images: string[];
  sizes: string[];
  /** Maps size label (e.g. "S") to Shopify variant ID for direct checkout */
  shopifyVariants?: Record<string, number>;
}

export interface TourEvent {
  id: string;
  title: string;
  location: string;
  venue: string;
  date: string;
  time: string;
  status: 'available' | 'sold-out' | 'few-left';
  price: number;
  banner: string;
}

export interface Track {
  id: string;
  title: string;
  duration: string;
  album: string;
  year: string;
  spotifyUrl?: string;
  soundcloudUrl?: string;
  coverUrl: string;
  audioUrl?: string;
}

export interface StoryStep {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  context: string;
  image: string;
  logoStyle: string; // Tailwinds classes for the logo on this background
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  quantity: number;
}
