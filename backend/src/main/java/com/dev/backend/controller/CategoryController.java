package com.dev.backend.controller;

import com.dev.backend.entity.Category;
import com.dev.backend.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/category")
public class CategoryController {


    private final CategoryService categoryService;

    @GetMapping("/")
    public List<Category> findAll(){
        return categoryService.findAll();
    }

    @PostMapping("/")
    public Category create(@RequestBody Category entity){
        return categoryService.create(entity);
    }

    @PutMapping("/")
    public Category update(@RequestBody Category entity){
        return categoryService.update(entity);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable("id") Long id){
        categoryService.delete(id);
        return ResponseEntity.noContent().build();
    }



}
