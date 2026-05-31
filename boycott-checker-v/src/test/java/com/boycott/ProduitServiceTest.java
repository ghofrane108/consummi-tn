package com.boycott;

import com.boycott.dto.ProduitDTO;
import com.boycott.entity.Produit;
import com.boycott.repository.ProduitRepository;
import com.boycott.service.ProduitService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class ProduitServiceTest {

    @Autowired
    private ProduitService produitService;

    @Autowired
    private ProduitRepository produitRepo;

    @Test
    void testVerifierProduitBoycotte() {
        ProduitDTO.VerificationResult result = produitService.verifierParCodeBarre("5000112637939", null);
        assertNotNull(result);
        assertEquals("BOYCOTTE", result.getStatutBoycotte());
        assertFalse(result.getAlternatives().isEmpty(), "Doit proposer des alternatives");
    }

    @Test
    void testVerifierProduitNonBoycotte() {
        ProduitDTO.VerificationResult result = produitService.verifierParCodeBarre("TN001", null);
        assertNotNull(result);
        assertEquals("NON_BOYCOTTE", result.getStatutBoycotte());
        assertTrue(result.getAlternatives().isEmpty());
    }

    @Test
    void testRechercherParNom() {
        ProduitDTO.RechercheRequest req = new ProduitDTO.RechercheRequest("nom", "Coca", null);
        var results = produitService.rechercherProduits(req);
        assertFalse(results.isEmpty());
    }
}
