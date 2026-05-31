package com.boycott.controller;

import com.boycott.dto.ProduitDTO;
import com.boycott.entity.Produit;
import com.boycott.scraping.ScrapingService;
import com.boycott.service.ProduitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired private ProduitService produitService;
    @Autowired private ScrapingService scrapingService;

    @PutMapping("/produits/{id}")
    public ResponseEntity<Produit> modifierProduit(@PathVariable Integer id,
            @RequestBody ProduitDTO.CreateRequest request) {
        return ResponseEntity.ok(produitService.modifierProduit(id, request));
    }

    @DeleteMapping("/produits/{id}")
    public ResponseEntity<String> supprimerProduit(@PathVariable Integer id) {
        produitService.supprimerProduit(id);
        return ResponseEntity.ok("confirmationSuppression");
    }

    @PostMapping("/produits/importer")
    public ResponseEntity<List<Produit>> importerProduitsParScraping() {
        try {
            return ResponseEntity.ok(scrapingService.extraireProduitsBoycottesDepuisSource());
        } catch (IOException e) {
            return ResponseEntity.ok(scrapingService.importerDepuisDonneesSimulees());
        }
    }

    @PostMapping("/produits")
    public ResponseEntity<Produit> ajouterProduit(@RequestBody Produit produit) {
        return ResponseEntity.ok(produitService.ajouterProduit(produit));
    }
}
