package com.example.census.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Schools
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer schoolsid;
    private String schoolname;

    public Schools()
    {
    }

    public Schools(Integer schoolsid, String schoolname, Area area2, List<Teachingstaffs> teachingstaffs1) {
        this.schoolsid = schoolsid;
        this.schoolname = schoolname;
        this.area2 = area2;
        this.teachingstaffs1 = teachingstaffs1;
    }

    public Integer getSchoolsid() {
        return schoolsid;
    }

    public void setSchoolsid(Integer schoolsid) {
        this.schoolsid = schoolsid;
    }

    public String getSchoolname() {
        return schoolname;
    }

    public void setSchoolname(String schoolname) {
        this.schoolname = schoolname;
    }

    public Area getArea2() {
        return area2;
    }

    public void setArea2(Area area2) {
        this.area2 = area2;
    }

    public List<Teachingstaffs> getTeachingstaffs1() {
        return teachingstaffs1;
    }

    public void setTeachingstaffs1(List<Teachingstaffs> teachingstaffs1) {
        this.teachingstaffs1 = teachingstaffs1;
    }

    @ManyToOne
    @JoinColumn(name="areaid")
    private Area area2;

    @OneToMany(mappedBy = "schools2")
    @JsonIgnore
    private List<Teachingstaffs> teachingstaffs1;
}
