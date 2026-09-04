package com.dev.backend.controller;

import com.dev.backend.entity.Product;
import com.dev.backend.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/product")
public class ProductController {

    @Autowired
    private ProductService productService;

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
