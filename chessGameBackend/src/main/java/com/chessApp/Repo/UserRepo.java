package com.chessApp.Repo;

import com.chessApp.Models.UserAccount;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepo extends JpaRepository<UserAccount, Integer> {
    UserAccount findByUsername(String username);
    boolean existsByUsername(String username);
}
