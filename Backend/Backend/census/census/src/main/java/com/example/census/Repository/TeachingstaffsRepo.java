package com.example.census.Repository;

import com.example.census.Entity.Teachingstaffs;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TeachingstaffsRepo extends JpaRepository<Teachingstaffs,Integer>
{
    Optional<Teachingstaffs> findByEmailid(String emailid);
}
