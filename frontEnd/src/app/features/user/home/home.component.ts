// Page d'accueil : vérification produit par nom ou code-barre
import {
  Component, inject, signal, computed, ElementRef, ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { trigger, transition, style, animate, sequence } from '@angular/animations';
import { ProduitService } from '../../../core/services/produit.service';
import { ToastService } from '../../../shared/components/toast/toast.component';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { BadgeStatutComponent } from '../../../shared/components/badge-statut/badge-statut.component';
import { SkeletonComponent } from '../../../shared/components/skeleton/skeleton.component';
import { ToastComponent } from '../../../shared/components/toast/toast.component';
import { Produit, ModeRecherche } from '../../../core/models/models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NavbarComponent,
    BadgeStatutComponent,
    SkeletonComponent,
    ToastComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  animations: [
    trigger('resultEntree', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(24px) scale(0.98)' }),
        animate('450ms cubic-bezier(0.34, 1.2, 0.64, 1)',
          style({ opacity: 1, transform: 'translateY(0) scale(1)' }))
      ])
    ]),
    trigger('altEntree', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-16px)' }),
        animate('300ms ease', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ])
  ]
})
export class HomeComponent {
  private readonly fb = inject(FormBuilder);
  private readonly produitService = inject(ProduitService);
  private readonly toast = inject(ToastService);

  @ViewChild('inputRef') inputRef!: ElementRef<HTMLInputElement>;

  // ── État ──────────────────────────────────────────────────
  readonly mode = signal<ModeRecherche>('nom');
  readonly chargement = signal(false);
  readonly produit = signal<Produit | null>(null);
  readonly rechercheEffectuee = signal(false);

  // Formulaire
  readonly form = this.fb.group({
    recherche: ['', [Validators.required, Validators.minLength(2)]]
  });

  // Placeholder dynamique selon le mode
  readonly placeholder = computed(() =>
    this.mode() === 'nom'
      ? 'Ex: Coca-Cola, Nestlé Waters…'
      : 'Ex: 3045140105502…'
  );

  // Label du bouton selon le mode
  readonly labelBouton = computed(() =>
    this.mode() === 'nom' ? 'Vérifier par nom' : 'Vérifier par code-barre'
  );

  /** Changer le mode de recherche */
  changerMode(mode: ModeRecherche): void {
    this.mode.set(mode);
    this.form.reset();
    this.produit.set(null);
    this.rechercheEffectuee.set(false);
    setTimeout(() => this.inputRef?.nativeElement.focus(), 50);
  }

  /** Lancer la vérification */
  verifier(): void {
    if (this.form.invalid || this.chargement()) return;

    const valeur = this.form.value.recherche!.trim();
    this.chargement.set(true);
    this.rechercheEffectuee.set(false);

    const requete$ = this.mode() === 'nom'
      ? this.produitService.verifierParNom(valeur)
      : this.produitService.verifierParCodeBarre(valeur);

    requete$.subscribe({
      next: (p) => {
        this.produit.set(p);
        this.rechercheEffectuee.set(true);
        this.chargement.set(false);
        if (p.statutBoycotte) {
          this.toast.attention(`⚠ ${p.nom} est boycotté.`);
        } else {
          this.toast.info(`${p.nom} — Aucun boycott détecté.`);
        }
      },
      error: () => {
        this.chargement.set(false);
        this.produit.set(null);
        this.rechercheEffectuee.set(true);
        this.toast.erreur('Produit introuvable ou erreur serveur.');
      }
    });
  }

  /** Réinitialiser la recherche */
  reinitialiser(): void {
    this.form.reset();
    this.produit.set(null);
    this.rechercheEffectuee.set(false);
    setTimeout(() => this.inputRef?.nativeElement.focus(), 50);
  }
}
