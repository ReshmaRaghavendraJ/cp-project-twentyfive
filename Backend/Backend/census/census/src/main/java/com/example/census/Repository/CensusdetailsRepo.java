package com.example.census.Repository;

import com.example.census.Entity.Censusdetails;
import com.example.census.Entity.City;
import com.example.census.Entity.State;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CensusdetailsRepo extends JpaRepository<Censusdetails,Integer>
{
    List<Censusdetails> findByArea3_City2(City cityinfo);

    List<Censusdetails> findByArea3_City2_State1(State stateinfo);
}
