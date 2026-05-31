// Composant navbar : navigation principale avec état d'authentification
import {
  Component, inject, signal, HostListener, computed
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import {
  trigger, state, style, transition, animate
} from '@angular/animations';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  animations: [
    trigger('menuMobile', [
      state('ferme', style({ opacity: 0, transform: 'translateY(-8px)', pointerEvents: 'none' })),
      state('ouvert', style({ opacity: 1, transform: 'translateY(0)', pointerEvents: 'all' })),
      transition('ferme <=> ouvert', animate('200ms cubic-bezier(0.4,0,0.2,1)'))
    ])
  ]
})
export class NavbarComponent {
  protected readonly auth = inject(AuthService);

  // État du menu mobile
  readonly menuOuvert = signal(false);

  // Navbar avec fond au scroll
  readonly avecFond = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.avecFond.set(window.scrollY > 20);
  }

  // Calcul du nom affiché selon le rôle
  readonly roleLabel = computed(() =>
    this.auth.estAdmin() ? 'Administrateur' : 'Utilisateur'
  );

  toggleMenu(): void {
    this.menuOuvert.update(v => !v);
  }

  fermerMenu(): void {
    this.menuOuvert.set(false);
  }

  deconnecter(): void {
    this.fermerMenu();
    this.auth.deconnecter();
  }
}
