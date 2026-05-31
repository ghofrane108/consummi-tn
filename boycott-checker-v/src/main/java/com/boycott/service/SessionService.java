package com.boycott.service;

import com.boycott.dto.AuthDTO;
import com.boycott.entity.Administrateur;
import com.boycott.entity.Utilisateur;
import com.boycott.repository.AdministrateurRepository;
import com.boycott.repository.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class SessionService {

    @Autowired
    private AdministrateurRepository adminRepo;

    @Autowired
    private UtilisateurRepository utilisateurRepo;

    public AuthDTO.LoginResponse authentifier(AuthDTO.LoginRequest request) {
        Optional<Administrateur> admin = adminRepo.findByEmailAndPassword(request.getEmail(), request.getPassword());
        if (admin.isPresent()) {
            return new AuthDTO.LoginResponse(true, "ADMIN", admin.get().getId());
        }
        Optional<Utilisateur> utilisateur = utilisateurRepo.findByEmail(request.getEmail());
        if (utilisateur.isPresent()) {
            return new AuthDTO.LoginResponse(true, "USER", utilisateur.get().getId());
        }
        return new AuthDTO.LoginResponse(false, null, null);
    }
}
