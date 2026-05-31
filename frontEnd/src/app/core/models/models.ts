// ============================================================
// Modèles de données de l'application BoycottChecker
// ============================================================

/** Requête de connexion */
export interface LoginRequest {
  email: string;
  password: string;
}

/** Réponse d'authentification du backend */
export interface AuthResponse {
  accesAutorise: boolean;
  role: string;
  userId: number;
}

/** Alternative locale à un produit boycotté */
export interface Alternative {
  id: number;
  nom: string;
  prix: number;
  qualite: string;
  local: boolean;
}

/** Produit principal */
export interface Produit {
  id: number;
  nom: string;
  codeBarre: string;
  statutBoycotte: boolean;
  marque: string;
  alternatives: Alternative[];
}

/** Critère de recherche avancée */
export interface RechercheCritere {
  critere: 'nom' | 'prix' | 'qualite' | 'localisation';
  valeur: string;
  utilisateurId: number;
}

/** Résultat de recherche */
export interface ResultatRecherche {
  id: number;
  nom: string;
  prix?: number;
  qualite?: string;
  local?: boolean;
  statutBoycotte?: boolean;
  marque?: string;
}

/** Formulaire de création/modification de produit */
export interface ProduitForm {
  nom: string;
  codeBarre: string;
  statutBoycotte: boolean;
}

/** Type pour les notifications toast */
export type ToastType = 'success' | 'error' | 'warning' | 'info';

/** Message toast */
export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duree?: number;
}

/** État de chargement générique */
export interface EtatChargement {
  chargement: boolean;
  erreur: string | null;
}

/** Mode de recherche de la page home */
export type ModeRecherche = 'nom' | 'barre';
