package com.boycott.repository;

import com.boycott.entity.Produit;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ProduitRepository extends JpaRepository<Produit, Integer> {

    // rechercher par nom
    List<Produit> findByNomContainingIgnoreCase(String nom);

    // rechercher par code barre
    Optional<Produit> findByCodeBarre(String codeBarre);

    // rechercher par qualite (via magasin)
    List<Produit> findByMagasins_Qualite(String qualite);

    // rechercher par localisation (via magasin)
    List<Produit> findByMagasins_Local(String local);

    // rechercher par prix max
    List<Produit> findByMagasins_PrixLessThanEqual(Float prix);

    // tous les produits boycottés
    List<Produit> findByStatutBoycotte(String statut);
}
