import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Property } from '../interfaces/property';
import { StateService } from '../services/state.service';

@Component({
  selector: 'app-compare',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2>🔄 Сравнение объектов</h2>
        <div>
          <span class="badge bg-primary me-2">{{compareCount}} / 4</span>
          <button class="btn btn-outline-danger btn-sm" 
                  (click)="clearCompare()" 
                  [disabled]="compareCount === 0">
            🗑️ Очистить
          </button>
        </div>
      </div>

      @if (compareCount === 0) {
        <div class="text-center py-5">
          <div class="mb-4">
            <span style="font-size: 4rem;">🔍</span>
          </div>
          <h4>Нет объектов для сравнения</h4>
          <p class="text-muted mb-4">Добавьте объекты из каталога для сравнения</p>
          <a routerLink="/properties" class="btn btn-primary">Перейти в каталог</a>
        </div>
      } @else {
        <div class="table-responsive">
          <table class="table table-bordered table-hover">
            <thead class="table-dark">
              <tr>
                <th style="width: 200px">Характеристика</th>
                @for (property of compareProperties; track property.id) {
                  <th style="width: 250px; position: relative">
                    <button class="btn btn-sm btn-outline-danger position-absolute top-0 end-0 m-1" 
                            (click)="removeFromCompare(property.id)">
                      ❌
                    </button>
                    <div class="text-center">
                      <h5>{{property.title}}</h5>
                      <img [src]="property.images[0]" 
                           [alt]="property.title"
                           class="img-fluid mb-2"
                           style="height: 100px; object-fit: cover;">
                      <p class="price-tag mb-1">{{property.price | currency:'RUB':'symbol':'1.0-0'}}</p>
                      <div class="btn-group btn-group-sm">
                        <a [routerLink]="['/property', property.id]" class="btn btn-outline-primary">
                          Подробнее
                        </a>
                        <button class="btn" 
                                [class.btn-success]="isInFavorites(property.id)"
                                [class.btn-outline-success]="!isInFavorites(property.id)"
                                (click)="toggleFavorite(property)">
                          {{isInFavorites(property.id) ? '❤️' : '🤍'}}
                        </button>
                      </div>
                    </div>
                  </th>
                }
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Тип недвижимости</strong></td>
                @for (property of compareProperties; track property.id) {
                  <td class="text-center">{{getPropertyTypeLabel(property.type)}}</td>
                }
              </tr>
              <tr>
                <td><strong>Площадь</strong></td>
                @for (property of compareProperties; track property.id) {
                  <td class="text-center">{{property.area}} м²</td>
                }
              </tr>
              <tr>
                <td><strong>Комнат</strong></td>
                @for (property of compareProperties; track property.id) {
                  <td class="text-center">{{property.rooms}}</td>
                }
              </tr>
              <tr>
                <td><strong>Этаж</strong></td>
                @for (property of compareProperties; track property.id) {
                  <td class="text-center">{{property.floor ? property.floor + '/' + property.totalFloors : '-'}}</td>
                }
              </tr>
              <tr>
                <td><strong>Район</strong></td>
                @for (property of compareProperties; track property.id) {
                  <td class="text-center">{{property.district}}</td>
                }
              </tr>
              <tr>
                <td><strong>Состояние</strong></td>
                @for (property of compareProperties; track property.id) {
                  <td class="text-center">
                    <span class="badge" [ngClass]="property.condition === 'new' ? 'bg-success' : 'bg-warning'">
                      {{property.condition === 'new' ? 'Новостройка' : 'Вторичка'}}
                    </span>
                  </td>
                }
              </tr>
              <tr>
                <td><strong>Особенности</strong></td>
                @for (property of compareProperties; track property.id) {
                  <td>
                    <ul class="list-unstyled small">
                      @for (feature of property.features.slice(0, 3); track feature) {
                        <li>✓ {{feature}}</li>
                      }
                    </ul>
                  </td>
                }
              </tr>
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
  styleUrls: ['./compare.scss']
})
export class Compare implements OnInit {
  compareProperties: Property[] = [];
  compareCount = 0;

  constructor(
    private stateService: StateService
  ) {}

  ngOnInit(): void {
    this.stateService.compareList$.subscribe(properties => {
      this.compareProperties = properties;
      this.compareCount = properties.length;
    });
  }

  removeFromCompare(propertyId: number): void {
    this.stateService.removeFromCompare(propertyId);
  }

  clearCompare(): void {
    this.stateService.clearCompare();
  }

  toggleFavorite(property: Property): void {
    if (this.isInFavorites(property.id)) {
      this.stateService.removeFromFavorites(property.id);
    } else {
      this.stateService.addToFavorites(property);
    }
  }

  isInFavorites(propertyId: number): boolean {
    return this.stateService.isInFavorites(propertyId);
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