package com.example.census.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.security.SecureRandom;

@Entity
@Getter
@Setter

public class Censusstaffs
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer censusstaffsid;
    private String name;
    private String designation;
    private String qualification;
    private String emailid;
    private String password;
    private String phoneno;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String photo;

    public Censusstaffs()
    {
        generatepwd();
    }

    public  void generatepwd()
    {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        SecureRandom random = new SecureRandom();
        StringBuilder passwordBuilder = new StringBuilder(8);

        for (int i = 0; i < 8; i++) { // Generate an 8-character password
            int index = random.nextInt(chars.length());
            passwordBuilder.append(chars.charAt(index));
        }
        this.password = passwordBuilder.toString();
    }

    public Censusstaffs(Integer censusstaffsid, String name, String qualification, String emailid, String designation, String phoneno, String password, String photo, City city3) {
        this.censusstaffsid = censusstaffsid;
        this.name = name;
        this.qualification = qualification;
        this.emailid = emailid;
        this.designation = designation;
        this.phoneno = phoneno;
        this.password = password;
        this.photo = photo;
        this.city3 = city3;
    }

    public Integer getCensusstaffsid() {
        return censusstaffsid;
    }

    public void setCensusstaffsid(Integer censusstaffsid) {
        this.censusstaffsid = censusstaffsid;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public String getQualification() {
        return qualification;
    }

    public void setQualification(String qualification) {
        this.qualification = qualification;
    }

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPhoneno() {
        return phoneno;
    }

    public void setPhoneno(String phoneno) {
        this.phoneno = phoneno;
    }

    public String getPhoto() {
        return photo;
    }

    public void setPhoto(String photo) {
        this.photo = photo;
    }

    public City getCity3() {
        return city3;
    }

    public void setCity3(City city3) {
        this.city3 = city3;
    }

    @ManyToOne
    @JoinColumn(name="cityid")
    private City city3;
}
