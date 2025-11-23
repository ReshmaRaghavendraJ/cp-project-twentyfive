package com.example.census.Controller;

import com.example.census.Entity.State;
import com.example.census.Repository.StateRepo;
import jakarta.persistence.Entity;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class StateController
{
    @Autowired
    StateRepo stateRepo;

    /* Add State Details */
    @PostMapping("/Addstate")
    public ResponseEntity<?> Addstate(@RequestBody State obj)
    {
        stateRepo.save(obj);
        return new ResponseEntity<>("State added Successfully", HttpStatus.OK);
    }

    /* Display All States */
    @GetMapping("/displayallstates")
    public ResponseEntity<?> displayallstates()
    {
        List<State> stateList=stateRepo.findAll();
        return new ResponseEntity<>(stateList,HttpStatus.OK);
    }

}
