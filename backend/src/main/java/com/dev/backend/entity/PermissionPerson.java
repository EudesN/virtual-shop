package com.dev.backend.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Table(name = "permission_person")
@Data
public class PermissionPerson {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "id_person")
    @JsonIgnore
    private Person person;

    @ManyToOne
    @JoinColumn(name = "id_permission")
    private Permission permission;

    private LocalDateTime createdDate;
    private LocalDateTime updateDate;
}
