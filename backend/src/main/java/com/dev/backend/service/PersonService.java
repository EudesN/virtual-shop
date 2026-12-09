package com.dev.backend.service;

import com.dev.backend.entity.Person;
import com.dev.backend.repository.PersonRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PersonService {


    private final PersonRepository personRepository;

    public List<Person> findAll(){
        return personRepository.findAll();
    }

    public Person create(Person entity){
        //entity.setCreatedDate(LocalDateTime.now());
        return personRepository.save(entity);
    }

    public Person update(Person entity){
        //entity.setUpdateDate(LocalDateTime.now());
        return personRepository.save(entity);
    }

    public void delete(Long id){
        Person entity = personRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Person not found with id: " + id));
        personRepository.delete(entity);
    }
}
