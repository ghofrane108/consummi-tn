// Badge visuel statut boycotté / non boycotté
import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  trigger, state, style, transition, animate, keyframes
} from '@angular/animations';

@Component({
  selector: 'app-badge-statut',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge-statut.component.html',
  styleUrls: ['./badge-statut.component.scss'],
  animations: [
    // Animation d'entrée selon le statut
    trigger('apparition', [
      transition(':enter', [
        animate('400ms cubic-bezier(0.34, 1.56, 0.64, 1)', keyframes([
          style({ opacity: 0, transform: 'scale(0.5) rotate(-5deg)', offset: 0 }),
          style({ opacity: 1, transform: 'scale(1.05) rotate(1deg)', offset: 0.7 }),
          style({ opacity: 1, transform: 'scale(1) rotate(0deg)', offset: 1 })
        ]))
      ])
    ])
  ]
})
export class BadgeStatutComponent {
  // Input signal : statut du produit
  readonly boycotte = input.required<boolean>();

  // Input optionnel : taille du badge
  readonly taille = input<'sm' | 'md' | 'lg'>('md');

  // Texte affiché selon le statut
  readonly texte = computed(() => this.boycotte() ? 'BOYCOTTÉ' : 'NON BOYCOTTÉ');

  // Classe CSS selon le statut
  readonly classeStatut = computed(() =>
    this.boycotte() ? 'badge--boycotte' : 'badge--safe'
  );

  // Libellé aria selon le statut
  readonly ariaLabel = computed(() =>
    this.boycotte()
      ? 'Ce produit est boycotté'
      : 'Ce produit n\'est pas boycotté'
  );
}
