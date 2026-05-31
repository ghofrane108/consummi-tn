// Garde de route : vérifie l'authentification et le rôle requis
import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Vérification de l'authentification
  if (!authService.estAuthentifie()) {
    router.navigate(['/login']);
    return false;
  }

  // Vérification du rôle si requis par la route
  const roleRequis: string | undefined = route.data?.['role'];
  if (roleRequis && authService.obtenirRole() !== roleRequis) {
    router.navigate(['/accueil']);
    return false;
  }

  return true;
};
