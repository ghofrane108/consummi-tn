package com.boycott.dto;

import java.util.List;

public class ProduitDTO {

    public static class VerificationResult {
        private Integer id;
        private String nom;
        private String codeBarre;
        private String statutBoycotte;
        private String marque;
        private List<AlternativeInfo> alternatives;
        public VerificationResult() {}
        public VerificationResult(Integer id, String nom, String codeBarre, String statutBoycotte, String marque, List<AlternativeInfo> alternatives) {
            this.id = id; this.nom = nom; this.codeBarre = codeBarre;
            this.statutBoycotte = statutBoycotte; this.marque = marque; this.alternatives = alternatives;
        }
        public Integer getId() { return id; }
        public void setId(Integer id) { this.id = id; }
        public String getNom() { return nom; }
        public void setNom(String nom) { this.nom = nom; }
        public String getCodeBarre() { return codeBarre; }
        public void setCodeBarre(String c) { this.codeBarre = c; }
        public String getStatutBoycotte() { return statutBoycotte; }
        public void setStatutBoycotte(String s) { this.statutBoycotte = s; }
        public String getMarque() { return marque; }
        public void setMarque(String marque) { this.marque = marque; }
        public List<AlternativeInfo> getAlternatives() { return alternatives; }
        public void setAlternatives(List<AlternativeInfo> a) { this.alternatives = a; }
    }

    public static class AlternativeInfo {
        private Integer id;
        private String nom;
        private Float prix;
        private String qualite;
        private String local;
        public AlternativeInfo() {}
        public AlternativeInfo(Integer id, String nom, Float prix, String qualite, String local) {
            this.id = id; this.nom = nom; this.prix = prix; this.qualite = qualite; this.local = local;
        }
        public Integer getId() { return id; }
        public void setId(Integer id) { this.id = id; }
        public String getNom() { return nom; }
        public void setNom(String nom) { this.nom = nom; }
        public Float getPrix() { return prix; }
        public void setPrix(Float prix) { this.prix = prix; }
        public String getQualite() { return qualite; }
        public void setQualite(String qualite) { this.qualite = qualite; }
        public String getLocal() { return local; }
        public void setLocal(String local) { this.local = local; }
    }

    public static class CreateRequest {
        private String nom;
        private String codeBarre;
        private String statutBoycotte;
        private Integer marqueId;
        public CreateRequest() {}
        public String getNom() { return nom; }
        public void setNom(String nom) { this.nom = nom; }
        public String getCodeBarre() { return codeBarre; }
        public void setCodeBarre(String c) { this.codeBarre = c; }
        public String getStatutBoycotte() { return statutBoycotte; }
        public void setStatutBoycotte(String s) { this.statutBoycotte = s; }
        public Integer getMarqueId() { return marqueId; }
        public void setMarqueId(Integer marqueId) { this.marqueId = marqueId; }
    }

    public static class RechercheRequest {
        private String critere;
        private String valeur;
        private Integer utilisateurId;
        public RechercheRequest() {}
        public RechercheRequest(String critere, String valeur, Integer utilisateurId) {
            this.critere = critere; this.valeur = valeur; this.utilisateurId = utilisateurId;
        }
        public String getCritere() { return critere; }
        public void setCritere(String critere) { this.critere = critere; }
        public String getValeur() { return valeur; }
        public void setValeur(String valeur) { this.valeur = valeur; }
        public Integer getUtilisateurId() { return utilisateurId; }
        public void setUtilisateurId(Integer utilisateurId) { this.utilisateurId = utilisateurId; }
    }
}
