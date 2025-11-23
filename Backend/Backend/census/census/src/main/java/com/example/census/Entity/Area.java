package com.example.census.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Area {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer areaid;
    private String area;

    public Area()
    {
    }

    public Area(Integer areaid, String area, City city2, List<Schools> schools1, List<Censusdetails> censusdetails1) {
        this.areaid = areaid;
        this.area = area;
        this.city2 = city2;
        this.schools1 = schools1;
        this.censusdetails1 = censusdetails1;
    }

    public Integer getAreaid() {
        return areaid;
    }

    public void setAreaid(Integer areaid) {
        this.areaid = areaid;
    }

    public String getArea() {
        return area;
    }

    public void setArea(String area) {
        this.area = area;
    }

    public City getCity2() {
        return city2;
    }

    public void setCity2(City city2) {
        this.city2 = city2;
    }

    public List<Schools> getSchools1() {
        return schools1;
    }

    public void setSchools1(List<Schools> schools1) {
        this.schools1 = schools1;
    }

    public List<Censusdetails> getCensusdetails1() {
        return censusdetails1;
    }

    public void setCensusdetails1(List<Censusdetails> censusdetails1) {
        this.censusdetails1 = censusdetails1;
    }

    @ManyToOne
    @JoinColumn(name = "cityid")
    private City city2;

    @OneToMany(mappedBy = "area2")
    @JsonIgnore
    private List<Schools> schools1;

    @OneToMany(mappedBy = "area3")
    @JsonIgnore
    private List<Censusdetails> censusdetails1;

}


