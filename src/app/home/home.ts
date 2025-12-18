import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Hero Section -->
<section class="hero-section">
  <div class="container">
    <div class="row align-items-center">
      <div class="col-lg-6">
        <h1 class="display-3 fw-bold mb-4">Найдите дом своей мечты</h1>
        <p class="lead mb-4">Более 1000 проверенных объектов недвижимости в Кургане и Курганской области. Квартиры, дома, коммерческая недвижимость от собственников и застройщиков.</p>
        <div class="d-flex flex-column flex-sm-row gap-3">
          <a routerLink="/properties" class="btn btn-primary btn-lg px-4 py-3">
            🔍 Найти недвижимость
          </a>
          <a routerLink="/contact" class="btn btn-outline-light btn-lg px-4 py-3">
            📞 Бесплатная консультация
          </a>
        </div>
        
        <!-- Быстрая статистика -->
        <div class="row mt-5 pt-4">
          <div class="col-4 text-center">
            <div class="h4 fw-bold text-warning">1000+</div>
            <div class="small">Объектов</div>
          </div>
          <div class="col-4 text-center">
            <div class="h4 fw-bold text-warning">15 лет</div>
            <div class="small">На рынке</div>
          </div>
          <div class="col-4 text-center">
            <div class="h4 fw-bold text-warning">98%</div>
            <div class="small">Довольных клиентов</div>
          </div>
        </div>
      </div>
      <div class="col-lg-6 text-center">
        <!-- Можно добастить иллюстрацию или оставить эмодзи -->
        <div style="font-size: 8rem;">🏡</div>
      </div>
    </div>
  </div>
