package com.boycott.scraping;

import com.boycott.entity.Marque;
import com.boycott.entity.Produit;
import com.boycott.repository.MarqueRepository;
import com.boycott.repository.ProduitRepository;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
public class ScrapingService {

    @Autowired
    private ProduitRepository produitRepo;
    @Autowired
    private MarqueRepository marqueRepo;

    private static final String SOURCE_URL = "https://www.bdnaash.com/en/products";

    public List<Produit> extraireProduitsBoycottesDepuisSource() throws IOException {
        Document doc = Jsoup.connect(SOURCE_URL).userAgent("Mozilla/5.0").timeout(10_000).get();
        List<Produit> listeExtraits = new ArrayList<>();
        Elements rows = doc.select("table tbody tr");

        for (Element row : rows) {
            Elements cols = row.select("td");
            if (cols.size() < 2) continue;
            String nomProduit = cols.get(0).text().trim();
            String nomMarque = cols.get(1).text().trim();
            if (nomProduit.isEmpty()) continue;
            if (!produitRepo.findByNomContainingIgnoreCase(nomProduit).isEmpty()) continue;

            Marque marque = marqueRepo.findAll().stream()
                    .filter(m -> m.getNom().equalsIgnoreCase(nomMarque))
                    .findFirst().orElseGet(() -> {
                        Marque m = new Marque();
                        m.setNom(nomMarque);
                        m.setCollaborateurIsrael(true);
                        return marqueRepo.save(m);
                    });

            Produit p = new Produit();
            p.setNom(nomProduit);
            p.setStatutBoycotte("BOYCOTTE");
            p.setMarque(marque);
            listeExtraits.add(produitRepo.save(p));
        }
        return listeExtraits;
    }

    public List<Produit> importerDepuisDonneesSimulees() {
        String[][] data = {
                {"Coca-Cola", "Coca-Cola Company"}, {"McDonald's", "McDonald's Corp"},
                {"Nestlé", "Nestlé SA"}, {"Starbucks", "Starbucks Corp"},
                {"HP Laptop", "Hewlett-Packard"}, {"Intel Core i7", "Intel Corp"},
        };
        List<Produit> importes = new ArrayList<>();
        for (String[] d : data) {
            if (!produitRepo.findByNomContainingIgnoreCase(d[0]).isEmpty()) continue;
            Marque marque = new Marque();
            marque.setNom(d[1]);
            marque.setCollaborateurIsrael(true);
            marqueRepo.save(marque);
            Produit p = new Produit();
            p.setNom(d[0]);
            p.setStatutBoycotte("BOYCOTTE");
            p.setMarque(marque);
            importes.add(produitRepo.save(p));
        }
        return importes;
    }
}
