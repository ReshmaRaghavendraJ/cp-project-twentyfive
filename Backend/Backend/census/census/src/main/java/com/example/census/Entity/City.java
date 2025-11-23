package com.example.census.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class City
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer cityid;
    private String city;

    public City()
    {
    }

    public City(Integer cityid, String city, State state1, List<Area> area1, List<Censusstaffs> censusstaffs1) {
        this.cityid = cityid;
        this.city = city;
        this.state1 = state1;
        this.area1 = area1;
        this.censusstaffs1 = censusstaffs1;
    }

    public Integer getCityid() {
        return cityid;
    }

    public void setCityid(Integer cityid) {
        this.cityid = cityid;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public State getState1() {
        return state1;
    }

    public void setState1(State state1) {
        this.state1 = state1;
    }

    public List<Area> getArea1() {
        return area1;
    }

    public void setArea1(List<Area> area1) {
        this.area1 = area1;
    }

    public List<Censusstaffs> getCensusstaffs1() {
        return censusstaffs1;
    }

    public void setCensusstaffs1(List<Censusstaffs> censusstaffs1) {
        this.censusstaffs1 = censusstaffs1;
    }

    @ManyToOne
    @JoinColumn(name="stateid")
    private State state1;

    @OneToMany(mappedBy = "city2")
    @JsonIgnore
    private List<Area> area1;

    @OneToMany(mappedBy = "city3")
    @JsonIgnore
    private List<Censusstaffs> censusstaffs1;
}
