import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-4">
      <h2>📞 Контакты</h2>
      <p>Страница в разработке</p>
      <a routerLink="/" class="btn btn-primary">На главную</a>
    </div>
  `
})
export class Contact { } // Без Component!