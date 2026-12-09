package com.dev.backend.controller;

import com.dev.backend.entity.City;
import com.dev.backend.service.CityService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/city")
public class CityController {


    private final CityService cityService;

    @GetMapping("/")
    public List<City> findAll(){
        return cityService.findAll();
    }

    @PostMapping("/")
    public City create(@RequestBody City entity){
        return cityService.create(entity);
    }

    @PutMapping("/")
    public City update(@RequestBody City entity){
        return cityService.update(entity);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> delete(@PathVariable("id") Long id){
        cityService.delete(id);
        return ResponseEntity.noContent().build();
    }



}
