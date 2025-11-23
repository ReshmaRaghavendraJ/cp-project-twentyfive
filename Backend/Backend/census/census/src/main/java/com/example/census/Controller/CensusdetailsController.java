package com.example.census.Controller;

import com.example.census.Entity.Censusdetails;
import com.example.census.Repository.AreaRepo;
import com.example.census.Repository.CensusdetailsRepo;
import com.example.census.Repository.CityRepo;
import com.example.census.Repository.StateRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin("*")

public class CensusdetailsController
{
    @Autowired
    CensusdetailsRepo censusdetailsRepo;

    @Autowired
    AreaRepo areaRepo;

    @Autowired
    CityRepo cityRepo;

    @Autowired
    StateRepo stateRepo;

    /* Add Census Details */
    @PostMapping("/addcensusdetails/{areaid}")
    public ResponseEntity<?> addcensusdetails(@PathVariable Integer areaid, @RequestBody Censusdetails obj)
    {
        var areainfo=areaRepo.findById(areaid).orElseThrow(()->new RuntimeException("Areaid not found"));
        obj.setArea3(areainfo);
        censusdetailsRepo.save(obj);
        return new ResponseEntity<>("Census Details Added Successfully", HttpStatus.OK);
    }

    /* Display All Census Details */
    @GetMapping("/displayallcensusdetails")
    public ResponseEntity<?> displayallcensusdetails()
    {
        List<Censusdetails> censusdetailsList=censusdetailsRepo.findAll();
        return new ResponseEntity<>(censusdetailsList,HttpStatus.OK);
    }

    /* Display Census Details */
    @GetMapping("/getcensusdetails/{cityid}")
    public  ResponseEntity<?> getcensusdetails(@PathVariable Integer cityid)
    {
        var cityinfo=cityRepo.findById(cityid).orElseThrow(()->new RuntimeException("Cityid not found"));
        List<Censusdetails> censusdetailsList=censusdetailsRepo.findByArea3_City2(cityinfo);
        return new ResponseEntity<>(censusdetailsList,HttpStatus.OK);
    }

    /* Display Census Details by State */

    @GetMapping("/getcensusbystate/{stateid}")
    public ResponseEntity<?> getcensusbystate(@PathVariable Integer stateid) {

        var stateinfo = stateRepo.findById(stateid)
                .orElseThrow(() -> new RuntimeException("Stateid not found"));

        List<Censusdetails> censusdetailsList =
                censusdetailsRepo.findByArea3_City2_State1(stateinfo);

        // Aggregate values
        int totalMale = censusdetailsList.stream()
                .mapToInt(c -> c.getMaleno() != null ? c.getMaleno() : 0)
                .sum();

        int totalFemale = censusdetailsList.stream()
                .mapToInt(c -> c.getFemaleno() != null ? c.getFemaleno() : 0)
                .sum();

        int literacyYesCount = (int) censusdetailsList.stream()
                .filter(c -> c.getLiteracyrate() != null &&
                        c.getLiteracyrate().equalsIgnoreCase("yes"))
                .count();

        int totalPopulation = totalMale + totalFemale;

        // Return cleaned aggregated response
        Map<String, Object> response = new HashMap<>();
        response.put("state", stateinfo.getState());
        response.put("stateId", stateinfo.getStateid());
        response.put("male", totalMale);
        response.put("female", totalFemale);
        response.put("population", totalPopulation);
        response.put("literacyYes", literacyYesCount);

        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}
