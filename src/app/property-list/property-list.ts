import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Property } from '../interfaces/property';
import { PropertyService } from '../services/property.service';
import { StateService } from '../services/state.service';

@Component({
  selector: 'app-property-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container mt-4 fade-in">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2>🏠 Каталог недвижимости</h2>
        <div class="d-flex gap-2 align-items-center">
          <span class="text-muted small">Найдено: {{filteredProperties.length}} объектов</span>
          <div class="btn-group">
            <button class="btn btn-outline-primary btn-sm" 
                    (click)="viewMode = 'grid'"
                    [class.active]="viewMode === 'grid'">
              🔲
            </button>
            <button class="btn btn-outline-primary btn-sm" 
                    (click)="viewMode = 'list'"
                    [class.active]="viewMode === 'list'">
              🔳
            </button>
          </div>
        </div>
      </div>
      
      <!-- Фильтры -->
      <div class="card mb-4 filter-card">
        <div class="card-body">
          <h5 class="card-title">🔍 Фильтры и поиск</h5>
          <div class="row g-3">
            <!-- Поиск -->
            <div class="col-md-4">
              <label class="form-label">Поиск</label>
              <input type="text" class="form-control" placeholder="Район, адрес, метро..." 
                     [(ngModel)]="filters.search"
                     (input)="applyFilters()">
            </div>
            
            <!-- Тип недвижимости -->
            <div class="col-md-3">
              <label class="form-label">Тип недвижимости</label>
              <select class="form-select" [(ngModel)]="filters.type" (change)="applyFilters()">
                <option value="">Все типы</option>
                <option value="apartment">Квартиры</option>
                <option value="house">Дома</option>
                <option value="commercial">Коммерческая</option>
                <option value="land">Участки</option>
              </select>
            </div>
            
            <!-- Цена -->
            <div class="col-md-2">
              <label class="form-label">Мин. цена</label>
              <input type="number" class="form-control" placeholder="0" 
                     [(ngModel)]="filters.minPrice"
                     (change)="applyFilters()">
            </div>
            
            <div class="col-md-2">
              <label class="form-label">Макс. цена</label>
              <input type="number" class="form-control" placeholder="100000000" 
                     [(ngModel)]="filters.maxPrice"
                     (change)="applyFilters()">
            </div>
            
            <!-- Комнаты -->
            <div class="col-md-2">
              <label class="form-label">Комнат</label>
              <select class="form-select" [(ngModel)]="filters.rooms" (change)="applyFilters()">
                <option value="">Любое</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4+</option>
              </select>
            </div>
            
            <!-- Площадь -->
            <div class="col-md-2">
              <label class="form-label">Площадь от</label>
              <input type="number" class="form-control" placeholder="0 м²" 
                     [(ngModel)]="filters.minArea"
                     (change)="applyFilters()">
            </div>
            
            <!-- Состояние -->
            <div class="col-md-2">
              <label class="form-label">Состояние</label>
              <select class="form-select" [(ngModel)]="filters.condition" (change)="applyFilters()">
                <option value="">Любое</option>
                <option value="new">Новостройка</option>
                <option value="secondary">Вторичка</option>
              </select>
            </div>
            
            <!-- Сортировка -->
            <div class="col-md-3">
              <label class="form-label">Сортировка</label>
              <select class="form-select" [(ngModel)]="filters.sortBy" (change)="applyFilters()">
                <option value="">По умолчанию</option>
                <option value="price_asc">Цена (по возрастанию)</option>
                <option value="price_desc">Цена (по убыванию)</option>
                <option value="area_desc">Площадь (по убыванию)</option>
                <option value="area_asc">Площадь (по возрастанию)</option>
              </select>
            </div>
            
            <!-- Кнопки -->
            <div class="col-md-12">
              <div class="d-flex gap-2 flex-wrap align-items-center">
                <!-- Быстрые фильтры -->
                <div class="d-flex gap-2 flex-wrap">
                  <button class="btn btn-outline-primary btn-sm" (click)="setBudgetFilter(10000000)">
                    💰 До 10 млн
                  </button>
                  <button class="btn btn-outline-primary btn-sm" (click)="setNewPropertiesFilter()">
                    🆕 Новостройки
                  </button>
                  <button class="btn btn-outline-primary btn-sm" (click)="setOneRoomFilter()">
                    🛏️ 1-комнатные
                  </button>
                  <button class="btn btn-outline-primary btn-sm" (click)="setCenterFilter()">
                    📍 Центр
                  </button>
                </div>
                
                <!-- Основные кнопки -->
                <div class="d-flex gap-2 ms-auto">
                  <button class="btn btn-outline-secondary btn-sm" (click)="resetFilters()">
                    🔄 Сбросить
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Список недвижимости - Grid View -->
      <div class="row" *ngIf="filteredProperties.length > 0 && viewMode === 'grid'">
        <div class="col-xl-4 col-lg-6 col-md-6 mb-4" *ngFor="let property of filteredProperties">
          <div class="card property-card h-100">
            <div class="card-img-container position-relative">
              <img [src]="property.images[0]" 
                   [alt]="property.title"
                   class="card-img-top"
                   style="height: 200px; object-fit: cover;"
                   (error)="handleImageError($event, property)">
              <div class="card-badges position-absolute top-0 start-0 p-2">
                <span class="badge bg-success">{{getPropertyTypeLabel(property.type)}}</span>
                <span class="badge bg-warning" *ngIf="property.condition === 'new'">Новостройка</span>
              </div>
              <div class="card-actions position-absolute top-0 end-0 p-2">
                <button class="btn btn-sm btn-light me-1" 
                        (click)="toggleFavorite(property); $event.stopPropagation()"
                        [class.btn-danger]="isInFavorites(property.id)"
                        [class.btn-outline-danger]="!isInFavorites(property.id)">
                  {{isInFavorites(property.id) ? '❤️' : '🤍'}}
                </button>
                <button class="btn btn-sm btn-light" 
                        (click)="addToCompare(property); $event.stopPropagation()"
                        [disabled]="isInCompare(property.id)">
                  {{isInCompare(property.id) ? '✅' : '🔄'}}
                </button>
              </div>
            </div>
            
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">{{property.title}}</h5>
              <p class="card-text text-muted small">
                📍 {{property.district}}, {{property.city}}
              </p>
              
              <div class="property-specs mb-3">
                <div class="row text-center">
                  <div class="col-4">
                    <small class="text-muted">Площадь</small>
                    <div class="fw-bold">{{property.area}} м²</div>
                  </div>
                  <div class="col-4">
                    <small class="text-muted">Комнат</small>
                    <div class="fw-bold">{{property.rooms}}</div>
                  </div>
                  <div class="col-4">
                    <small class="text-muted">Этаж</small>
                    <div class="fw-bold" *ngIf="property.floor">{{property.floor}}/{{property.totalFloors}}</div>
                    <div class="fw-bold" *ngIf="!property.floor">-</div>
                  </div>
                </div>
              </div>
              
              <p class="card-text price-tag mt-auto mb-3">{{property.price | currency:'RUB':'symbol':'1.0-0'}}</p>
              
              <div class="property-features mb-3">
                <div class="d-flex flex-wrap gap-1">
                  <span class="badge bg-light text-dark small" 
                        *ngFor="let feature of property.features.slice(0, 2)">
                    ✓ {{feature}}
                  </span>
                  <span class="badge bg-light text-dark small" 
                        *ngIf="property.features.length > 2">
                    +{{property.features.length - 2}}
                  </span>
                </div>
              </div>
              
              <div class="mt-auto">
                <div class="btn-group w-100">
                  <a [routerLink]="['/property', property.id]" class="btn btn-primary">
                    👀 Подробнее
                  </a>
                  <button class="btn btn-outline-success"
                          (click)="scheduleViewing(property)">
                    🕐 На просмотр
                  </button>
                </div>
                
                <!-- Кнопки действий -->
                <div class="card-actions mt-2">
                  <div class="btn-group w-100">
                    <button class="btn btn-outline-primary btn-sm" 
                            (click)="addToCompare(property)"
                            [disabled]="isInCompare(property.id)">
                      {{isInCompare(property.id) ? '✅' : '🔄'}}
                    </button>
                    <button class="btn btn-sm" 
                            [class.btn-danger]="isInFavorites(property.id)"
                            [class.btn-outline-danger]="!isInFavorites(property.id)"
                            (click)="toggleFavorite(property)">
                      {{isInFavorites(property.id) ? '❤️' : '🤍'}}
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
          </div>
        </div>
      </div>

      <!-- Если ничего не найдено -->
      <div class="text-center py-5" *ngIf="filteredProperties.length === 0 && properties.length > 0">
        <div class="fade-in">
          <div class="mb-4">
            <span style="font-size: 4rem;">🔍</span>
          </div>
          <h4>😕 Объекты не найдены</h4>
          <p class="text-muted mb-4">Попробуйте изменить параметры фильтрации</p>
          <button class="btn btn-primary" (click)="resetFilters()">
            🔄 Сбросить фильтры
          </button>
        </div>
      </div>

      <!-- Загрузка -->
      <div class="text-center py-5" *ngIf="properties.length === 0">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Загрузка...</span>
        </div>
        <p class="mt-2 text-muted">Загружаем каталог...</p>
      </div>
    </div>
  `,
  styleUrls: ['./property-list.scss']
})
export class PropertyList implements OnInit {
  properties: Property[] = [];
  filteredProperties: Property[] = [];
  viewMode: 'grid' | 'list' = 'grid';
  
  filters = {
    search: '',
    type: '',
    minPrice: null as number | null,
    maxPrice: null as number | null,
    rooms: '',
    minArea: null as number | null,
    condition: '',
    sortBy: ''
  };

  constructor(
    private propertyService: PropertyService,
    private stateService: StateService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Загрузка свойств из query params
    this.route.queryParams.subscribe(params => {
      if (params['type']) {
        this.filters.type = params['type'];
      }
    });

    // Имитация загрузки данных
    setTimeout(() => {
      this.properties = this.propertyService.getProperties();
      this.applyFilters();
      this.stateService.loadFromLocalStorage();
    }, 500);
  }

  applyFilters(): void {
    let filtered = this.properties;

    // Поиск
    if (this.filters.search) {
      const search = this.filters.search.toLowerCase();
      filtered = filtered.filter(property => 
        property.title.toLowerCase().includes(search) ||
        property.address.toLowerCase().includes(search) ||
        property.district.toLowerCase().includes(search) ||
        property.description.toLowerCase().includes(search)
      );
    }

    // Тип недвижимости
    if (this.filters.type) {
      filtered = filtered.filter(property => property.type === this.filters.type);
    }

    // Цена
    if (this.filters.minPrice) {
      filtered = filtered.filter(property => property.price >= this.filters.minPrice!);
    }
    if (this.filters.maxPrice) {
      filtered = filtered.filter(property => property.price <= this.filters.maxPrice!);
    }

    // Комнаты
    if (this.filters.rooms) {
      const rooms = parseInt(this.filters.rooms);
      if (this.filters.rooms === '4') {
        filtered = filtered.filter(property => property.rooms >= 4);
      } else {
        filtered = filtered.filter(property => property.rooms === rooms);
      }
    }

    // Площадь
    if (this.filters.minArea) {
      filtered = filtered.filter(property => property.area >= this.filters.minArea!);
    }

    // Состояние
    if (this.filters.condition) {
      filtered = filtered.filter(property => property.condition === this.filters.condition);
    }

    // Сортировка
    filtered = this.sortProperties(filtered);
    
    this.filteredProperties = filtered;
  }

  sortProperties(properties: Property[]): Property[] {
    switch (this.filters.sortBy) {
      case 'price_asc':
        return [...properties].sort((a, b) => a.price - b.price);
      case 'price_desc':
        return [...properties].sort((a, b) => b.price - a.price);
      case 'area_desc':
        return [...properties].sort((a, b) => b.area - a.area);
      case 'area_asc':
        return [...properties].sort((a, b) => a.area - b.area);
      default:
        return properties;
    }
  }

  resetFilters(): void {
    this.filters = {
      search: '',
      type: '',
      minPrice: null,
      maxPrice: null,
      rooms: '',
      minArea: null,
      condition: '',
      sortBy: ''
    };
    this.filteredProperties = this.properties;
  }

  // Быстрые фильтры
  setBudgetFilter(maxPrice: number): void {
    this.filters.maxPrice = maxPrice;
    this.applyFilters();
  }

  setNewPropertiesFilter(): void {
    this.filters.condition = 'new';
    this.applyFilters();
  }

  setOneRoomFilter(): void {
    this.filters.rooms = '1';
    this.applyFilters();
  }

  setCenterFilter(): void {
    this.filters.search = 'центр';
    this.applyFilters();
  }

  // Функционал избранного и сравнения
  toggleFavorite(property: Property): void {
    if (this.isInFavorites(property.id)) {
      this.stateService.removeFromFavorites(property.id);
    } else {
      this.stateService.addToFavorites(property);
    }
  }

  addToCompare(property: Property): void {
    this.stateService.addToCompare(property);
  }

  addToCart(property: Property): void {
    this.stateService.addToCart(property);
  }

  isInFavorites(propertyId: number): boolean {
    return this.stateService.isInFavorites(propertyId);
  }

  isInCompare(propertyId: number): boolean {
    return this.stateService.isInCompare(propertyId);
  }

  isInCart(propertyId: number): boolean {
    return this.stateService.isInCart(propertyId);
  }

  // Дополнительные функции
  scheduleViewing(property: Property): void {
    alert(`Запись на просмотр: ${property.title}\nС вами свяжется ${property.agent.name} по телефону ${property.agent.phone}`);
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

  // Обработка ошибок изображений
  handleImageError(event: any, property: Property): void {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
    const color = colors[property.title.length % colors.length];
    event.target.src = `https://via.placeholder.com/300x200/${color.replace('#', '')}/ffffff?text=Недвижимость`;
  }
}