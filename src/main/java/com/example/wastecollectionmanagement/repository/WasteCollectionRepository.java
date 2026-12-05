
package com.example.wastecollectionmanagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.wastecollectionmanagement.entity.WasteCollection;

public interface WasteCollectionRepository
        extends JpaRepository<WasteCollection,Long > {

}
