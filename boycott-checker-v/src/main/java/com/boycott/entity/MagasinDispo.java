package com.boycott.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "magasin_dispo")
public class MagasinDispo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private Float prix;
    private String qualite;
    private String local;

    public MagasinDispo() {}
    public MagasinDispo(Integer id, Float prix, String qualite, String local) {
        this.id = id; this.prix = prix; this.qualite = qualite; this.local = local;
    }
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public Float getPrix() { return prix; }
    public void setPrix(Float prix) { this.prix = prix; }
    public String getQualite() { return qualite; }
    public void setQualite(String qualite) { this.qualite = qualite; }
    public String getLocal() { return local; }
    public void setLocal(String local) { this.local = local; }
}
