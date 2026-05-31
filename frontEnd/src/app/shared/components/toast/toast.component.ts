// Service + Composant Toast : notifications non-bloquantes
import {
  Component, Injectable, inject, signal, OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { Toast, ToastType } from '../../../core/models/models';

// ── Service Toast (injectable globalement) ────────────────────
@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly _toasts = signal<Toast[]>([]);
  readonly toasts = this._toasts.asReadonly();

  /** Affiche un toast */
  afficher(message: string, type: ToastType = 'info', duree = 4000): void {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
    const toast: Toast = { id, message, type, duree };

    this._toasts.update(ts => [...ts, toast]);

    // Suppression automatique après la durée
    setTimeout(() => this.supprimer(id), duree);
  }

  /** Raccourcis typés */
  succes(message: string): void  { this.afficher(message, 'success'); }
  erreur(message: string): void  { this.afficher(message, 'error', 5000); }
  attention(message: string): void { this.afficher(message, 'warning'); }
  info(message: string): void    { this.afficher(message, 'info'); }

  /** Supprime un toast par son ID */
  supprimer(id: string): void {
    this._toasts.update(ts => ts.filter(t => t.id !== id));
  }
}

// ── Composant Toast Container ─────────────────────────────────
@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.scss'],
  animations: [
    trigger('toastAnim', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(100%) scale(0.9)' }),
        animate('250ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          style({ opacity: 1, transform: 'translateX(0) scale(1)' }))
      ]),
      transition(':leave', [
        animate('200ms ease-in',
          style({ opacity: 0, transform: 'translateX(100%) scale(0.9)' }))
      ])
    ])
  ]
})
export class ToastComponent {
  protected readonly service = inject(ToastService);

  /** Retourne l'icône SVG selon le type */
  icone(type: ToastType): string {
    const icones: Record<ToastType, string> = {
      success: '<polyline points="20 6 9 17 4 12"/>',
      error:   '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
      warning: '<path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
      info:    '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>'
    };
    return icones[type] ?? icones.info;
  }
}
