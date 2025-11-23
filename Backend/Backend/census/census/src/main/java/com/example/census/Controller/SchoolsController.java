package com.example.census.Controller;

import com.example.census.Entity.Schools;
import com.example.census.Repository.AreaRepo;
import com.example.census.Repository.CityRepo;
import com.example.census.Repository.SchoolsRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class SchoolsController
{
    @Autowired
    SchoolsRepo schoolsRepo;

    @Autowired
    AreaRepo areaRepo;

    @Autowired
    CityRepo cityRepo;

    /* Add Schools Details */
    @PostMapping("/addschools/{areaid}")
    public ResponseEntity<?> addschools(@PathVariable Integer areaid, @RequestBody Schools obj)
    {
        var areainfo=areaRepo.findById(areaid).orElseThrow(()->new RuntimeException("Areaid not found"));
        obj.setArea2(areainfo);
        schoolsRepo.save(obj);
        return new ResponseEntity<>("Schools added Successfully", HttpStatus.OK);
    }

    /* Display All Schools Details */
    @GetMapping("/displayallschools")
    public ResponseEntity<?> displayallschools()
    {
        List<Schools> schoolsList=schoolsRepo.findAll();
        return new ResponseEntity<>(schoolsList,HttpStatus.OK);
    }

    /* Display Particular Schools */
    @GetMapping("/getschools/{cityid}")
    public ResponseEntity<?> getschools(@PathVariable Integer cityid)
    {
        var cityinfo=cityRepo.findById(cityid).orElseThrow(()->new RuntimeException("Cityid not found"));
        List<Schools> schoolsList=schoolsRepo.findByArea2_City2(cityinfo);
        return new ResponseEntity<>(schoolsList,HttpStatus.OK);
    }

}
