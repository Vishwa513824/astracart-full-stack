package com.astracart.service;

import com.astracart.model.Cloth;
import com.astracart.repository.ClothRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClothService {
    private final ClothRepository clothRepository;

    public ClothService(ClothRepository clothRepository) {
        this.clothRepository = clothRepository;
    }

    public List<Cloth> getAllClothes() {
        return clothRepository.findAll();
    }

    public Cloth getClothById(Long id) {
        return clothRepository.findById(id).orElseThrow(() -> new RuntimeException("Cloth not found"));
    }

    public Cloth saveCloth(Cloth cloth) {
        if (cloth.getImageUrl() == null || cloth.getImageUrl().isEmpty()) {
            String c = cloth.getColor() == null ? "CCCCCC" : cloth.getColor().replace("#","");
            cloth.setImageUrl("https://singlecolorimage.com/get/" + c + "/300x300");
        }
        return clothRepository.save(cloth);
    }

    public void deleteCloth(Long id) {
        clothRepository.deleteById(id);
    }
}
