import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Property } from '../interfaces/property';
import { StateService } from '../services/state.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mt-4">
      <h2 class="mb-4">❤️ Избранные объекты</h2>

      @if (favorites.length === 0) {
        <div class="text-center py-5">
          <div class="mb-4">
            <span style="font-size: 4rem;">💔</span>
          </div>
          <h4>Нет избранных объектов</h4>
          <p class="text-muted mb-4">Добавляйте объекты в избранное, чтобы не потерять</p>
          <a routerLink="/properties" class="btn btn-primary">Перейти в каталог</a>
        </div>
      } @else {
        <div class="row">
          @for (property of favorites; track property.id) {
            <div class="col-xl-4 col-lg-6 col-md-6 mb-4">
              <div class="card property-card h-100">
                <img [src]="property.images[0]" 
                     [alt]="property.title"
                     class="card-img-top"
                     style="height: 200px; object-fit: cover;">
                
                <div class="card-body d-flex flex-column">
                  <div class="d-flex justify-content-between align-items-start mb-2">
                    <h5 class="card-title">{{property.title}}</h5>
                    <button class="btn btn-outline-danger btn-sm" 
                            (click)="removeFromFavorites(property.id)">
                      ❌
                    </button>
                  </div>
                  
                  <p class="card-text text-muted small">
                    📍 {{property.district}}, {{property.city}}<br>
                    📏 {{property.area}} м² • 🛏️ {{property.rooms}} комн.
                  </p>
                  <p class="card-text price-tag mt-auto">{{property.price | currency:'RUB':'symbol':'1.0-0'}}</p>
                  
                  <div class="mb-2">
                    <span class="badge bg-primary">{{getPropertyTypeLabel(property.type)}}</span>
                    <span class="badge" [ngClass]="property.condition === 'new' ? 'bg-success' : 'bg-warning'">
                      {{property.condition === 'new' ? 'Новостройка' : 'Вторичка'}}
                    </span>
                  </div>
                  
                  <div class="btn-group w-100">
                    <a [routerLink]="['/property', property.id]" class="btn btn-primary btn-sm">
                      Подробнее
                    </a>
                    <button class="btn btn-outline-primary btn-sm" 
                            (click)="addToCompare(property)"
                            [disabled]="isInCompare(property.id)">
                      {{isInCompare(property.id) ? '✅' : '🔄'}}
                    </button>
                    <button class="btn btn-success btn-sm" 
                            (click)="addToCart(property)"
                            [disabled]="isInCart(property.id)">
                      {{isInCart(property.id) ? '✅' : '📋'}}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `
})
export class Favorites implements OnInit {
  favorites: Property[] = [];

  constructor(private stateService: StateService) {}

  ngOnInit(): void {
    this.stateService.favorites$.subscribe(favorites => {
      this.favorites = favorites;
    });
  }

  removeFromFavorites(propertyId: number): void {
    this.stateService.removeFromFavorites(propertyId);
  }

  addToCompare(property: Property): void {
    this.stateService.addToCompare(property);
  }

  addToCart(property: Property): void {
    this.stateService.addToCart(property);
  }

  isInCompare(propertyId: number): boolean {
    return this.stateService.isInCompare(propertyId);
  }

  isInCart(propertyId: number): boolean {
    return this.stateService.isInCart(propertyId);
  }

  getPropertyTypeLabel(type: string): string {
    const types: {[key: string]: string} = {
      'apartment': 'Квартира',
      'house': 'Дом',
      'commercial': 'Коммерческая',
      'land': 'Участок'
    };
    return types[type] || type;
  }
}