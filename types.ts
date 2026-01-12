
export interface Product {
  name: string;
  specs: Record<string, string>;
  description: string;
  image: string;
  placeholder?: string;
}

export interface Enterprise {
  id: string;
  name: string;
  logo: string;
  slogan: string;
  background: string;
  description: string;
  location: string;
  products: Product[];
  scenarios: string[];
  bannerImage: string;
  bannerPlaceholder?: string;
}

export interface GalleryItem {
  url: string;
  title: string;
  category: string;
  placeholder?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  image: string;
  category: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  created_at?: string;
  last_login_at?: string;
}
