package com.dev.backend.service;

import com.dev.backend.entity.Person;
import com.dev.backend.repository.PersonRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.Duration;
import java.time.LocalDateTime;

@Service
public class PersonManagementService {

    private final SecureRandom random = new SecureRandom();

    @Autowired
    private PersonRepository personRepository;


    @Autowired
    private EmailService emailService;

    public String requestCode(String email){
        Person person = personRepository.findByEmail(email);

        if(person != null){
            String code = String.valueOf(random.nextInt(900000) + 100000);

            person.setRecoveryCode(code);
            person.setDateRecoveryCode(LocalDateTime.now());
            personRepository.save(person);
            emailService.sendTextEmail(person.getEmail(), "Password recovery code",
                    "Hi, your password recovery code is: " + person.getRecoveryCode());
            return "Code sent";
        } else{
            return "Person not found";
        }

    }

    public String changePassword(Person person){
        Person dataPerson = personRepository.findByEmailAndRecoveryCode(person.getEmail(), person.getRecoveryCode());

        if(dataPerson != null){
            Duration expiration = Duration.between(dataPerson.getDateRecoveryCode(), LocalDateTime.now());

            if(expiration.toMinutes() < 15){
                // adicionar o spring security para criptografar a senha
                dataPerson.setPassword(person.getPassword());
                dataPerson.setRecoveryCode(null);
                dataPerson.setDateRecoveryCode(null);
                personRepository.save(dataPerson);
                return "password changed successfully";
            } else {
                return "Time expired! Request a new code";
            }
        } else {
            return "User,email or code not found";
        }
    }


}
