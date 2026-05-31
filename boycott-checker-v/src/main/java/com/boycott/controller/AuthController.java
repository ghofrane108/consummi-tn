package com.boycott.controller;

import com.boycott.dto.AuthDTO;
import com.boycott.service.SessionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private SessionService sessionService;

    @PostMapping("/authentifier")
    public ResponseEntity<AuthDTO.LoginResponse> authentifier(@RequestBody AuthDTO.LoginRequest request) {
        AuthDTO.LoginResponse response = sessionService.authentifier(request);
        if (!response.isAccesAutorise()) return ResponseEntity.status(401).body(response);
        return ResponseEntity.ok(response);
    }
}
