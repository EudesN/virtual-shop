package com.dev.backend.dto;

import com.dev.backend.entity.City;
import com.dev.backend.entity.Person;
import lombok.Data;
import org.springframework.beans.BeanUtils;
import org.springframework.context.annotation.Bean;

@Data
public class PersonCustomerRequestDTO {

    private String name;
    private String cpf;
    private String email;
    private String address;
    private String cep;
    private City city;

    public Person converter(PersonCustomerRequestDTO personCustomerRequestDTO){
        Person person = new Person();
        BeanUtils.copyProperties    (personCustomerRequestDTO, person);
        return person;
    }
}
