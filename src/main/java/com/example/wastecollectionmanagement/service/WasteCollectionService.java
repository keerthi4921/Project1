
package com.example.wastecollectionmanagement.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.wastecollectionmanagement.dao.WasteCollectionDAO;
import com.example.wastecollectionmanagement.entity.WasteCollection;

@Service
public class WasteCollectionService {

    private final WasteCollectionDAO dao;

    public WasteCollectionService(WasteCollectionDAO dao) {
        this.dao = dao;
    }

    public WasteCollection save(WasteCollection waste) {
        return dao.save(waste);
    }

    public List<WasteCollection> getAll() {
        return dao.findAll();
    }

    public WasteCollection getById(Long id) {
        return dao.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Waste collection not found with ID: " + id));
    }

    public WasteCollection update(Long id, WasteCollection waste) {

        WasteCollection existing = getById(id);

        existing.setCitizenName(waste.getCitizenName());
        existing.setAreaName(waste.getAreaName());
        existing.setWasteType(waste.getWasteType());
        existing.setWasteQuantity(waste.getWasteQuantity());
        existing.setCollectionDate(waste.getCollectionDate());
        existing.setCollectionTime(waste.getCollectionTime());
        existing.setCollectionStatus(waste.getCollectionStatus());

        return dao.save(existing);
    }

    public void delete(Long id) {
        WasteCollection waste = getById(id);
        dao.delete(waste);
    }
}
