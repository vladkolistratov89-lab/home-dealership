export interface Property {
  id: number;
  title: string;
  type: 'apartment' | 'house' | 'commercial' | 'land'; // тип недвижимости
  price: number;
  area: number; // площадь
  rooms: number; // количество комнат
  floor?: number; // этаж (для квартир)
  totalFloors?: number; // всего этажей
  address: string;
  city: string;
  district: string; // район
  description: string;
  images: string[];
  features: string[];
  yearBuilt?: number; // год постройки
  condition: 'new' | 'secondary'; // новостройка или вторичка
  hasBalcony: boolean;
  hasParking: boolean;
  hasElevator: boolean;
  isFavorite: boolean;
  agent: {
    name: string;
    phone: string;
    email: string;
    photo?: string;
  };
}