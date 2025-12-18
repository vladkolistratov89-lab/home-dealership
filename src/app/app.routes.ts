import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./home/home').then(c => c.Home),
    title: 'ДОМ - Агентство недвижимости'
  },
  { 
    path: 'properties', 
    loadComponent: () => import('./property-list/property-list').then(c => c.PropertyList),
    title: 'ДОМ - Каталог недвижимости'
  },
  { 
    path: 'property/:id', 
    loadComponent: () => import('./property-detail/property-detail').then(c => c.PropertyDetail),
    title: 'ДОМ - Детали объекта'
  },
  { 
    path: 'contact', 
    loadComponent: () => import('./contact/contact').then(c => c.Contact),
    title: 'ДОМ - Контакты'
  },
  { 
    path: 'favorites', 
    loadComponent: () => import('./favorites/favorites').then(c => c.Favorites),
    title: 'ДОМ - Избранное'
  },
  { 
    path: 'compare', 
    loadComponent: () => import('./compare/compare').then(c => c.Compare),
    title: 'ДОМ - Сравнение объектов'
  },
  { 
    path: 'cart', 
    loadComponent: () => import('./cart/cart').then(c => c.Cart),
    title: 'ДОМ - Выбранные объекты'
  },
  { 
    path: '**', 
    loadComponent: () => import('./home/home').then(c => c.Home)
  }
];