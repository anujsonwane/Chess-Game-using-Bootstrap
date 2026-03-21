package com.chessApp.Models;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name ="useraccount")
public class UserAccount {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    @NotBlank(message = "Username is required")
    @Column(unique = true, nullable = false)
    private String username;
    @NotBlank(message = "Password is required")
    @Column(nullable = false)
    private String password;
    @NotBlank(message = "firstname is required")
    @Column(nullable = false)
    private String firstname;
    @Column(nullable = false)
    private String lastname;
    @NotBlank(message = "Email is required")
    @Email(message = "Email is not valid")
    @Column(nullable = false)
    private String gmail;
    private String address;
}
