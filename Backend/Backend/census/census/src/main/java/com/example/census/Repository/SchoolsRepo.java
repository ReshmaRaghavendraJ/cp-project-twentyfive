package com.example.census.Repository;

import com.example.census.Entity.City;
import com.example.census.Entity.Schools;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SchoolsRepo extends JpaRepository<Schools,Integer>
{
    List<Schools> findByArea2_City2(City cityinfo);
}
