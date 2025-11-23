package com.example.census.Controller;

import com.example.census.Entity.Censusstaffs;
import com.example.census.Repository.CensusstaffsRepo;
import com.example.census.Repository.CityRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@CrossOrigin("*")

public class CensusstaffsController
{
    @Autowired
    CensusstaffsRepo censusstaffsRepo;

    @Autowired
    CityRepo cityRepo;

    /* Censusstaffs Login Check */
    @GetMapping("/censusstaffslogincheck/{emailid}/{password}")
    public ResponseEntity<?> censusstaffslogincheck(@PathVariable String emailid, @PathVariable String password)
    {
        Optional<Censusstaffs> censusstaffsOptional=censusstaffsRepo.findByEmailid(emailid);
        if(!censusstaffsOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid not found", HttpStatus.NOT_FOUND);
        }
        var censusstaffsinfo=censusstaffsOptional.get();
        if(censusstaffsinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(censusstaffsinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.UNAUTHORIZED);
        }
    }

    /* Add Census Staffs Details */
    @PostMapping("/addcensusustaffs/{cityid}")
    public ResponseEntity<?> addcensusustaffs(@PathVariable Integer cityid,@RequestBody Censusstaffs obj)
    {
        var cityinfo=cityRepo.findById(cityid).orElseThrow(()->new RuntimeException("Cityid not found"));
        obj.setCity3(cityinfo);
        censusstaffsRepo.save(obj);
        return new ResponseEntity<>("Censusstaffs added Successfully",HttpStatus.OK);
    }

    /* Dispaly Particular Censusstaffs Details */
    @GetMapping("/getcensusstaffs/{censusstaffsid}")
    public ResponseEntity<?> getcensusstaffs(@PathVariable Integer censusstaffsid)
    {
        var censusstaffsinfo=censusstaffsRepo.findById(censusstaffsid).orElseThrow(()->new RuntimeException("Censusstaffsid not found"));
        return new ResponseEntity<>(censusstaffsinfo,HttpStatus.OK);
    }

    /* Update Password */
    @PutMapping("updatepassword/{censusstaffsid}")
    public ResponseEntity<?> updatepassword(@PathVariable Integer censusstaffsid,@RequestBody Censusstaffs obj)
    {
        var censusstaffsinfo=censusstaffsRepo.findById(censusstaffsid).orElseThrow(()->new RuntimeException("Censusstaffsid not found"));
        censusstaffsinfo.setPassword(obj.getPassword());
        censusstaffsRepo.save(censusstaffsinfo);
        return new ResponseEntity<>("Password Updated Successfully",HttpStatus.OK);
    }
}
