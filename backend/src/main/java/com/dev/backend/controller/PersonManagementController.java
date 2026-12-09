package com.dev.backend.controller;

import com.dev.backend.entity.Person;
import com.dev.backend.service.PersonManagementService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/person-management")
public class PersonManagementController {


    private final PersonManagementService personManagementService;

    @PostMapping("/password-code")
    public String recoverCode(@RequestBody Person person){
        return personManagementService.requestCode(person.getEmail());
    }

    @PostMapping("/password-change")
    public String changePassword(@RequestBody Person person){
        return personManagementService.changePassword(person);
    }

}
