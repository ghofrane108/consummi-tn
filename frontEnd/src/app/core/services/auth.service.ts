// Service d'authentification : gestion de la session utilisateur
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  // Signaux réactifs pour l'état d'authentification
  private _estConnecte = signal<boolean>(this._lireSession());
  private _role = signal<string | null>(localStorage.getItem('role'));
  private _userId = signal<number | null>(this._lireUserId());

  // Accesseurs publics en lecture seule
  readonly estConnecte = this._estConnecte.asReadonly();
  readonly role = this._role.asReadonly();
  readonly userId = this._userId.asReadonly();

  /** Lecture initiale de la session depuis localStorage */
  private _lireSession(): boolean {
    return !!localStorage.getItem('token');
  }

  private _lireUserId(): number | null {
    const id = localStorage.getItem('userId');
    return id ? parseInt(id, 10) : null;
  }

  /** Connexion utilisateur */
  connecter(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${environment.apiUrl}/auth/authentifier`,
      credentials
    ).pipe(
      tap(response => {
        if (response.accesAutorise) {
          // Persister la session
          localStorage.setItem('token', 'authenticated');
          localStorage.setItem('role', response.role);
          localStorage.setItem('userId', response.userId.toString());

          // Mettre à jour les signaux
          this._estConnecte.set(true);
          this._role.set(response.role);
          this._userId.set(response.userId);
        }
      })
    );
  }

  /** Déconnexion : nettoyage complet */
  deconnecter(): void {
    localStorage.clear();
    this._estConnecte.set(false);
    this._role.set(null);
    this._userId.set(null);
    this.router.navigate(['/login']);
  }

  /** Vérifie si l'utilisateur est authentifié */
  estAuthentifie(): boolean {
    return this._estConnecte();
  }

  /** Retourne le rôle de l'utilisateur connecté */
  obtenirRole(): string | null {
    return this._role();
  }

  /** Vérifie si l'utilisateur est admin */
  estAdmin(): boolean {
    return this._role() === 'ADMIN';
  }
}
