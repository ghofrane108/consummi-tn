// Définition des routes de l'application avec lazy loading
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Redirection racine
  { path: '', redirectTo: '/accueil', pathMatch: 'full' },

  // Authentification — chargée en priorité
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },

  // Zone utilisateur — protégée
  {
    path: 'accueil',
    loadComponent: () =>
      import('./features/user/home/home.component').then(m => m.HomeComponent),
    canActivate: [authGuard]
  },
  {
    path: 'recherche',
    loadComponent: () =>
      import('./features/user/recherche/recherche.component').then(m => m.RechercheComponent),
    canActivate: [authGuard]
  },

  // Zone admin — protégée + rôle admin requis
  {
    path: 'admin',
    loadComponent: () =>
      import('./features/admin/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard],
    data: { role: 'ADMIN' }
  },

  // Fallback 404
  { path: '**', redirectTo: '/accueil' }
];
