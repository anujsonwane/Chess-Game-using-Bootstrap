package com.chessApp.mapper;

import com.chessApp.DTOs.Response.AuthResponseDTO;
import com.chessApp.DTOs.Request.SignupRequestDTO;
import com.chessApp.DTOs.Request.UserAccountRequestDTO;
import com.chessApp.Models.UserAccount;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface UserAccountMapper {

    @Mapping(target = "name", source = "firstname")
    AuthResponseDTO toAuthResponse(UserAccount user);

    @Mapping(target = "id", ignore = true)
    UserAccount toEntity(UserAccountRequestDTO request);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "gmail", source = "email")
    UserAccount toEntity(SignupRequestDTO request);
}
