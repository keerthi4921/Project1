
package com.example.wastecollectionmanagement.dao;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Component;

import com.example.wastecollectionmanagement.entity.WasteCollection;
import com.example.wastecollectionmanagement.repository.WasteCollectionRepository;

@Component
public class WasteCollectionDAO {

    private final WasteCollectionRepository repository;

    public WasteCollectionDAO(WasteCollectionRepository repository) {
        this.repository = repository;
    }

    public WasteCollection save(WasteCollection waste) {
        return repository.save(waste);
    }

    public List<WasteCollection> findAll() {
        return repository.findAll();
    }

    public Optional<WasteCollection> findById(Long id) {
        return repository.findById(id);
    }

    public void delete(WasteCollection waste) {
        repository.delete(waste);
    }
}
