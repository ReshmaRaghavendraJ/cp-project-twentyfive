package com.example.census.Controller;

import com.example.census.Entity.Area;
import com.example.census.Repository.AreaRepo;
import com.example.census.Repository.CityRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class AreaController
{
    @Autowired
    AreaRepo areaRepo;

    @Autowired
    CityRepo cityRepo;

    /* Add Areas */
    @PostMapping("/addareas/{cityid}")
    public ResponseEntity<?> addareas(@PathVariable Integer cityid, @RequestBody Area obj)
    {
        var cityinfo=cityRepo.findById(cityid).orElseThrow(()->new RuntimeException("Cityid not found"));
        obj.setCity2(cityinfo);
        areaRepo.save(obj);
        return new ResponseEntity<>("Area Added Successfully", HttpStatus.OK);
    }

    /* Display All Areas */
    @GetMapping("/displayallareas")
    public ResponseEntity<?> displayallareas()
    {
        List<Area> areaList=areaRepo.findAll();
        return new ResponseEntity<>(areaList,HttpStatus.OK);
    }

    /* Dispaly Area */
    @GetMapping("/getarea/{cityid}")
    public ResponseEntity<?> getarea(@PathVariable Integer cityid)
    {
        var cityinfo=cityRepo.findById(cityid).orElseThrow(()->new RuntimeException("cityid not found"));
        List<Area> areaList=areaRepo.findByCity2(cityinfo);
        return new ResponseEntity<>(areaList,HttpStatus.OK);
    }

}
