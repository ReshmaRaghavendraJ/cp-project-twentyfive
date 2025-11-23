package com.example.census.Controller;

import com.example.census.Entity.Admin;
import com.example.census.Repository.AdminRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@CrossOrigin("*")

public class AdminController
{
    @Autowired
    AdminRepo adminRepo;

    /* Admin Login Check */
    @GetMapping("/adminlogincheck/{emailid}/{password}")
    public ResponseEntity<?> adminlogincheck(@PathVariable String emailid,@PathVariable String password)
    {
        Optional<Admin> adminOptional=adminRepo.findByEmailid(emailid);
        if(!adminOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid not found", HttpStatus.NOT_FOUND);
        }
        var admininfo=adminOptional.get();
        if(admininfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(admininfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.UNAUTHORIZED);
        }
    }


}
