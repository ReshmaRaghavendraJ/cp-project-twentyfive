package com.example.census.Controller;

import com.example.census.Entity.City;
import com.example.census.Repository.CityRepo;
import com.example.census.Repository.StateRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class CityController
{
    @Autowired
    CityRepo cityRepo;

    @Autowired
    StateRepo stateRepo;

    /* Add City Details */
    @PostMapping("/addcity/{stateid}")
    public ResponseEntity<?> addcity(@PathVariable Integer stateid, @RequestBody City obj)
    {
        var stateinfo=stateRepo.findById(stateid).orElseThrow(()->new RuntimeException("Stateid not found"));
        obj.setState1(stateinfo);
        cityRepo.save(obj);
        return new ResponseEntity<>("State added Successfully", HttpStatus.OK);
    }

    /* Display All City Details */
    @GetMapping("/displayallcity")
    public ResponseEntity<?> displayallcity()
    {
        List<City> cityList=cityRepo.findAll();
        return new ResponseEntity<>(cityList,HttpStatus.OK);
    }

    /* Display Particular City */
    @GetMapping("/getcity/{stateid}")
    public ResponseEntity<?> getcity(@PathVariable Integer stateid)
    {
        var stateinfo=stateRepo.findById(stateid).orElseThrow(()->new RuntimeException("Stateid not found"));
        List<City> cityinfo=cityRepo.findByState1(stateinfo);
        return new ResponseEntity<>(cityinfo,HttpStatus.OK);

    }

}
