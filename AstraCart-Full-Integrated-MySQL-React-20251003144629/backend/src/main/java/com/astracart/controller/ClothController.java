package com.astracart.controller;

import com.astracart.model.Cloth;
import com.astracart.service.ClothService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clothes")
@CrossOrigin(origins = "*")
public class ClothController {
    private final ClothService clothService;

    public ClothController(ClothService clothService) {
        this.clothService = clothService;
    }

    @GetMapping
    public List<Cloth> getAll() {
        return clothService.getAllClothes();
    }

    @PostMapping
    public Cloth add(@RequestBody Cloth cloth) {
        return clothService.saveCloth(cloth);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        clothService.deleteCloth(id);
    }
}
