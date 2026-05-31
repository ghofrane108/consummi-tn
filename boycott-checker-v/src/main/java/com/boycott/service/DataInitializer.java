package com.boycott.service;

import com.boycott.entity.*;
import com.boycott.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired private ProduitRepository produitRepo;
    @Autowired private MarqueRepository marqueRepo;
    @Autowired private MagasinDispoRepository magasinRepo;
    @Autowired private UtilisateurRepository utilisateurRepo;
    @Autowired private AdministrateurRepository adminRepo;

    @Override
    public void run(String... args) {
        if (produitRepo.count() > 0) return;

        Administrateur admin = new Administrateur();
        admin.setNom("Admin"); admin.setEmail("admin@boycott.com"); admin.setPassword("admin123");
        adminRepo.save(admin);

        Utilisateur user = new Utilisateur();
        user.setNom("Ahmed"); user.setEmail("ahmed@test.com");
        utilisateurRepo.save(user);

        MagasinDispo mag1 = new MagasinDispo(null, 5.0f, "Bonne", "Tunis");
        MagasinDispo mag2 = new MagasinDispo(null, 3.5f, "Excellente", "Sfax");
        MagasinDispo mag3 = new MagasinDispo(null, 2.0f, "Moyenne", "Sousse");
        magasinRepo.saveAll(List.of(mag1, mag2, mag3));

        Marque marqueBoycott = new Marque(null, "Coca-Cola Company", true);
        Marque marqueSaine   = new Marque(null, "Boga Tunisie", false);
        marqueRepo.saveAll(List.of(marqueBoycott, marqueSaine));

        Produit boga = new Produit();
        boga.setNom("Boga"); boga.setCodeBarre("TN001");
        boga.setStatutBoycotte("NON_BOYCOTTE"); boga.setMarque(marqueSaine);
        boga.setMagasins(List.of(mag2, mag3));
        produitRepo.save(boga);

        Produit cocaCola = new Produit();
        cocaCola.setNom("Coca-Cola"); cocaCola.setCodeBarre("5000112637939");
        cocaCola.setStatutBoycotte("BOYCOTTE"); cocaCola.setMarque(marqueBoycott);
        cocaCola.setMagasins(List.of(mag1));
        cocaCola.setAlternatives(List.of(boga));
        produitRepo.save(cocaCola);

        System.out.println(">>> Données initiales chargées.");
        System.out.println(">>> Admin: admin@boycott.com / admin123");
    }
}
