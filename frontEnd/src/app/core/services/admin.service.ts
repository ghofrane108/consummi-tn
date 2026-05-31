// Service admin : CRUD produits + import par scraping
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Produit, ProduitForm } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/admin`;

  /** Import de produits via scraping */
  importerProduits(): Observable<any> {
    return this.http.post(`${this.base}/produits/importer`, {});
  }

  /** Création d'un nouveau produit */
  creerProduit(produit: ProduitForm): Observable<Produit> {
    return this.http.post<Produit>(`${this.base}/produits`, produit);
  }

  /** Mise à jour d'un produit existant */
  modifierProduit(id: number, produit: ProduitForm): Observable<Produit> {
    return this.http.put<Produit>(`${this.base}/produits/${id}`, produit);
  }

  /** Suppression d'un produit */
  supprimerProduit(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/produits/${id}`);
  }
}
