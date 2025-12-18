import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, query, animate } from '@angular/animations';
import { Header } from './header/header';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, CommonModule],
  template: `
    <div class="app-container">
      <app-header></app-header>
      
      <main class="main-content" [@routeAnimations]="outlet?.activatedRouteData?.['animation']">
        <router-outlet #outlet="outlet"></router-outlet>
      </main>
    </div>
    
    <!-- Уведомления -->
    <div class="position-fixed top-0 end-0 p-3" style="z-index: 9999">
      <div *ngFor="let notification of notifications" 
           class="toast show mb-2" 
           role="alert"
           [class]="'toast-' + notification.type">
        <div class="toast-header">
          <strong class="me-auto">{{notification.title}}</strong>
          <small>{{notification.time}}</small>
          <button type="button" class="btn-close" 
                  (click)="removeNotification(notification.id)"></button>
        </div>
        <div class="toast-body">
          {{notification.message}}
        </div>
      </div>
    </div>
    
    <!-- Loading Spinner -->
    <div *ngIf="isLoading" class="loading-overlay">
      <div class="spinner-container">
        <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;">
          <span class="visually-hidden">Загрузка...</span>
        </div>
        <p class="mt-3 text-white">Загрузка...</p>
      </div>
    </div>
  `,
  styleUrls: ['./app.scss'],
  animations: [
    trigger('routeAnimations', [
      transition('* <=> *', [
        query(':enter, :leave', [
          style({
            position: 'relative',
            left: 0,
            width: '100%',
            opacity: 0,
            transform: 'scale(0.98) translateY(10px)',
          }),
        ], { optional: true }),
        
        query(':enter', [
          animate('400ms ease-out', 
            style({ opacity: 1, transform: 'scale(1) translateY(0)' })
          ),
        ], { optional: true })
      ])
    ])
  ]
})
export class App {
  title = 'ДОМ - Агентство недвижимости';
  isLoading = false;
  notifications: any[] = [];
  private notificationId = 0;

  constructor() {
    // Имитация загрузки при старте
    this.showLoading();
    setTimeout(() => {
      this.hideLoading();
      this.showNotification(
        'success', 
        'Добро пожаловать!', 
        'Агентство недвижимости "ДОМ" успешно загружено'
      );
    }, 1500);
  }

  showLoading(): void {
    this.isLoading = true;
  }

  hideLoading(): void {
    this.isLoading = false;
  }

  showNotification(type: 'success' | 'error' | 'warning' | 'info', title: string, message: string): void {
    const id = ++this.notificationId;
    const notification = {
      id,
      type,
      title,
      message,
      time: new Date().toLocaleTimeString('ru-RU', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    };
    
    this.notifications.push(notification);
    
    setTimeout(() => {
      this.removeNotification(id);
    }, 5000);
  }

  removeNotification(id: number): void {
    this.notifications = this.notifications.filter(notification => notification.id !== id);
  }
}