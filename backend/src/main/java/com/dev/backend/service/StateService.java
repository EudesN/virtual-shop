package com.dev.backend.service;

import com.dev.backend.entity.State;
import com.dev.backend.repository.StateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StateService {

    private final StateRepository stateRepository;


    public List<State> findAll(){
        return stateRepository.findAll();
    }

    public State create(State entity){
        //entity.setCreatedDate(LocalDateTime.now());
        return stateRepository.save(entity);
    }

    public State update(State entity){
        //entity.setUpdateDate(LocalDateTime.now());
        return stateRepository.save(entity);
    }

    public void delete(Long id){
        State entity = stateRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("State not found with id: " + id));
        stateRepository.delete(entity);
    }

}
