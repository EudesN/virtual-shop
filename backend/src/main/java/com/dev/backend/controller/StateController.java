package com.dev.backend.controller;

import com.dev.backend.entity.State;
import com.dev.backend.service.StateService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/state")
public class StateController {


    private final StateService stateService;

    @GetMapping("/")
    @CrossOrigin("http://localhost:3000")
    public List<State> findAll(){
        return stateService.findAll();
    }

    @PostMapping("/")
    @CrossOrigin("http://localhost:3000")
    public State create(@RequestBody State entity){
        return stateService.create(entity);
    }

    @PutMapping("/")
    @CrossOrigin("http://localhost:3000")
    public State update(@RequestBody State entity){
        return stateService.update(entity);
    }

    @DeleteMapping("/{id}")
    @CrossOrigin("http://localhost:3000")
    public ResponseEntity<Void> delete(@PathVariable("id") Long id){
        stateService.delete(id);
        return ResponseEntity.noContent().build(); //204
    }


}
