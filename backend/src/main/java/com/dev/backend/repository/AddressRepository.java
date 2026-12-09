package com.dev.backend.repository;

import com.dev.backend.entity.Address;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AddressRepository extends JpaRepository<Address, Long> {

    //listar todos os endereços a partir do id de um úsuário
    Address findByPersonId(Long personId);

    Optional<Address> findByPersonIdAndIsDefaultTrue(Long personId);
    Optional<Address> findByPersonIdAndIsDefaultTrue(Long personId);

}
