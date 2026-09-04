package com.dev.backend.service;

import com.dev.backend.entity.Product;
import com.dev.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;


    public List<Product> findAll(){
        return productRepository.findAll();
    }

    public Product create(Product entity){
        //entity.setCreatedDate(LocalDateTime.now());
        return productRepository.save(entity);
    }

    public Product update(Product entity){
        //entity.setUpdateDate(LocalDateTime.now());
        return productRepository.save(entity);
    }

    public void delete(Long id){
        Product entity = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        productRepository.delete(entity);
    }
}
