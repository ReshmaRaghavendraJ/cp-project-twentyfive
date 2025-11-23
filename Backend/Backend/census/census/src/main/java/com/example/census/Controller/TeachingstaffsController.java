package com.example.census.Controller;

import com.example.census.Entity.Censusstaffs;
import com.example.census.Entity.Teachingstaffs;
import com.example.census.Repository.SchoolsRepo;
import com.example.census.Repository.TeachingstaffsRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")

public class TeachingstaffsController
{
    @Autowired
    TeachingstaffsRepo teachingstaffsRepo;

    @Autowired
    SchoolsRepo schoolsRepo;

    /* Teaching Staffs Login Check */
    @GetMapping("/teachingstaffslogincheck/{emailid}/{password}")
    public ResponseEntity<?> teachingstaffslogincheck(@PathVariable String emailid, @PathVariable String password)
    {
        Optional<Teachingstaffs> teachingstaffsOptional=teachingstaffsRepo.findByEmailid(emailid);
        if(!teachingstaffsOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid not found", HttpStatus.NOT_FOUND);
        }
        var teachingstaffsinfo=teachingstaffsOptional.get();
        if(teachingstaffsinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(teachingstaffsinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.UNAUTHORIZED);
        }
    }

    /* Add Teaching Staffs Details */
    @PostMapping("/addteachingstaffs/{schoolsid}")
    public ResponseEntity<?> addteachingstaffs(@PathVariable Integer schoolsid,@RequestBody Teachingstaffs obj)
    {
        var schoolsinfo=schoolsRepo.findById(schoolsid).orElseThrow(()->new RuntimeException("Schoolsid not found"));
        obj.setSchools2(schoolsinfo);
        teachingstaffsRepo.save(obj);
        return new ResponseEntity<>("Teaching Staffs Added Successfully",HttpStatus.OK);
    }

    /* Display All Teaching Staffs Details */
    @GetMapping("/displayallteachingstaffs")
    public ResponseEntity<?> displayallteachingstaffs()
    {
        List<Teachingstaffs> teachingstaffsList=teachingstaffsRepo.findAll();
        return new ResponseEntity<>(teachingstaffsList,HttpStatus.OK);
    }

    /* Display Particular Teachingstaffs Details */
    @GetMapping("/getteachingstaffs/{staffsid}")
    public ResponseEntity<?> getteachingstaffs(@PathVariable Integer staffsid)
    {
        var staffsinfo=teachingstaffsRepo.findById(staffsid).orElseThrow(()->new RuntimeException("Staffsid not found"));
        return new ResponseEntity<>(staffsinfo,HttpStatus.OK);
    }

    /* Update Password */
    @PutMapping("updatepasswd/{staffsid}")
    public ResponseEntity<?> updatepasswd(@PathVariable Integer staffsid,@RequestBody Teachingstaffs obj)
    {
        var staffsinfo=teachingstaffsRepo.findById(staffsid).orElseThrow(()->new RuntimeException("Staffsid not found"));
        staffsinfo.setPassword(obj.getPassword());
        teachingstaffsRepo.save(staffsinfo);
        return new ResponseEntity<>("Password Updated Successfully",HttpStatus.OK);
    }

}
