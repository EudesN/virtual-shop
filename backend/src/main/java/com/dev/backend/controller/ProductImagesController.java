package com.dev.backend.controller;

import com.dev.backend.entity.ProductImages;
import com.dev.backend.service.ProductImagesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/productImages")
public class ProductImagesController {

    @Autowired
    private ProductImagesService productImagesService;

    @GetMapping("/")
    public List<ProductImages> findAll(){
        return productImagesService.findAll();
    }

    @PostMapping("/")
    public ProductImages create(@RequestParam(name = "idProduct") Long idProduct,
                                @RequestParam(name = "file") MultipartFile file){
        return productImagesService.create(idProduct, file);
    }

    @PutMapping("/")
    public ProductImages update(@RequestBody ProductImages entity){
        return productImagesService.update(entity);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> delete(@PathVariable("id") Long id){
        productImagesService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
