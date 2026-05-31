// Composant skeleton loader — placeholder pendant le chargement
import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skeleton',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skeleton.component.html',
  styleUrls: ['./skeleton.component.scss']
})
export class SkeletonComponent {
  // Type de skeleton à afficher
  readonly type = input<'produit' | 'carte' | 'ligne' | 'titre'>('carte');

  // Nombre de lignes (pour le type ligne)
  readonly lignes = input<number>(3);

  // Tableau pour ngFor
  get tabLignes(): number[] {
    return Array.from({ length: this.lignes() }, (_, i) => i);
  }
}
