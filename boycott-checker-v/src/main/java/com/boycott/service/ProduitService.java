package com.boycott.service;

import com.boycott.dto.ProduitDTO;
import com.boycott.entity.Produit;
import com.boycott.repository.ProduitRepository;
import com.boycott.repository.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ProduitService {

    @Autowired
    private ProduitRepository produitRepo;

    @Autowired
    private UtilisateurRepository utilisateurRepo;

    public ProduitDTO.VerificationResult verifierParCodeBarre(String codeBarre, Integer utilisateurId) {
        return produitRepo.findByCodeBarre(codeBarre)
                .map(p -> buildResult(p))
                .orElse(null);
    }

    public ProduitDTO.VerificationResult verifierParNom(String nom, Integer utilisateurId) {
        List<Produit> results = produitRepo.findByNomContainingIgnoreCase(nom);
        if (results.isEmpty()) return null;
        sauvegarderHistorique(utilisateurId, nom);
        return buildResult(results.get(0));
    }

    public List<ProduitDTO.VerificationResult> rechercherProduits(ProduitDTO.RechercheRequest req) {
        List<Produit> produits;
        switch (req.getCritere().toLowerCase()) {
            case "nom":         produits = produitRepo.findByNomContainingIgnoreCase(req.getValeur()); break;
            case "prix":        produits = produitRepo.findByMagasins_PrixLessThanEqual(Float.parseFloat(req.getValeur())); break;
            case "qualite":     produits = produitRepo.findByMagasins_Qualite(req.getValeur()); break;
            case "localisation":produits = produitRepo.findByMagasins_Local(req.getValeur()); break;
            default:            produits = produitRepo.findAll();
        }
        sauvegarderHistorique(req.getUtilisateurId(), req.getValeur());
        return produits.stream().map(this::buildResult).collect(Collectors.toList());
    }

    public Produit ajouterProduit(Produit produit) {
        return produitRepo.save(produit);
    }

    public Produit modifierProduit(Integer id, ProduitDTO.CreateRequest req) {
        Produit p = produitRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit non trouvé: " + id));
        p.setNom(req.getNom());
        p.setCodeBarre(req.getCodeBarre());
        p.setStatutBoycotte(req.getStatutBoycotte());
        return produitRepo.save(p);
    }

    public void supprimerProduit(Integer id) {
        produitRepo.deleteById(id);
    }

    public List<Produit> getAllProduits() {
        return produitRepo.findAll();
    }

    private ProduitDTO.VerificationResult buildResult(Produit p) {
        List<ProduitDTO.AlternativeInfo> alts = new ArrayList<>();
        if ("BOYCOTTE".equalsIgnoreCase(p.getStatutBoycotte())) {
            alts = p.getAlternatives().stream().map(alt -> {
                Float prix    = alt.getMagasins().isEmpty() ? null : alt.getMagasins().get(0).getPrix();
                String qualite= alt.getMagasins().isEmpty() ? null : alt.getMagasins().get(0).getQualite();
                String local  = alt.getMagasins().isEmpty() ? null : alt.getMagasins().get(0).getLocal();
                return new ProduitDTO.AlternativeInfo(alt.getId(), alt.getNom(), prix, qualite, local);
            }).collect(Collectors.toList());
        }
        String marqueNom = p.getMarque() != null ? p.getMarque().getNom() : null;
        return new ProduitDTO.VerificationResult(p.getId(), p.getNom(), p.getCodeBarre(), p.getStatutBoycotte(), marqueNom, alts);
    }

    private void sauvegarderHistorique(Integer utilisateurId, String terme) {
        if (utilisateurId == null) return;
        utilisateurRepo.findById(utilisateurId).ifPresent(u -> {
            u.getHistoriqueRecherche().add(terme);
            utilisateurRepo.save(u);
        });
    }
}
