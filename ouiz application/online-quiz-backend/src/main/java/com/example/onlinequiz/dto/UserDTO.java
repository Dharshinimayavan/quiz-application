package com.example.onlinequiz.dto;

import lombok.Data;

/**
 * DTO for user information (no password exposed).
 */
@Data
public class UserDTO {
    private Long id;
    private String name;
    private String email;
    private String role;
}
