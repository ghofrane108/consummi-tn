// Dashboard Admin — gestion complète des produits (CRUD + import)
import {
  Component, inject, signal, computed, OnInit
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import { AdminService } from '../../../core/services/admin.service';
import { ProduitService } from '../../../core/services/produit.service';
import { ToastService } from '../../../shared/components/toast/toast.component';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { BadgeStatutComponent } from '../../../shared/components/badge-statut/badge-statut.component';
import { SkeletonComponent } from '../../../shared/components/skeleton/skeleton.component';
import { ToastComponent } from '../../../shared/components/toast/toast.component';
import { Produit } from '../../../core/models/models';

type VueMode = 'liste' | 'creer' | 'modifier';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NavbarComponent,
    BadgeStatutComponent,
    SkeletonComponent,
    ToastComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  animations: [
    trigger('panelAnim', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(16px) scale(0.98)' }),
        animate('300ms cubic-bezier(0.4, 0, 0.2, 1)',
          style({ opacity: 1, transform: 'translateY(0) scale(1)' }))
      ]),
      transition(':leave', [
        animate('200ms ease',
          style({ opacity: 0, transform: 'translateY(-8px)' }))
      ])
    ]),
    trigger('rowAnim', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-8px)' }),
        animate('200ms ease', style({ opacity: 1, transform: 'translateX(0)' }))
      ]),
      transition(':leave', [
        animate('150ms ease', style({ opacity: 0, transform: 'translateX(8px)' }))
      ])
    ])
  ]
})
export class DashboardComponent implements OnInit {
  private readonly adminService = inject(AdminService);
  private readonly produitService = inject(ProduitService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  // ── État ──────────────────────────────────────────────────
  readonly vue = signal<VueMode>('liste');
  readonly produits = signal<Produit[]>([]);
  readonly chargement = signal(false);
  readonly chargementImport = signal(false);
  readonly produitEnEdition = signal<Produit | null>(null);
  readonly idASupprimer = signal<number | null>(null);
  readonly rechercheFiltreTexte = signal('');

  // Formulaire CRUD
  readonly form = this.fb.group({
    nom:             ['', [Validators.required, Validators.minLength(2)]],
    codeBarre:       ['', [Validators.required]],
    statutBoycotte:  [false]
  });

  // Produits filtrés par la barre de recherche interne
  readonly produitsFiltres = computed(() => {
    const texte = this.rechercheFiltreTexte().toLowerCase();
    if (!texte) return this.produits();
    return this.produits().filter(p =>
      p.nom.toLowerCase().includes(texte) ||
      p.marque?.toLowerCase().includes(texte) ||
      p.codeBarre?.includes(texte)
    );
  });

  // Stats pour les KPI cards
  readonly stats = computed(() => ({
    total:    this.produits().length,
    boycotte: this.produits().filter(p => p.statutBoycotte).length,
    safe:     this.produits().filter(p => !p.statutBoycotte).length
  }));

  ngOnInit(): void {
    this.chargerProduits();
  }

  /** Charge la liste complète */
  chargerProduits(): void {
    this.chargement.set(true);
    this.produitService.obtenirTous().subscribe({
      next: (liste) => {
        this.produits.set(liste);
        this.chargement.set(false);
      },
      error: () => {
        this.chargement.set(false);
        this.toast.erreur('Impossible de charger les produits.');
      }
    });
  }

  /** Ouvre le panneau création */
  ouvrirCreation(): void {
    this.form.reset({ statutBoycotte: false });
    this.produitEnEdition.set(null);
    this.vue.set('creer');
  }

  /** Ouvre le panneau édition */
  ouvrirEdition(p: Produit): void {
    this.produitEnEdition.set(p);
    this.form.patchValue({
      nom: p.nom,
      codeBarre: p.codeBarre,
      statutBoycotte: p.statutBoycotte
    });
    this.vue.set('modifier');
  }

  /** Retour à la liste */
  retourListe(): void {
    this.vue.set('liste');
    this.form.reset();
    this.produitEnEdition.set(null);
  }

  /** Sauvegarde (création ou modification) */
  sauvegarder(): void {
    if (this.form.invalid) return;

    const payload = {
      nom: this.form.value.nom!,
      codeBarre: this.form.value.codeBarre!,
      statutBoycotte: this.form.value.statutBoycotte ?? false
    };

    const requete$ = this.produitEnEdition()
      ? this.adminService.modifierProduit(this.produitEnEdition()!.id, payload)
      : this.adminService.creerProduit(payload);

    requete$.subscribe({
      next: () => {
        this.toast.succes(
          this.produitEnEdition()
            ? 'Produit modifié avec succès.'
            : 'Produit créé avec succès.'
        );
        this.retourListe();
        this.chargerProduits();
      },
      error: () => this.toast.erreur('Erreur lors de la sauvegarde.')
    });
  }

  /** Suppression avec confirmation */
  demanderSuppression(id: number): void {
    this.idASupprimer.set(id);
  }

  confirmerSuppression(): void {
    const id = this.idASupprimer();
    if (!id) return;

    this.adminService.supprimerProduit(id).subscribe({
      next: () => {
        this.produits.update(liste => liste.filter(p => p.id !== id));
        this.idASupprimer.set(null);
        this.toast.succes('Produit supprimé.');
      },
      error: () => {
        this.idASupprimer.set(null);
        this.toast.erreur('Erreur lors de la suppression.');
      }
    });
  }

  annulerSuppression(): void {
    this.idASupprimer.set(null);
  }

  /** Import via scraping */
  importerViaScraping(): void {
    this.chargementImport.set(true);
    this.adminService.importerProduits().subscribe({
      next: () => {
        this.chargementImport.set(false);
        this.toast.succes('Import terminé. Actualisation de la liste…');
        this.chargerProduits();
      },
      error: () => {
        this.chargementImport.set(false);
        this.toast.erreur('Erreur lors de l\'import.');
      }
    });
  }
}
