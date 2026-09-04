package com.dev.backend.service;

import com.dev.backend.entity.Category;
import com.dev.backend.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CategoryService {

    @Autowired
    CategoryRepository categoryRepository;

    public List<Category> findAll(){
        return categoryRepository.findAll();
    }

    public Category create(Category entity){
        //entity.setCreatedDate(LocalDateTime.now());
        return categoryRepository.save(entity);
    }

    public Category update(Category entity){
        //entity.setUpdateDate(LocalDateTime.now());
        return categoryRepository.save(entity);
    }

    public void delete(Long id){
        Category entity = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + id));
        categoryRepository.delete(entity);
    }

}
