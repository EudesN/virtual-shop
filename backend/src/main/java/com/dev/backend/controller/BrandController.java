package com.dev.backend.controller;

import com.dev.backend.entity.Brand;
import com.dev.backend.service.BrandService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/brand")
public class BrandController {

    private final BrandService brandService;

    @GetMapping("/")
    public List<Brand> findAll(){
        return brandService.findAll();
    }

    @PostMapping("/")
    public Brand create(@RequestBody Brand entity){
        return brandService.create(entity);
    }

    @PutMapping("/")
    public Brand update(@RequestBody Brand entity){
        return brandService.update(entity);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> delete(@PathVariable("id") Long id){
        brandService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
