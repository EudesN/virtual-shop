package com.dev.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Table(name = "permission")
@Data
public class Permission {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    private String name;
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
