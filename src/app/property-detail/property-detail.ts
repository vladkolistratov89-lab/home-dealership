import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Property } from '../interfaces/property';
import { PropertyService } from '../services/property.service';
import { StateService } from '../services/state.service';

@Component({
  selector: 'app-property-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mt-4 fade-in" *ngIf="property">
      <!-- Хлебные крошки -->
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb">
          <li class="breadcrumb-item">
            <a routerLink="/" class="text-decoration-none">🏠 Главная</a>
          </li>
          <li class="breadcrumb-item">
            <a routerLink="/properties" class="text-decoration-none">🏠 Каталог</a>
          </li>
          <li class="breadcrumb-item active">{{property.title}}</li>
        </ol>
      </nav>

      <div class="row">
        <!-- Левая колонка - изображения -->
        <div class="col-lg-8">
          <!-- Основной слайдер -->
          <div class="card shadow-sm">
            <div class="card-body p-0">
              <div id="propertyImageSlider" class="carousel slide" data-bs-ride="carousel">
                <div class="carousel-inner">
                  <div class="carousel-item" 
                       [class.active]="i === currentSlideIndex"
                       *ngFor="let image of property.images; let i = index">
                    <img [src]="image" 
                         [alt]="property.title + ' - фото ' + (i + 1)"
                         class="d-block w-100 property-detail-image"
                         (error)="handleImageError($event, property)">
                  </div>
                </div>
                
                <!-- Элементы управления -->
                <button class="carousel-control-prev" type="button" 
                        data-bs-target="#propertyImageSlider" data-bs-slide="prev"
                        (click)="previousSlide()">
                  <span class="carousel-control-prev-icon"></span>
                  <span class="visually-hidden">Предыдущее</span>
                </button>
                <button class="carousel-control-next" type="button" 
                        data-bs-target="#propertyImageSlider" data-bs-slide="next"
                        (click)="nextSlide()">
                  <span class="carousel-control-next-icon"></span>
                  <span class="visually-hidden">Следующее</span>
                </button>
                
                <!-- Индикаторы -->
                <div class="carousel-indicators">
                  <button type="button" 
                          [class.active]="i === currentSlideIndex"
                          *ngFor="let image of property.images; let i = index"
                          data-bs-target="#propertyImageSlider" 
                          [attr.data-bs-slide-to]="i"
                          (click)="goToSlide(i)">
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Миниатюры -->
          <div class="row mt-3 g-2">
            <div class="col-3" *ngFor="let image of property.images; let i = index">
              <img [src]="image" 
                   [alt]="property.title"
                   class="img-thumbnail thumbnail cursor-pointer"
                   [class.active]="i === currentSlideIndex"
                   style="height: 80px; width: 100%; object-fit: cover;"
                   (click)="goToSlide(i)"
                   (error)="handleImageError($event, property)">
            </div>
          </div>

          <!-- Основная информация -->
          <div class="card mt-4 shadow-sm">
            <div class="card-body">
              <h1 class="card-title h3">{{property.title}}</h1>
              <div class="d-flex flex-wrap gap-2 mb-3">
                <span class="badge bg-primary">{{getPropertyTypeLabel(property.type)}}</span>
                <span class="badge bg-success" *ngIf="property.condition === 'new'">🆕 Новостройка</span>
                <span class="badge bg-warning" *ngIf="property.condition === 'secondary'">🏘️ Вторичка</span>
                <span class="badge bg-info">📍 {{property.district}}</span>
              </div>
              
              <div class="property-main-specs">
                <div class="row text-center">
                  <div class="col-md-3">
                    <div class="spec-item">
                      <div class="spec-value h5 text-primary">{{property.price | currency:'RUB':'symbol':'1.0-0'}}</div>
                      <div class="spec-label text-muted">Стоимость</div>
                    </div>
                  </div>
                  <div class="col-md-3">
                    <div class="spec-item">
                      <div class="spec-value h5 text-primary">{{property.area}} м²</div>
                      <div class="spec-label text-muted">Площадь</div>
                    </div>
                  </div>
                  <div class="col-md-3">
                    <div class="spec-item">
                      <div class="spec-value h5 text-primary">{{property.rooms}} комн.</div>
                      <div class="spec-label text-muted">Комнат</div>
                    </div>
                  </div>
                  <div class="col-md-3">
                    <div class="spec-item">
                      <div class="spec-value h5 text-primary" *ngIf="property.floor">{{property.floor}}/{{property.totalFloors}}</div>
                      <div class="spec-value h5 text-primary" *ngIf="!property.floor">-</div>
                      <div class="spec-label text-muted">Этаж</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <h5 class="mt-4">📝 Описание</h5>
              <p class="card-text">{{property.description}}</p>
            </div>
          </div>

          <!-- Особенности -->
          <div class="card mt-4 shadow-sm">
            <div class="card-body">
              <h5>⭐ Особенности объекта</h5>
              <div class="row">
                <div class="col-md-6" *ngFor="let feature of property.features">
                  <div class="d-flex align-items-center mb-2">
                    <span class="text-success me-2">✓</span>
                    <span>{{feature}}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Технические характеристики -->
          <div class="card mt-4 shadow-sm">
            <div class="card-body">
              <h5>🔧 Технические характеристики</h5>
              <div class="row">
                <div class="col-sm-6 mb-2">
                  <strong>Тип недвижимости:</strong> {{getPropertyTypeLabel(property.type)}}
                </div>
                <div class="col-sm-6 mb-2">
                  <strong>Адрес:</strong> {{property.address}}
                </div>
                <div class="col-sm-6 mb-2">
                  <strong>Район:</strong> {{property.district}}
                </div>
                <div class="col-sm-6 mb-2">
                  <strong>Город:</strong> {{property.city}}
                </div>
                <div class="col-sm-6 mb-2">
                  <strong>Площадь:</strong> {{property.area}} м²
                </div>
                <div class="col-sm-6 mb-2">
                  <strong>Комнат:</strong> {{property.rooms}}
                </div>
                <div class="col-sm-6 mb-2" *ngIf="property.floor">
                  <strong>Этаж:</strong> {{property.floor}} из {{property.totalFloors}}
                </div>
                <div class="col-sm-6 mb-2" *ngIf="property.yearBuilt">
                  <strong>Год постройки:</strong> {{property.yearBuilt}}
                </div>
                <div class="col-sm-6 mb-2">
                  <strong>Состояние:</strong> 
                  <span class="badge" [ngClass]="property.condition === 'new' ? 'bg-success' : 'bg-warning'">
                    {{property.condition === 'new' ? 'Новостройка' : 'Вторичка'}}
                  </span>
                </div>
                <div class="col-sm-6 mb-2">
                  <strong>Балкон/лоджия:</strong> {{property.hasBalcony ? 'Есть' : 'Нет'}}
                </div>
                <div class="col-sm-6 mb-2">
                  <strong>Парковка:</strong> {{property.hasParking ? 'Есть' : 'Нет'}}
                </div>
                <div class="col-sm-6 mb-2">
                  <strong>Лифт:</strong> {{property.hasElevator ? 'Есть' : 'Нет'}}
                </div>
              </div>
            </div>
          </div>

          <!-- Расположение -->
          <div class="card mt-4 shadow-sm">
            <div class="card-body">
              <h5>📍 Расположение</h5>
              <p class="mb-3"><strong>Адрес:</strong> {{property.address}}, {{property.district}}, {{property.city}}</p>
              <div class="map-placeholder bg-light text-center py-5 rounded">
                <span style="font-size: 2rem;">🗺️</span>
                <p class="mt-2 mb-0">Карта будет здесь</p>
                <small class="text-muted">Показать на карте: {{property.address}}</small>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Правая колонка - цена и контакты -->
        <div class="col-lg-4">
          <div class="card shadow-lg sticky-sidebar">
            <div class="card-body text-center">
              <h2 class="price-tag mb-3">{{property.price | currency:'RUB':'symbol':'1.0-0'}}</h2>
              
              <!-- Быстрый просмотр характеристик -->
              <div class="quick-specs text-start mb-4">
                <div class="d-flex justify-content-between border-bottom py-2">
                  <span>Площадь:</span>
                  <strong>{{property.area}} м²</strong>
                </div>
                <div class="d-flex justify-content-between border-bottom py-2">
                  <span>Комнат:</span>
                  <strong>{{property.rooms}}</strong>
                </div>
                <div class="d-flex justify-content-between border-bottom py-2" *ngIf="property.floor">
                  <span>Этаж:</span>
                  <strong>{{property.floor}}/{{property.totalFloors}}</strong>
                </div>
                <div class="d-flex justify-content-between py-2">
                  <span>Тип:</span>
                  <strong>{{getPropertyTypeLabel(property.type)}}</strong>
                </div>
              </div>
              
              <!-- Кнопки действий -->
              <div class="d-grid gap-2">
                <button class="btn btn-success btn-lg" (click)="scheduleViewing()">
                  🕐 Запись на просмотр
                </button>
                <button class="btn btn-primary" (click)="contactAgent()">
                  📞 Связаться с агентом
                </button>
                <div class="btn-group">
                  <button class="btn btn-outline-primary" 
                          (click)="addToCompare(property)"
                          [disabled]="isInCompare(property.id)">
                    {{isInCompare(property.id) ? '✅ В сравнении' : '🔄 Сравнить'}}
                  </button>
                  <button class="btn" 
                          [class.btn-danger]="isInFavorites(property.id)"
                          [class.btn-outline-danger]="!isInFavorites(property.id)"
                          (click)="toggleFavorite(property)">
                    {{isInFavorites(property.id) ? '❤️' : '🤍'}}
                  </button>
                  <button class="btn btn-success" 
                          (click)="addToCart(property)"
                          [disabled]="isInCart(property.id)">
                    {{isInCart(property.id) ? '✅' : '📋'}}
                  </button>
                </div>
              </div>
              
              <!-- Контактная информация агента -->
              <div class="mt-4 p-3 bg-light rounded">
                <h6>👨‍💼 Агент по недвижимости</h6>
                <div class="d-flex align-items-center mb-3">
                  <img [src]="property.agent.photo || 'https://via.placeholder.com/50x50/667eea/ffffff?text=А'" 
                       class="rounded-circle me-3"
                       style="width: 50px; height: 50px; object-fit: cover;"
                       alt="Агент">
                  <div class="text-start">
                    <strong class="d-block">{{property.agent.name}}</strong>
                    <small class="text-muted">Специалист по недвижимости</small>
                  </div>
                </div>
                <div class="text-start">
                  <p class="mb-1"><strong>📞 Телефон:</strong> {{property.agent.phone}}</p>
                  <p class="mb-0"><strong>📧 Email:</strong> {{property.agent.email}}</p>
                </div>
              </div>

              <!-- Дополнительная информация -->
              <div class="mt-3 p-3 bg-info text-white rounded">
                <h6>ℹ️ Услуги</h6>
                <ul class="small mb-0 text-start">
                  <li>Ипотека от 4.8%</li>
                  <li>Юридическое сопровождение</li>
                  <li>Trade-in недвижимости</li>
                  <li>Рассрочка от застройщика</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Похожие объекты -->
      <div class="row mt-5" *ngIf="similarProperties.length > 0">
        <div class="col-12">
          <h4 class="mb-4">🏠 Похожие объекты</h4>
          <div class="row">
            <div class="col-xl-3 col-lg-4 col-md-6 mb-4" *ngFor="let similarProperty of similarProperties">
              <div class="card property-card h-100">
                <img [src]="similarProperty.images[0]" 
                     [alt]="similarProperty.title"
                     class="card-img-top"
                     style="height: 150px; object-fit: cover;"
                     (error)="handleImageError($event, similarProperty)">
                <div class="card-body d-flex flex-column">
                  <h6 class="card-title">{{similarProperty.title}}</h6>
                  <p class="card-text text-muted small">
                    {{similarProperty.district}} • {{similarProperty.area}} м²
                  </p>
                  <p class="card-text price-tag small mt-auto">
                    {{similarProperty.price | currency:'RUB':'symbol':'1.0-0'}}
                  </p>
                  <a [routerLink]="['/property', similarProperty.id]" class="btn btn-outline-primary btn-sm mt-auto">
                    Подробнее
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Загрузка -->
    <div class="container mt-4 text-center py-5" *ngIf="!property">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Загрузка...</span>
      </div>
      <p class="mt-2 text-muted">Загружаем информацию об объекте...</p>
    </div>

    <!-- Не найдено -->
    <div class="container mt-4 text-center py-5" *ngIf="property === null">
      <h4>😕 Объект не найден</h4>
      <p class="text-muted mb-4">Запрошенный объект не существует или был удален</p>
      <a routerLink="/properties" class="btn btn-primary">Вернуться в каталог</a>
    </div>
  `,
  styleUrls: ['./property-detail.scss']
})
export class PropertyDetail implements OnInit {
  property: Property | undefined | null;
  similarProperties: Property[] = [];
  currentSlideIndex = 0;

  constructor(
    private route: ActivatedRoute,
    private propertyService: PropertyService,
    private stateService: StateService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadProperty(id);
  }

  loadProperty(id: number): void {
    setTimeout(() => {
      this.property = this.propertyService.getPropertyById(id);
      if (this.property) {
        this.loadSimilarProperties();
      } else {
        this.property = null;
      }
    }, 800);
  }

  loadSimilarProperties(): void {
    if (!this.property) return;
    
    const allProperties = this.propertyService.getProperties();
    this.similarProperties = allProperties
      .filter(prop => prop.id !== this.property!.id && prop.type === this.property!.type)
      .slice(0, 4);
  }

  // Управление слайдером
  goToSlide(index: number): void {
    this.currentSlideIndex = index;
  }

  nextSlide(): void {
    if (!this.property) return;
    this.currentSlideIndex = (this.currentSlideIndex + 1) % this.property.images.length;
  }

  previousSlide(): void {
    if (!this.property) return;
    this.currentSlideIndex = this.currentSlideIndex === 0 
      ? this.property.images.length - 1 
      : this.currentSlideIndex - 1;
  }

  // Действия
  scheduleViewing(): void {
    if (!this.property) return;
    alert(`Запись на просмотр: ${this.property.title}\nС вами свяжется ${this.property.agent.name} по телефону ${this.property.agent.phone}`);
  }

  contactAgent(): void {
    if (!this.property) return;
    alert(`Контакт агента:\n${this.property.agent.name}\nТелефон: ${this.property.agent.phone}\nEmail: ${this.property.agent.email}`);
  }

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

  getPropertyTypeLabel(type: string): string {
    const types: {[key: string]: string} = {
      'apartment': 'Квартира',
      'house': 'Дом',
      'commercial': 'Коммерческая',
      'land': 'Участок'
    };
    return types[type] || type;
  }

  handleImageError(event: any, property: Property): void {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
    const color = colors[property.title.length % colors.length];
    event.target.src = `https://via.placeholder.com/300x200/${color.replace('#', '')}/ffffff?text=Недвижимость`;
  }
}