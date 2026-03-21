package com.chessApp.Services;

import com.chessApp.Models.UserAccount;
import com.chessApp.Repo.UserRepo;
import com.chessApp.exception.InvalidPasswordException;
import com.chessApp.exception.UsernameAlreadyExistsException;
import com.chessApp.exception.UsernameNotFoundForVerificationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserAccountService {
    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;

    public UserAccountService(UserRepo userRepo, PasswordEncoder passwordEncoder) {
        this.userRepo = userRepo;
        this.passwordEncoder = passwordEncoder;
    }

    public UserAccount createUser(UserAccount request) {
        if (userRepo.existsByUsername(request.getUsername())) {
            throw new UsernameAlreadyExistsException("Username is already used before. Please choose another username.");
        }
        request.setPassword(passwordEncoder.encode(request.getPassword()));
        return userRepo.save(request);
    }

    public UserAccount verifyUser(UserAccount verifyUser) {
        UserAccount user = userRepo.findByUsername(verifyUser.getUsername());
        if (user == null) {
            throw new UsernameNotFoundForVerificationException("Username is not present.");
        }
        if (!passwordEncoder.matches(verifyUser.getPassword(), user.getPassword())) {
            throw new InvalidPasswordException("Password is incorrect.");
        }
        return user;
    }
}
