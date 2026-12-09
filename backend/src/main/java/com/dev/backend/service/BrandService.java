package com.dev.backend.service;

import com.dev.backend.entity.Brand;
import com.dev.backend.repository.BrandRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BrandService {


    private final BrandRepository brandRepository;

    public List<Brand> findAll(){
        return brandRepository.findAll();
    }

    public Brand create(Brand entity){
        //entity.setCreatedDate(LocalDateTime.now());
        return brandRepository.save(entity);
    }

    public Brand update(Brand entity){
        //entity.setUpdateDate(LocalDateTime.now());
        return brandRepository.save(entity);
    }

    public void delete(Long id){
        Brand entity = brandRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        brandRepository.delete(entity);
    }

}
