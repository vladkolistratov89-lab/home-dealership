import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Property } from '../interfaces/property';
import { StateService } from '../services/state.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2>📋 Выбранные объекты</h2>
        <div class="d-flex align-items-center gap-3">
          <span class="badge bg-primary fs-6">{{cartCount}} объектов</span>
          <span class="fs-5 fw-bold text-success">Общая стоимость: {{cartTotal | currency:'RUB':'symbol':'1.0-0'}}</span>
        </div>
      </div>

      @if (cartItems.length === 0) {
        <div class="text-center py-5">
          <div class="mb-4">
            <span style="font-size: 4rem;">📋</span>
          </div>
          <h4>Нет выбранных объектов</h4>
          <p class="text-muted mb-4">Добавляйте объекты недвижимости для оформления заявки</p>
          <a routerLink="/properties" class="btn btn-primary">Перейти в каталог</a>
        </div>
      } @else {
        <!-- Список объектов -->
        <div class="row">
          <div class="col-lg-8">
            @for (property of cartItems; track property.id) {
              <div class="card mb-3 cart-item">
                <div class="card-body">
                  <div class="row align-items-center">
                    <div class="col-md-3">
                      <img [src]="property.images[0]" 
                           [alt]="property.title"
                           class="img-fluid rounded"
                           style="height: 120px; object-fit: cover;">
                    </div>
                    
                    <div class="col-md-5">
                      <h5 class="card-title">{{property.title}}</h5>
                      <p class="text-muted mb-1">
                        {{property.district}}, {{property.city}} • {{property.area}} м² • {{property.rooms}} комн.
                      </p>
                      <div class="d-flex gap-2 mb-2">
                        <span class="badge bg-primary">{{getPropertyTypeLabel(property.type)}}</span>
                        <span class="badge" [ngClass]="property.condition === 'new' ? 'bg-success' : 'bg-warning'">
                          {{property.condition === 'new' ? 'Новостройка' : 'Вторичка'}}
                        </span>
                      </div>
                    </div>
                    
                    <div class="col-md-2 text-center">
                      <h5 class="text-success">{{property.price | currency:'RUB':'symbol':'1.0-0'}}</h5>
                    </div>
                    
                    <div class="col-md-2 text-end">
                      <button class="btn btn-outline-danger btn-sm" 
                              (click)="removeFromCart(property.id)">
                        ❌ Удалить
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>
          
          <!-- Боковая панель итогов -->
          <div class="col-lg-4">
            <div class="card">
              <div class="card-body">
                <h5 class="card-title">Итоги</h5>
                
                <div class="mb-3">
                  <div class="d-flex justify-content-between mb-2">
                    <span>Количество объектов:</span>
                    <strong>{{cartCount}}</strong>
                  </div>
                  <div class="d-flex justify-content-between mb-2">
                    <span>Общая стоимость:</span>
                    <strong class="text-success">{{cartTotal | currency:'RUB':'symbol':'1.0-0'}}</strong>
                  </div>
                  <hr>
                  <div class="d-flex justify-content-between mb-3">
                    <span>Итого:</span>
                    <strong class="fs-5 text-success">{{cartTotal | currency:'RUB':'symbol':'1.0-0'}}</strong>
                  </div>
                </div>
                
                <div class="d-grid gap-2">
                  <button class="btn btn-success btn-lg" (click)="submitApplication()">
                    📨 Подать заявку
                  </button>
                  <button class="btn btn-outline-secondary" (click)="clearCart()">
                    🗑️ Очистить список
                  </button>
                  <a routerLink="/properties" class="btn btn-outline-primary">
                    ➕ Добавить еще объекты
                  </a>
                </div>
                
                <div class="mt-3 p-3 bg-light rounded">
                  <h6>ℹ️ Важная информация</h6>
                  <ul class="small mb-0">
                    <li>Заявка не является обязательством к покупке</li>
                    <li>С вами свяжется менеджер для уточнения деталей</li>
                    <li>Возможен trade-in и ипотека</li>
                    <li>Бесплатная юридическая проверка</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Дополнительные услуги -->
        <div class="row mt-4">
          <div class="col-12">
            <div class="card">
              <div class="card-body">
                <h5 class="card-title">💼 Дополнительные услуги</h5>
                <div class="row">
                  <div class="col-md-3">
                    <div class="form-check">
                      <input class="form-check-input" type="checkbox" id="mortgage">
                      <label class="form-check-label" for="mortgage">
                        🏦 Ипотека
                      </label>
                    </div>
                  </div>
                  <div class="col-md-3">
                    <div class="form-check">
                      <input class="form-check-input" type="checkbox" id="legal">
                      <label class="form-check-label" for="legal">
                        ⚖️ Юридическое сопровождение
                      </label>
                    </div>
                  </div>
                  <div class="col-md-3">
                    <div class="form-check">
                      <input class="form-check-input" type="checkbox" id="tradeIn">
                      <label class="form-check-label" for="tradeIn">
                        🔄 Trade-in
                      </label>
                    </div>
                  </div>
                  <div class="col-md-3">
                    <div class="form-check">
                      <input class="form-check-input" type="checkbox" id="valuation">
                      <label class="form-check-label" for="valuation">
                        📊 Оценка недвижимости
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styleUrls: ['./cart.scss']
})
export class Cart implements OnInit {
  cartItems: Property[] = [];
  cartCount = 0;
  cartTotal = 0;

  constructor(private stateService: StateService) {}

  ngOnInit(): void {
    this.stateService.cart$.subscribe(cart => {
      this.cartItems = cart;
      this.cartCount = cart.length;
      this.cartTotal = this.stateService.getCartTotal();
    });
  }

  removeFromCart(propertyId: number): void {
    this.stateService.removeFromCart(propertyId);
  }

  clearCart(): void {
    this.stateService.clearCart();
  }

  submitApplication(): void {
    if (this.cartItems.length === 0) return;
    
    const propertyNames = this.cartItems.map(property => property.title).join(', ');
    alert(`Заявка подана на объекты: ${propertyNames}\nОбщая стоимость: ${this.cartTotal} руб.\nС вами свяжется менеджер в ближайшее время!`);
    
    this.clearCart();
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