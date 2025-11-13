// Umumiy turlar

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  university?: string;
  course?: string;
  bio?: string;
  avatar?: string;
  createdAt: Date;
}

export interface Hostel {
  id: number;
  name: string;
  university: string;
  location: string;
  address: string;
  price: string;
  priceNumber: number;
  rooms: number;
  capacity: number;
  rating: number;
  reviews: number;
  available: boolean;
  amenities: string[];
  images: string[];
  description: string;
  contactPhone: string;
  contactEmail: string;
}

export interface Apartment {
  id: number;
  title: string;
  location: string;
  address: string;
  price: string;
  priceNumber: number;
  rooms: number;
  bathrooms: number;
  area: number;
  floor: number;
  totalFloors: number;
  rating: number;
  reviews: number;
  available: boolean;
  amenities: string[];
  images: string[];
  description: string;
  contactPhone: string;
  contactEmail: string;
  landlord: string;
}

export interface Notification {
  id: number;
  type: "like" | "comment" | "new" | "system" | "message";
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  link?: string;
}

export interface SavedItem {
  id: number;
  itemId: number;
  type: "hostel" | "apartment";
  savedDate: string;
  item: Hostel | Apartment;
}

export interface Review {
  id: number;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
}

export interface SearchFilters {
  location?: string;
  priceMin?: number;
  priceMax?: number;
  rooms?: number;
  type?: "hostel" | "apartment" | "all";
  available?: boolean;
}
