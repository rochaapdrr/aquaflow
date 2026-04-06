package com.rocha.aquaflow.repository;

import com.rocha.aquaflow.model.RegistroAgua;
import org.springframework.boot.jpa.autoconfigure.JpaBaseConfiguration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RegistroAguaRepository extends JpaRepository<RegistroAgua, Long> {
}
