package com.dev.backend.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Data;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "person")
@Data
public class Person {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    private String name;
    private String cpf;
    private String email;
    private String phone;
    private LocalDate birthDate;
    private String password;
    private String recoveryCode; // code for recovery password. Improve code verification with SecureRandom
    private LocalDateTime dateRecoveryCode;
    private String avatarUrl;
    private Integer points = 0;

    @OneToMany(mappedBy = "person", orphanRemoval = true, cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    @Setter(value = AccessLevel.NONE) // disable lombok's setter
    private List<PermissionPerson> permissionPeople;

    private LocalDateTime createdDate;
    private LocalDateTime updateDate;

     public void setPermissionPeople(List<PermissionPerson> pp){
         for(PermissionPerson p : pp){
             p.setPerson(this);
         }
         this.permissionPeople = pp;
     }

     @PrePersist
     private void beforePersist(){
         createdDate = LocalDateTime.now();
     }

     @PreUpdate
    private void beforeUpdate(){
         updateDate = LocalDateTime.now();
     }
}
