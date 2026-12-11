package com.dev.backend.controller;

import com.dev.backend.dto.PersonCustomerRequestDTO;
import com.dev.backend.dto.PersonResponseDTO;
import com.dev.backend.service.PersonCustomerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/customer")
public class PersonCustomerController {


    private final PersonCustomerService personCustomerService;

    @PostMapping("/")
    public PersonResponseDTO create(@Valid @RequestBody PersonCustomerRequestDTO entity){
        return PersonResponseDTO.from(personCustomerService.register(entity));
    }

}
