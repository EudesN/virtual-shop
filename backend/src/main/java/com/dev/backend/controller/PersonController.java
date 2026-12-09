package com.dev.backend.controller;

import com.dev.backend.entity.Person;
import com.dev.backend.service.PersonService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/person")
public class PersonController {

    private final PersonService personService;

    @GetMapping("/")
    public List<Person> findAll(){
        return personService.findAll();
    }

    @PostMapping("/")
    public Person create(@RequestBody Person entity){
        return personService.create(entity);
    }

    @PutMapping("/")
    public Person update(@RequestBody Person entity){
        return personService.update(entity);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> delete(@PathVariable("id") Long id){
        personService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
