package com.chessApp.exception;

public class UsernameNotFoundForVerificationException extends RuntimeException {
    public UsernameNotFoundForVerificationException(String message) {
        super(message);
    }
}