</section>

    <!-- Features Section -->
    <section class="py-5 bg-light">
      <div class="container">
        <div class="row text-center">
          <div class="col-md-4 mb-4">
            <div class="p-4">
              <h3>🏆 Проверенные объекты</h3>
              <p>Все объекты проходят юридическую проверку</p>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <div class="p-4">
              <h3>💵 Лучшие цены</h3>
              <p>Прямые договоры с застройщиками</p>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <div class="p-4">
              <h3>📞 Поддержка 24/7</h3>
              <p>Помощь на всех этапах сделки</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Property Types -->
    <section class="py-5">
      <div class="container">
        <h2 class="text-center mb-5">Типы недвижимости</h2>
        <div class="row">
          <div class="col-md-3 mb-4">
            <div class="card text-center property-type-card">
              <div class="card-body">
                <span style="font-size: 3rem;">🏢</span>
                <h5 class="mt-3">Квартиры</h5>
                <p class="text-muted">От студий до многокомнатных</p>
                <a routerLink="/properties" [queryParams]="{type: 'apartment'}" class="btn btn-outline-primary">Смотреть</a>
              </div>
            </div>
          </div>
          <div class="col-md-3 mb-4">
            <div class="card text-center property-type-card">
              <div class="card-body">
                <span style="font-size: 3rem;">🏡</span>
                <h5 class="mt-3">Дома</h5>
                <p class="text-muted">Коттеджи и таунхаусы</p>
                <a routerLink="/properties" [queryParams]="{type: 'house'}" class="btn btn-outline-primary">Смотреть</a>
              </div>
            </div>
          </div>
          <div class="col-md-3 mb-4">
            <div class="card text-center property-type-card">
              <div class="card-body">
                <span style="font-size: 3rem;">🏪</span>
                <h5 class="mt-3">Коммерческая</h5>
                <p class="text-muted">Офисы, магазины, склады</p>
                <a routerLink="/properties" [queryParams]="{type: 'commercial'}" class="btn btn-outline-primary">Смотреть</a>
              </div>
            </div>
          </div>
          <div class="col-md-3 mb-4">
            <div class="card text-center property-type-card">
              <div class="card-body">
                <span style="font-size: 3rem;">🌳</span>
                <h5 class="mt-3">Участки</h5>
                <p class="text-muted">Земля под строительство</p>
                <a routerLink="/properties" [queryParams]="{type: 'land'}" class="btn btn-outline-primary">Смотреть</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Popular Properties -->
    <section class="py-5 bg-light">
      <div class="container">
        <h2 class="text-center mb-5">Популярные объекты</h2>
        <div class="row">
          <div class="col-md-4 mb-4" *ngFor="let property of popularProperties">
            <div class="card property-card h-100">
              <img [src]="property.images[0]" 
                   [alt]="property.title"
                   class="card-img-top"
                   style="height: 200px; object-fit: cover;">
              <div class="card-body">
                <h5 class="card-title">{{property.title}}</h5>
                <p class="card-text text-muted small">
                  {{property.district}}, {{property.city}}
                </p>
                <p class="card-text">
                  <span class="badge bg-primary me-2">{{getPropertyTypeLabel(property.type)}}</span>
                  <span class="badge bg-secondary">{{property.area}} м²</span>
                </p>
                <p class="card-text price-tag">{{property.price | currency:'RUB':'symbol':'1.0-0'}}</p>
                <a [routerLink]="['/property', property.id]" class="btn btn-outline-primary btn-sm">Подробнее</a>
              </div>
            </div>
          </div>
        </div>
        <div class="text-center mt-4">
          <a routerLink="/properties" class="btn btn-primary">Весь каталог</a>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section class="py-5">
      <div class="container">
        <h2 class="text-center mb-5">Наши услуги</h2>
        <div class="row">
          <div class="col-md-6 mb-4">
            <div class="d-flex align-items-start">
              <span class="me-3" style="font-size: 2rem;">💰</span>
              <div>
                <h5>Ипотека и рассрочка</h5>
                <p class="text-muted">Помощь в получении ипотеки от 4.8%</p>
              </div>
            </div>
          </div>
          <div class="col-md-6 mb-4">
            <div class="d-flex align-items-start">
              <span class="me-3" style="font-size: 2rem;">⚖️</span>
              <div>
                <h5>Юридическое сопровождение</h5>
                <p class="text-muted">Полная проверка документов</p>
              </div>
            </div>
          </div>
          <div class="col-md-6 mb-4">
            <div class="d-flex align-items-start">
              <span class="me-3" style="font-size: 2rem;">🔄</span>
              <div>
                <h5>Trade-in недвижимости</h5>
                <p class="text-muted">Обмен вашей недвижимости на новую</p>
              </div>
            </div>
          </div>
          <div class="col-md-6 mb-4">
            <div class="d-flex align-items-start">
              <span class="me-3" style="font-size: 2rem;">📊</span>
              <div>
                <h5>Оценка недвижимости</h5>
                <p class="text-muted">Профессиональная оценка стоимости</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./home.scss']
})
export class Home {
  popularProperties = [
    {
      id: 1,
      title: '3-комн. квартира в новостройке',
      type: 'apartment',
      price: 10500000,
      area: 85,
      district: 'Центральный',
      city: 'Курган',
      images: ['https://70.img.avito.st/image/1/1.WklRlba59qBnInStaYxOT1Y09KbvNHS2Zzn0ouMg8qI.1Fn8DmV9gMXwMy8aZRLOhwG5EgSKJzS4iKvSCV6uUnc']
    },
    {
      id: 2,
      title: 'Коттедж',
      type: 'house',
      price: 28500000,
      area: 150,
      district: 'Увал',
      city: 'Курганская область',
      images: ['https://30.img.avito.st/image/1/1.S4TE4ba5523yVmVg3tg3gZxA5Wt6QGV78k3lb3ZU428.g1uzMoZMs2kY1VUPeOBDeFlsxDb6r3b7ZdNhxzX35_4?cqp=2.u3NCSNufGJscbkbcTnB31iWF9mNdkZV17CfHaAg72eFO7oRH9LnvmRn80XUuwm6DChCt8IaEfKU2EJELfVQEoXVU2aPjLQ==']
    },
    {
      id: 3,
      title: 'Студия в центре',
      type: 'apartment',
      price: 3500000,
      area: 35,
      district: 'Центральный',
      city: 'Курган',
      images: ['https://50.img.avito.st/image/1/1.M8_gtra5nybWAR0riuod4ZwXnSBeFx0w1hqdJFIDmyQ.oXHWgxGY0T2OR_CR6zxMDI5NQQzRs-4KZMkuKN4so0s']
    }
  ];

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