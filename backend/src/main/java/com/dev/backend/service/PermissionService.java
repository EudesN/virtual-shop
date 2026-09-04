package com.dev.backend.service;

import com.dev.backend.entity.Permission;
import com.dev.backend.repository.PermissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class PermissionService {

    @Autowired
    PermissionRepository permissionRepository;

    public List<Permission> findAll(){
        return permissionRepository.findAll();
    }

    public Permission create(Permission entity){
        //entity.setCreatedDate(LocalDateTime.now());
        return permissionRepository.save(entity);
    }

    public Permission update(Permission entity){
        //entity.setUpdateDate(LocalDateTime.now());
        return permissionRepository.save(entity);
    }

    public void delete(Long id){
        Permission entity = permissionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Permission not found with id: " + id));
        permissionRepository.delete(entity);
    }

}
