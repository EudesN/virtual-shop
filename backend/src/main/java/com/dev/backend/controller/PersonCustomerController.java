package com.dev.backend.controller;

import com.dev.backend.dto.PersonCustomerRequestDTO;
import com.dev.backend.entity.Person;
import com.dev.backend.service.PersonCustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/customer")
public class PersonCustomerController {

    @Autowired
    private PersonCustomerService personCustomerService;

    @PostMapping("/")
    public Person create(@RequestBody PersonCustomerRequestDTO entity){
        return personCustomerService.register(entity);
    }

}
