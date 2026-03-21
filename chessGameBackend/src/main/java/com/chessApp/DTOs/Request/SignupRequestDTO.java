package com.chessApp.DTOs.Request;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SignupRequestDTO {
    String username;
    String password;
    String firstname;
    String lastname= null;
    String email;
    String address=null;
}
