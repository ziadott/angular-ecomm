import { Routes } from '@angular/router';
import { ProductsList } from './pages/products-list/products-list';
import { CartComponent } from './pages/cart/cart';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: ProductsList },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login').then(m => m.default)
  },
  {
    path: 'cart',
    component: CartComponent,
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '' }
];
