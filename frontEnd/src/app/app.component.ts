// Composant racine : point d'entrée du rendu Angular
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastComponent } from './shared/components/toast/toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastComponent],
  template: `
    <!-- Outlet principal de routage -->
    <router-outlet></router-outlet>
    <!-- Toast global (rendu en dehors des pages) -->
    <app-toast></app-toast>
  `
})
export class AppComponent {}
