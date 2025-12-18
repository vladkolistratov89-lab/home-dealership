import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Property } from '../interfaces/property';

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private favorites = new BehaviorSubject<Property[]>([]);
  private compareList = new BehaviorSubject<Property[]>([]);
  private cart = new BehaviorSubject<Property[]>([]);

  favorites$ = this.favorites.asObservable();
  compareList$ = this.compareList.asObservable();
  cart$ = this.cart.asObservable();

  // ИЗБРАННОЕ
  addToFavorites(property: Property): void {
    const current = this.favorites.value;
    if (!current.find(p => p.id === property.id)) {
      this.favorites.next([...current, property]);
      this.saveToLocalStorage('favorites', this.favorites.value);
    }
  }

  removeFromFavorites(propertyId: number): void {
    const current = this.favorites.value;
    this.favorites.next(current.filter(p => p.id !== propertyId));
    this.saveToLocalStorage('favorites', this.favorites.value);
  }

  isInFavorites(propertyId: number): boolean {
    return this.favorites.value.some(p => p.id === propertyId);
  }

  // СРАВНЕНИЕ
  addToCompare(property: Property): void {
    const current = this.compareList.value;
    if (current.length >= 4) {
      alert('Можно сравнивать не более 4 объектов');
      return;
    }
    if (!current.find(p => p.id === property.id)) {
      this.compareList.next([...current, property]);
      this.saveToLocalStorage('compare', this.compareList.value);
    }
  }

  removeFromCompare(propertyId: number): void {
    const current = this.compareList.value;
    this.compareList.next(current.filter(p => p.id !== propertyId));
    this.saveToLocalStorage('compare', this.compareList.value);
  }

  isInCompare(propertyId: number): boolean {
    return this.compareList.value.some(p => p.id === propertyId);
  }

  clearCompare(): void {
    this.compareList.next([]);
    this.saveToLocalStorage('compare', []);
  }

  // КОРЗИНА (теперь это "Выбранные объекты")
  addToCart(property: Property): void {
    const current = this.cart.value;
    if (!current.find(p => p.id === property.id)) {
      this.cart.next([...current, property]);
      this.saveToLocalStorage('cart', this.cart.value);
    }
  }

  removeFromCart(propertyId: number): void {
    const current = this.cart.value;
    this.cart.next(current.filter(p => p.id !== propertyId));
    this.saveToLocalStorage('cart', this.cart.value);
  }

  isInCart(propertyId: number): boolean {
    return this.cart.value.some(p => p.id === propertyId);
  }

  clearCart(): void {
    this.cart.next([]);
    this.saveToLocalStorage('cart', []);
  }

  getCartTotal(): number {
    return this.cart.value.reduce((total, property) => total + property.price, 0);
  }

  getCartCount(): number {
    return this.cart.value.length;
  }

  // Восстановление из LocalStorage
  loadFromLocalStorage(): void {
    const favorites = localStorage.getItem('dom_favorites');
    const compare = localStorage.getItem('dom_compare');
    const cart = localStorage.getItem('dom_cart');

    if (favorites) {
      this.favorites.next(JSON.parse(favorites));
    }
    if (compare) {
      this.compareList.next(JSON.parse(compare));
    }
    if (cart) {
      this.cart.next(JSON.parse(cart));
    }
  }

  private saveToLocalStorage(key: string, data: any): void {
    localStorage.setItem(`dom_${key}`, JSON.stringify(data));
  }
}