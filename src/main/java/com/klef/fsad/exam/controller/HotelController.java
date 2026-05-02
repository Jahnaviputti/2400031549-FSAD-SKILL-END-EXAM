package com.klef.fsad.exam.controller;

import com.klef.fsad.exam.model.Hotel;
import com.klef.fsad.exam.service.HotelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/hotel")
public class HotelController {

    @Autowired
    private HotelService hotelService;

    @PostMapping("/addhotel")
    public String addHotel(@RequestBody Hotel hotel) {
        return hotelService.addHotel(hotel);
    }

    @PutMapping("/updatehotel")
    public String updateHotel(@RequestBody Hotel hotel) {
        return hotelService.updateHotel(hotel);
    }
}
