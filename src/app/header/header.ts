import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { StateService } from '../services/state.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark">
  <div class="container">
    <a class="navbar-brand" routerLink="/">
      <span class="brand-icon"></span>
      <span class="brand-text">ДОМ</span>
      <small class="brand-subtitle"> Агентство недвижимости</small>
    </a>
        
        <button class="navbar-toggler" type="button" 
                data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="navbarNav">
          <div class="navbar-nav me-auto">
            <a class="nav-link" routerLink="/" routerLinkActive="active" 
               [routerLinkActiveOptions]="{exact: true}">Главная</a>
            <a class="nav-link" routerLink="/properties" routerLinkActive="active">Каталог</a>
            <a class="nav-link" routerLink="/services" routerLinkActive="active">Услуги</a>
            <a class="nav-link" routerLink="/about" routerLinkActive="active">О компании</a>
            <a class="nav-link" routerLink="/contact" routerLinkActive="active">Контакты</a>
          </div>
          
          <div class="navbar-nav">
            <!-- Поиск -->
            <div class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" role="button" 
                 data-bs-toggle="dropdown" aria-expanded="false">
                🔍 Поиск
              </a>
              <div class="dropdown-menu dropdown-menu-end p-3" style="min-width: 300px;">
                <div class="input-group">
                  <input type="text" class="form-control" placeholder="Район, адрес, метро..."
                         #searchInput
                         (keyup.enter)="search(searchInput.value)">
                  <button class="btn btn-primary" (click)="search(searchInput.value)">
                    Найти
                  </button>
                </div>
              </div>
            </div>
            
            <!-- Избранное -->
            <a class="nav-link position-relative" 
               routerLink="/favorites" 
               routerLinkActive="active">
              ❤️ Избранное
              @if (favoritesCount > 0) {
                <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {{favoritesCount}}
                </span>
              }
            </a>
            
            <!-- Сравнение -->
            <a class="nav-link position-relative" 
               routerLink="/compare" 
               routerLinkActive="active">
              🔄 Сравнение
              @if (compareCount > 0) {
                <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning">
                  {{compareCount}}
                </span>
              }
            </a>
            
            <!-- Выбранные объекты -->
            <a class="nav-link position-relative" 
               routerLink="/cart" 
               routerLinkActive="active">
              📋 Выбранные
              @if (cartCount > 0) {
                <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
                  {{cartCount}}
                </span>
              }
            </a>
          </div>
        </div>
      </div>
    </nav>
  `
})
export class Header implements OnInit {
  favoritesCount = 0;
  compareCount = 0;
  cartCount = 0;

  constructor(private stateService: StateService) {}

  ngOnInit(): void {
    this.stateService.favorites$.subscribe(favorites => {
      this.favoritesCount = favorites.length;
    });

    this.stateService.compareList$.subscribe(compare => {
      this.compareCount = compare.length;
    });

    this.stateService.cart$.subscribe(cart => {
      this.cartCount = cart.length;
    });

    this.stateService.loadFromLocalStorage();
  }

  search(query: string): void {
    if (query.trim()) {
      // В реальном приложении здесь будет переход на страницу поиска
      alert(`Поиск недвижимости: ${query}`);
    }
  }
}