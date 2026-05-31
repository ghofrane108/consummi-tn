package com.boycott.entity;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "utilisateur")
public class Utilisateur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String nom;
    private String email;

    @ElementCollection
    @CollectionTable(name = "historique_recherche", joinColumns = @JoinColumn(name = "utilisateur_id"))
    @Column(name = "recherche")
    private List<String> historiqueRecherche = new ArrayList<>();

    public Utilisateur() {}
    public Utilisateur(Integer id, String nom, String email, List<String> historiqueRecherche) {
        this.id = id; this.nom = nom; this.email = email; this.historiqueRecherche = historiqueRecherche;
    }
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public List<String> getHistoriqueRecherche() { return historiqueRecherche; }
    public void setHistoriqueRecherche(List<String> h) { this.historiqueRecherche = h; }
}
