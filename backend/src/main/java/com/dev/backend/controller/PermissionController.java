package com.dev.backend.controller;

import com.dev.backend.entity.Permission;
import com.dev.backend.service.PermissionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/permission")
public class PermissionController {

    private final PermissionService permissionService;

    @GetMapping("/")
    public List<Permission> findAll(){
        return permissionService.findAll();
    }

    @PostMapping("/")
    public Permission create(@RequestBody Permission entity){
        return permissionService.create(entity);
    }

    @PutMapping("/")
    public Permission update(@RequestBody Permission entity){
        return permissionService.update(entity);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> delete(@PathVariable("id") Long id){
        permissionService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
