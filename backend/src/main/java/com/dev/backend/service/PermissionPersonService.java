package com.dev.backend.service;

import com.dev.backend.entity.Permission;
import com.dev.backend.entity.PermissionPerson;
import com.dev.backend.entity.Person;
import com.dev.backend.repository.PermissionPersonRepository;
import com.dev.backend.repository.PermissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class PermissionPersonService {

    @Autowired
    PermissionPersonRepository permissionPersonRepository;

    @Autowired
    private PermissionRepository permissionRepository;

    public void linkPersonPermissionCustomer(Person person){
        List<Permission> permissionList = permissionRepository.findByName("customer");

        if(permissionList.size() > 0){
            PermissionPerson permissionPerson = new PermissionPerson();
            permissionPerson.setPerson(person);
            permissionPerson.setPermission(permissionList.get(0));
            permissionPerson.setCreatedDate(LocalDateTime.now());
            permissionPersonRepository.save(permissionPerson);
        }
    }

}
