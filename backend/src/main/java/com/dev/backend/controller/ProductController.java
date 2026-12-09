package com.dev.backend.controller;

import com.dev.backend.entity.Product;
import com.dev.backend.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/product")
public class ProductController {


    private final ProductService productService;

    @GetMapping("/")
    public List<Product> findAll(){
        return productService.findAll();
    }

    @PostMapping("/")
    public Product create(@RequestBody Product entity){
        return productService.create(entity);
    }

    @PutMapping("/")
    public Product update(@RequestBody Product entity){
        return productService.update(entity);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> delete(@PathVariable("id") Long id){
        productService.delete(id);
        return ResponseEntity.noContent().build();
    }

}
