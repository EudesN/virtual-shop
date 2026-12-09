package com.dev.backend.service;

import com.dev.backend.dto.PersonCustomerRequestDTO;
import com.dev.backend.entity.Person;
import com.dev.backend.repository.PersonCustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class PersonCustomerService {


    private final PersonCustomerRepository personCustomerRepository;

    private final PermissionPersonService permissionPersonService;

    private final EmailService emailService;

    //create
    public Person register(PersonCustomerRequestDTO entity){
        Person person = new PersonCustomerRequestDTO().converter(entity);
        person.setCreatedDate(LocalDateTime.now());
        Person newEntity = personCustomerRepository.save(person);
        permissionPersonService.linkPersonPermissionCustomer(newEntity);
        //emailService.sendTextEmail(newEntity.getEmail(), "Registration in the online store","Your registration was successful. You will soon receive your access password by email.");
        Map<String, Object> propMap = new HashMap<>();
        propMap.put("name", newEntity.getName());
        propMap.put("message", "Your registration was successful. You will soon receive your access password by email.");
        emailService.sendEmailTemplate(newEntity.getEmail(), "Registration in the online store", propMap);

        return newEntity;
    }

}
