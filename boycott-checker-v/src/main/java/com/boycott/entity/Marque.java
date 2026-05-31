package com.boycott.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "marque")
public class Marque {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String nom;
    private Boolean collaborateurIsrael;

    public Marque() {}
    public Marque(Integer id, String nom, Boolean collaborateurIsrael) {
        this.id = id; this.nom = nom; this.collaborateurIsrael = collaborateurIsrael;
    }
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public Boolean getCollaborateurIsrael() { return collaborateurIsrael; }
    public void setCollaborateurIsrael(Boolean b) { this.collaborateurIsrael = b; }
}
