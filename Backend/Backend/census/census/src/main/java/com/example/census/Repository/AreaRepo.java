package com.example.census.Repository;

import com.example.census.Entity.Area;
import com.example.census.Entity.City;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AreaRepo extends JpaRepository<Area,Integer>
{
    List<Area> findByCity2(City cityinfo);
}
