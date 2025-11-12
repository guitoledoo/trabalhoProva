// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'carros', // Redireciona a raiz para a lista de carros
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register.page').then(m => m.RegisterPage),
  },
  {
    path: 'carros',
    loadComponent: () => import('./pages/carros/carros.page').then(m => m.CarsPage),
    canActivate: [authGuard], // Protege a rota principal
  },
  {
    path: 'carros/:id',
    loadComponent: () => import('./pages/carros-detalhes/carros-detalhes.page').then(m => m.CarrosDetalhesPage),
    canActivate: [authGuard],
  },
  {
    path: 'carros',
    loadComponent: () => import('./pages/carros/carros.page').then( m => m.CarsPage)
  },
  {
    path: 'carros-detalhes',
    loadComponent: () => import('./pages/carros-detalhes/carros-detalhes.page').then( m => m.CarrosDetalhesPage)
  },
];