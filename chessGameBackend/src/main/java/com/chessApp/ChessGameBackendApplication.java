package com.chessApp;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;

@SpringBootApplication
class ChessGameBackendApplication{
    public static void main(String[] args){
        SpringApplication.run(ChessGameBackendApplication.class,args);
    }
}