package com.example.census.Repository;

import com.example.census.Entity.City;
import com.example.census.Entity.State;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CityRepo extends JpaRepository<City,Integer>
{
    List<City> findByState1(State stateinfo);
}
