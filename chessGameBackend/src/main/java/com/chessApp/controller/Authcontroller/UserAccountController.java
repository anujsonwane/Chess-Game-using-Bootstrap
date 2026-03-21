package com.chessApp.controller.Authcontroller;

import com.chessApp.DTOs.Response.ApiResponseDTO;
import com.chessApp.DTOs.Response.AuthResponseDTO;
import com.chessApp.DTOs.Response.TokenResponseDTO;
import com.chessApp.DTOs.Request.SignupRequestDTO;
import com.chessApp.DTOs.Request.UserAccountRequestDTO;
import com.chessApp.Models.UserAccount;
import com.chessApp.Services.JwtService;
import com.chessApp.Services.UserAccountService;
import com.chessApp.mapper.UserAccountMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class UserAccountController {

    private final UserAccountService userAccountService;
    private final UserAccountMapper userAccountMapper;
    private final JwtService jwtService;

    public UserAccountController(UserAccountService userAccountService, UserAccountMapper userAccountMapper, JwtService jwtService) {
        this.userAccountMapper = userAccountMapper;
        this.userAccountService = userAccountService;
        this.jwtService = jwtService;
    }

    @PostMapping("/verify")
    public ResponseEntity<ApiResponseDTO<TokenResponseDTO>> verifyUser(@RequestBody UserAccountRequestDTO request) {
        UserAccount requestUser = userAccountMapper.toEntity(request);
        UserAccount user = userAccountService.verifyUser(requestUser);
        TokenResponseDTO response = new TokenResponseDTO(
                jwtService.generateToken(user.getUsername()),
                "Bearer",
                jwtService.getExpirationMs()
        );
        return ResponseEntity.ok(new ApiResponseDTO<>(true, "User verified successfully", response));
    }

    @PostMapping("/signup")
    public ResponseEntity<ApiResponseDTO<AuthResponseDTO>> signup(@RequestBody SignupRequestDTO request) {
        UserAccount user = userAccountMapper.toEntity(request);
        UserAccount savedUser = userAccountService.createUser(user);
        AuthResponseDTO response = userAccountMapper.toAuthResponse(savedUser);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponseDTO<AuthResponseDTO>(true, "User created Successfully", response));
    }
}
