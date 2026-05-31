// Page Recherche avancée — filtrage multi-critères
import {
  Component, inject, signal, computed
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';
import { ProduitService } from '../../../core/services/produit.service';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../shared/components/toast/toast.component';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { BadgeStatutComponent } from '../../../shared/components/badge-statut/badge-statut.component';
import { SkeletonComponent } from '../../../shared/components/skeleton/skeleton.component';
import { ToastComponent } from '../../../shared/components/toast/toast.component';
import { ResultatRecherche } from '../../../core/models/models';

type Critere = 'nom' | 'prix' | 'qualite' | 'localisation';

@Component({
  selector: 'app-recherche',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NavbarComponent,
    BadgeStatutComponent,
    SkeletonComponent,
    ToastComponent
  ],
  templateUrl: './recherche.component.html',
  styleUrls: ['./recherche.component.scss'],
  animations: [
    trigger('listeEntree', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(16px)' }),
          stagger(60, [
            animate('300ms ease', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('itemEntree', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-12px)' }),
        animate('250ms ease', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ])
  ]
})
export class RechercheComponent {
  private readonly fb = inject(FormBuilder);
  private readonly produitService = inject(ProduitService);
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);

  // ── Critères disponibles ──────────────────────────────────
  readonly criteres: { valeur: Critere; label: string; desc: string }[] = [
    { valeur: 'nom',          label: 'Nom',          desc: 'Rechercher par nom de produit' },
    { valeur: 'prix',         label: 'Prix',         desc: 'Filtrer par gamme de prix' },
    { valeur: 'qualite',      label: 'Qualité',      desc: 'Filtrer par niveau de qualité' },
    { valeur: 'localisation', label: 'Localisation', desc: 'Produits locaux uniquement' }
  ];

  // ── État ──────────────────────────────────────────────────
  readonly critereSel = signal<Critere>('nom');
  readonly chargement = signal(false);
  readonly resultats = signal<ResultatRecherche[]>([]);
  readonly rechercheEffectuee = signal(false);
  readonly filtreBoycottes = signal<'tous' | 'boycotte' | 'safe'>('tous');

  // Formulaire
  readonly form = this.fb.group({
    valeur: ['', [Validators.required, Validators.minLength(1)]]
  });

  // Résultats filtrés
  readonly resultatsFiltres = computed(() => {
    const filtre = this.filtreBoycottes();
    const res = this.resultats();
    if (filtre === 'tous') return res;
    if (filtre === 'boycotte') return res.filter(r => r.statutBoycotte === true);
    return res.filter(r => r.statutBoycotte !== true);
  });

  // Placeholder selon le critère
  readonly placeholder = computed(() => {
    const map: Record<Critere, string> = {
      nom: 'Ex: Coca-Cola, Danone…',
      prix: 'Ex: 5 (prix max en DT)',
      qualite: 'Ex: premium, standard, éco',
      localisation: 'Ex: Tunis, Sfax, local…'
    };
    return map[this.critereSel()];
  });

  /** Sélectionner un critère */
  selectionnerCritere(c: Critere): void {
    this.critereSel.set(c);
    this.form.reset();
    this.resultats.set([]);
    this.rechercheEffectuee.set(false);
  }

  /** Lancer la recherche */
  rechercher(): void {
    if (this.form.invalid || this.chargement()) return;

    this.chargement.set(true);
    this.rechercheEffectuee.set(false);

    this.produitService.rechercher({
      critere: this.critereSel(),
      valeur: this.form.value.valeur!.trim(),
      utilisateurId: this.auth.userId()!
    }).subscribe({
      next: (res) => {
        this.resultats.set(res);
        this.rechercheEffectuee.set(true);
        this.chargement.set(false);
        this.toast.info(`${res.length} résultat(s) trouvé(s).`);
      },
      error: () => {
        this.chargement.set(false);
        this.rechercheEffectuee.set(true);
        this.toast.erreur('Erreur lors de la recherche.');
      }
    });
  }

  /** Comptages pour les filtres */
  get nbBoycottes(): number {
    return this.resultats().filter(r => r.statutBoycotte === true).length;
  }

  get nbSafe(): number {
    return this.resultats().filter(r => r.statutBoycotte !== true).length;
  }
}
