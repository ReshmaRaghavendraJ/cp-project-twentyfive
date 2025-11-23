package com.example.census.Repository;

import com.example.census.Entity.Censusstaffs;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CensusstaffsRepo extends JpaRepository<Censusstaffs,Integer>
{
    Optional<Censusstaffs> findByEmailid(String emailid);
}
