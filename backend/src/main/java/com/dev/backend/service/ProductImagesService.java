package com.dev.backend.service;

import com.dev.backend.entity.Product;
import com.dev.backend.entity.ProductImages;
import com.dev.backend.repository.ProductImagesRepository;
import com.dev.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ProductImagesService {

    @Autowired
    private ProductImagesRepository productImagesRepository;

    @Autowired
    private ProductRepository productRepository;

    @Value("${upload.directory}")
    private String uploadDirectory;

    public List<ProductImages> findAll(){
        return productImagesRepository.findAll();
    }


    public ProductImages create(Long idProduct, MultipartFile file){
        Product product = productRepository.findById(idProduct)
                .orElseThrow(() -> new RuntimeException("Product not found with id:" + idProduct));
        ProductImages object = new ProductImages();

        if(file.isEmpty()){
            throw new RuntimeException("File is empty!");
        }

        try{
            byte[] bytes = file.getBytes();
            String imageName = product.getId() + "_" + file.getOriginalFilename();

            Path path = Paths.get(uploadDirectory);

            // creates a directory in the path if it doesn't already exist
            if(!Files.exists(path)){
                Files.createDirectories(path);
            }

            Path filepath = path.resolve(imageName);

            Files.write(filepath, bytes);
            object.setName(imageName);

        } catch (IOException e){
            throw new RuntimeException("Error saving image file!");
        }
        object.setProduct(product);
        //object.setCreatedDate(LocalDateTime.now());
        return productImagesRepository.save(object);
    }
    public ProductImages create(ProductImages entity){
        //entity.setCreatedDate(LocalDateTime.now());
        return productImagesRepository.save(entity);
    }

    public ProductImages update(ProductImages entity){
        //entity.setUpdateDate(LocalDateTime.now());
        return productImagesRepository.save(entity);
    }

    public void delete(Long id){
        ProductImages entity = productImagesRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product image not found with id: " + id));

        try{
            Path filePath = Paths.get(uploadDirectory).resolve(entity.getName());
            Files.deleteIfExists(filePath);
            productImagesRepository.delete(entity);
        } catch (IOException e){
            throw new RuntimeException("Error delete image file!");
        }
    }
}
