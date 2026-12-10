package com.dev.backend.dto;

import com.dev.backend.entity.Person;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import org.hibernate.validator.constraints.br.CPF;

public record PersonCustomerRequestDTO(
        @NotBlank String name,
        @NotBlank @CPF String cpf,
        @NotBlank @Email String email,
        @NotBlank @Pattern(regexp = "^\\d{10,11}$")String phone,
        @NotBlank @Size(min=8,max = 70) String password
) {
    public Person toEntity(){
        Person person = new Person();
        person.setName(this.name);
        person.setCpf(this.cpf);
        person.setEmail(this.email);
        person.setPhone(this.phone);
        person.setPassword(this.password);

        return person;
    }
}
