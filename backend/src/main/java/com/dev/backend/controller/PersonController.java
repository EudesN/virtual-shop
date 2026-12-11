package com.dev.backend.controller;

import com.dev.backend.dto.PersonResponseDTO;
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
    public List<PersonResponseDTO> findAll(){
        return personService.findAll().stream().map(PersonResponseDTO::from).toList();
    }

    @PostMapping("/")
    public PersonResponseDTO create(@RequestBody Person entity){
        return PersonResponseDTO.from(personService.create(entity));
    }

    @PutMapping("/")
    public PersonResponseDTO update(@RequestBody Person entity){
        return PersonResponseDTO.from(personService.update(entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> delete(@PathVariable("id") Long id){
        personService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
