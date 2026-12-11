package com.dev.backend.dto;

import com.dev.backend.entity.Person;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record PersonResponseDTO (
        Long id,
        String name,
        String email,
        String phone,
        String cpf,
        LocalDate birthDate,
        LocalDateTime createdDate

){
    public static PersonResponseDTO from(Person person){
        return new PersonResponseDTO(
                person.getId(),
                person.getName(),
                person.getEmail(),
                person.getPhone(),
                person.getCpf(),
                person.getBirthDate(),
                person.getCreatedDate()
        );
    }
}
