package com.dev.backend.service;

import com.dev.backend.entity.Product;
import com.dev.backend.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;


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
