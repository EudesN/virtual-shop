package com.dev.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Table(name = "product")
@Data
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    private String shortDescription;
    private String detailedDescription;
    private Double costValue;
    private Double saleValue;

    @ManyToOne
    @JoinColumn(name = "idBrand")
    private Brand brand;
    @ManyToOne
    @JoinColumn(name = "idCategory")
    private Category category;

    private LocalDateTime createdDate;
    private LocalDateTime updateDate;

    @PrePersist
    private void beforePersist(){
        createdDate = LocalDateTime.now();
    }

    @PreUpdate
    private void beforeUpdate(){
        updateDate = LocalDateTime.now();
    }
}
