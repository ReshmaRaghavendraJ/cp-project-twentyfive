package com.example.census.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter

public class Censusdetails
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer censusid;
    private String address;
    private String phoneno;
    private String housetype;
    private String ownership;
    private String familyhead;
    private String totalfamily;
    private Integer maleno;
    private Integer femaleno;
    private Integer childrenno;
    private Integer seniorno;
    private String literacyrate;
    private String prioccupation;
    private String avgmonthlyincome;
    private String region;
    private String category;
    private String caste;
    private String electricityconn;
    private String watersupply;
    private String toiletfacility;
    private String internetaccess;
    private String vehicleowned;
    private String disabilityfamily;

    public Censusdetails()
    {
    }

    public Censusdetails(String familyhead, Integer censusid, String address, String phoneno, String housetype, String ownership, String totalfamily, Integer maleno, Integer femaleno, Integer childrenno, Integer seniorno, String literacyrate, String avgmonthlyincome, String prioccupation, String region, String category, String caste, String electricityconn, String watersupply, String toiletfacility, String internetaccess, String vehicleowned, String disabilityfamily, Area area3) {
        this.familyhead = familyhead;
        this.censusid = censusid;
        this.address = address;
        this.phoneno = phoneno;
        this.housetype = housetype;
        this.ownership = ownership;
        this.totalfamily = totalfamily;
        this.maleno = maleno;
        this.femaleno = femaleno;
        this.childrenno = childrenno;
        this.seniorno = seniorno;
        this.literacyrate = literacyrate;
        this.avgmonthlyincome = avgmonthlyincome;
        this.prioccupation = prioccupation;
        this.region = region;
        this.category = category;
        this.caste = caste;
        this.electricityconn = electricityconn;
        this.watersupply = watersupply;
        this.toiletfacility = toiletfacility;
        this.internetaccess = internetaccess;
        this.vehicleowned = vehicleowned;
        this.disabilityfamily = disabilityfamily;
        this.area3 = area3;
    }

    public Integer getCensusid() {
        return censusid;
    }

    public void setCensusid(Integer censusid) {
        this.censusid = censusid;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getHousetype() {
        return housetype;
    }

    public void setHousetype(String housetype) {
        this.housetype = housetype;
    }

    public String getFamilyhead() {
        return familyhead;
    }

    public void setFamilyhead(String familyhead) {
        this.familyhead = familyhead;
    }

    public String getPhoneno() {
        return phoneno;
    }

    public void setPhoneno(String phoneno) {
        this.phoneno = phoneno;
    }

    public String getOwnership() {
        return ownership;
    }

    public void setOwnership(String ownership) {
        this.ownership = ownership;
    }

    public String getTotalfamily() {
        return totalfamily;
    }

    public void setTotalfamily(String totalfamily) {
        this.totalfamily = totalfamily;
    }

    public Integer getMaleno() {
        return maleno;
    }

    public void setMaleno(Integer maleno) {
        this.maleno = maleno;
    }

    public Integer getFemaleno() {
        return femaleno;
    }

    public void setFemaleno(Integer femaleno) {
        this.femaleno = femaleno;
    }

    public Integer getChildrenno() {
        return childrenno;
    }

    public void setChildrenno(Integer childrenno) {
        this.childrenno = childrenno;
    }

    public Integer getSeniorno() {
        return seniorno;
    }

    public void setSeniorno(Integer seniorno) {
        this.seniorno = seniorno;
    }

    public String getLiteracyrate() {
        return literacyrate;
    }

    public void setLiteracyrate(String literacyrate) {
        this.literacyrate = literacyrate;
    }

    public String getPrioccupation() {
        return prioccupation;
    }

    public void setPrioccupation(String prioccupation) {
        this.prioccupation = prioccupation;
    }

    public String getAvgmonthlyincome() {
        return avgmonthlyincome;
    }

    public void setAvgmonthlyincome(String avgmonthlyincome) {
        this.avgmonthlyincome = avgmonthlyincome;
    }

    public String getRegion() {
        return region;
    }

    public void setRegion(String region) {
        this.region = region;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getCaste() {
        return caste;
    }

    public void setCaste(String caste) {
        this.caste = caste;
    }

    public String getElectricityconn() {
        return electricityconn;
    }

    public void setElectricityconn(String electricityconn) {
        this.electricityconn = electricityconn;
    }

    public String getWatersupply() {
        return watersupply;
    }

    public void setWatersupply(String watersupply) {
        this.watersupply = watersupply;
    }

    public String getToiletfacility() {
        return toiletfacility;
    }

    public void setToiletfacility(String toiletfacility) {
        this.toiletfacility = toiletfacility;
    }

    public String getInternetaccess() {
        return internetaccess;
    }

    public void setInternetaccess(String internetaccess) {
        this.internetaccess = internetaccess;
    }

    public String getVehicleowned() {
        return vehicleowned;
    }

    public void setVehicleowned(String vehicleowned) {
        this.vehicleowned = vehicleowned;
    }

    public String getDisabilityfamily() {
        return disabilityfamily;
    }

    public void setDisabilityfamily(String disabilityfamily) {
        this.disabilityfamily = disabilityfamily;
    }

    public Area getArea3() {
        return area3;
    }

    public void setArea3(Area area3) {
        this.area3 = area3;
    }

    @ManyToOne
    @JoinColumn(name="areaid")
    private Area area3;
}
