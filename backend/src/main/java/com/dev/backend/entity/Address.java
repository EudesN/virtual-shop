package com.dev.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name="address")
@Data
public class Address {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @ManyToOne
    @JoinColumn(name="id_person")
    private Person person;

    private String tag;
    private String fullName;
    private String phone;
    private String cep;
    private String street;
    private String addressNumber;
    private String complement;
    private String neighborhood;

    @ManyToOne
    @JoinColumn(name= "id_city")
    private City city;

    private Boolean isDefault;
}
