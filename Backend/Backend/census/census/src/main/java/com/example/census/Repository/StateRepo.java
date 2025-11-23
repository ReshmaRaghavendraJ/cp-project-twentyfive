package com.example.census.Repository;

import com.example.census.Entity.State;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StateRepo extends JpaRepository<State,Integer>
{

}
