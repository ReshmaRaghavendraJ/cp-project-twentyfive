package com.example.census.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.security.SecureRandom;

@Entity
@Getter
@Setter

public class Teachingstaffs
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer staffsid;
    private String name;
    private String emailid;
    private String phoneno;
    private String password;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String pic;

    public Teachingstaffs()
    {
        generatepaswds();
    }

    public void generatepaswds()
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

    public Teachingstaffs(Integer staffsid, String name, String emailid, String phoneno, String password, String pic, Schools schools2) {
        this.staffsid = staffsid;
        this.name = name;
        this.emailid = emailid;
        this.phoneno = phoneno;
        this.password = password;
        this.pic = pic;
        this.schools2 = schools2;
    }

    public Integer getStaffsid() {
        return staffsid;
    }

    public void setStaffsid(Integer staffsid) {
        this.staffsid = staffsid;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
    }

    public String getPhoneno() {
        return phoneno;
    }

    public void setPhoneno(String phoneno) {
        this.phoneno = phoneno;
    }


    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPic() {
        return pic;
    }

    public void setPic(String pic) {
        this.pic = pic;
    }

    public Schools getSchools2() {
        return schools2;
    }

    public void setSchools2(Schools schools2) {
        this.schools2 = schools2;
    }

    @ManyToOne
    @JoinColumn(name="schoolsid")
    private Schools schools2;
}
