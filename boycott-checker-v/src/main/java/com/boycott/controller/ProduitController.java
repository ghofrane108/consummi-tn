package com.boycott.controller;

import com.boycott.dto.ProduitDTO;
import com.boycott.entity.Produit;
import com.boycott.service.ProduitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/produits")
@CrossOrigin(origins = "*")
public class ProduitController {

    @Autowired
    private ProduitService produitService;

    @GetMapping("/verifier/barre/{codeBarre}")
    public ResponseEntity<ProduitDTO.VerificationResult> verifierParBarre(
            @PathVariable String codeBarre,
            @RequestParam(required = false) Integer utilisateurId) {
        ProduitDTO.VerificationResult result = produitService.verifierParCodeBarre(codeBarre, utilisateurId);
        if (result == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(result);
    }

    @GetMapping("/verifier/nom/{nom}")
    public ResponseEntity<ProduitDTO.VerificationResult> verifierParNom(
            @PathVariable String nom,
            @RequestParam(required = false) Integer utilisateurId) {
        ProduitDTO.VerificationResult result = produitService.verifierParNom(nom, utilisateurId);
        if (result == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(result);
    }

    @PostMapping("/rechercher")
    public ResponseEntity<List<ProduitDTO.VerificationResult>> rechercherProduits(
            @RequestBody ProduitDTO.RechercheRequest request) {
        return ResponseEntity.ok(produitService.rechercherProduits(request));
    }

    @GetMapping
    public ResponseEntity<List<Produit>> getAllProduits() {
        return ResponseEntity.ok(produitService.getAllProduits());
    }
}
