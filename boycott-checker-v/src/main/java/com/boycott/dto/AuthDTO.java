package com.boycott.dto;

public class AuthDTO {

    public static class LoginRequest {
        private String email;
        private String password;
        public LoginRequest() {}
        public LoginRequest(String email, String password) { this.email = email; this.password = password; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class LoginResponse {
        private boolean accesAutorise;
        private String role;
        private Integer userId;
        public LoginResponse() {}
        public LoginResponse(boolean accesAutorise, String role, Integer userId) {
            this.accesAutorise = accesAutorise; this.role = role; this.userId = userId;
        }
        public boolean isAccesAutorise() { return accesAutorise; }
        public void setAccesAutorise(boolean b) { this.accesAutorise = b; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
        public Integer getUserId() { return userId; }
        public void setUserId(Integer userId) { this.userId = userId; }
    }
}
