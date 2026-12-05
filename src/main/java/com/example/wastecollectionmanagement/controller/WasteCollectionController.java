
package com.example.wastecollectionmanagement.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.example.wastecollectionmanagement.entity.WasteCollection;
import com.example.wastecollectionmanagement.service.WasteCollectionService;

@RestController
@RequestMapping("/api/waste-collections")
@CrossOrigin(origins = "*")
public class WasteCollectionController {

    private final WasteCollectionService service;

    public WasteCollectionController(WasteCollectionService service) {
        this.service = service;
    }

    @PostMapping
    public WasteCollection create(@RequestBody WasteCollection waste) {
        return service.save(waste);
    }

    @GetMapping
    public List<WasteCollection> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public WasteCollection getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PutMapping("/{id}")
    public WasteCollection update(
            @PathVariable Long id,
            @RequestBody WasteCollection waste) {
        return service.update(id, waste);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        service.delete(id);
        return "Waste collection deleted successfully";
    }
}
