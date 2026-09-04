package com.dev.backend.service;

import com.dev.backend.entity.City;
import com.dev.backend.repository.CityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CityService {

    @Autowired
    private CityRepository cityRepository;

    public List<City> findAll(){
        return cityRepository.findAll();
    }

    public City create(City entity){
        //entity.setCreatedDate(LocalDateTime.now());
        return cityRepository.save(entity);
    }

    public City update(City entity){
        //entity.setUpdateDate(LocalDateTime.now());
        return cityRepository.save(entity);
    }

    public void delete(Long id){
        City entity = cityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("City not found with id: " + id));
        cityRepository.delete(entity);
    }


}
