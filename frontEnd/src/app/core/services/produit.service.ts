// Service produit : vérification par nom, code-barre, et recherche avancée
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Produit, RechercheCritere, ResultatRecherche } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ProduitService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  /** Vérification d'un produit par son nom */
  verifierParNom(nom: string): Observable<Produit> {
    const nomEncode = encodeURIComponent(nom.trim());
    return this.http.get<Produit>(
      `${this.base}/produits/verifier/nom/${nomEncode}`
    );
  }

  /** Vérification d'un produit par son code-barre */
  verifierParCodeBarre(codeBarre: string): Observable<Produit> {
    return this.http.get<Produit>(
      `${this.base}/produits/verifier/barre/${codeBarre}`
    );
  }

  /** Recherche avancée avec critères multiples */
  rechercher(critere: RechercheCritere): Observable<ResultatRecherche[]> {
    return this.http.post<ResultatRecherche[]>(
      `${this.base}/produits/rechercher`,
      critere
    );
  }

  /** Récupération de la liste complète des produits */
  obtenirTous(): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.base}/produits`);
  }
}
