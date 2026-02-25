import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./shared/ui/home.component').then((m) => m.HomeComponent)
  },
  {
    path: 'menu',
    loadComponent: () => import('./features/menu/menu-page.component').then((m) => m.MenuPageComponent)
  }
];
