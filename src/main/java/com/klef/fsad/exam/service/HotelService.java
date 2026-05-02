package com.klef.fsad.exam.service;

import com.klef.fsad.exam.model.Hotel;
import com.klef.fsad.exam.repository.HotelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class HotelService {

    @Autowired
    private HotelRepository hotelRepository;

    public String addHotel(Hotel hotel) {
        if (hotelRepository.existsById(hotel.getHotelId())) {
            return "Hotel ID " + hotel.getHotelId() + " already exists";
        }
        hotelRepository.save(hotel);
        return "Hotel added successfully";
    }

    public String updateHotel(Hotel hotel) {
        if (!hotelRepository.existsById(hotel.getHotelId())) {
            return "Hotel ID " + hotel.getHotelId() + " not found";
        }
        hotelRepository.save(hotel);
        return "Hotel updated successfully";
    }
}
