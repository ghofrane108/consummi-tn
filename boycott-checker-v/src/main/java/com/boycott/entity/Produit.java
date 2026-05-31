package com.boycott.entity;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "produit")
public class Produit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String nom;
    private String codeBarre;
    private String statutBoycotte;

    @ManyToOne
    @JoinColumn(name = "marque_id")
    private Marque marque;

    @ManyToMany
    @JoinTable(name = "produit_magasin",
        joinColumns = @JoinColumn(name = "produit_id"),
        inverseJoinColumns = @JoinColumn(name = "magasin_id"))
    private List<MagasinDispo> magasins = new ArrayList<>();

    @ManyToMany
    @JoinTable(name = "produit_alternative",
        joinColumns = @JoinColumn(name = "produit_boycotte_id"),
        inverseJoinColumns = @JoinColumn(name = "alternative_id"))
    private List<Produit> alternatives = new ArrayList<>();

    public Produit() {}
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public String getCodeBarre() { return codeBarre; }
    public void setCodeBarre(String codeBarre) { this.codeBarre = codeBarre; }
    public String getStatutBoycotte() { return statutBoycotte; }
    public void setStatutBoycotte(String statutBoycotte) { this.statutBoycotte = statutBoycotte; }
    public Marque getMarque() { return marque; }
    public void setMarque(Marque marque) { this.marque = marque; }
    public List<MagasinDispo> getMagasins() { return magasins; }
    public void setMagasins(List<MagasinDispo> magasins) { this.magasins = magasins; }
    public List<Produit> getAlternatives() { return alternatives; }
    public void setAlternatives(List<Produit> alternatives) { this.alternatives = alternatives; }
}
