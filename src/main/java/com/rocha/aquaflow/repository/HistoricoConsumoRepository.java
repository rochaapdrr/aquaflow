package com.rocha.aquaflow.repository;

import com.rocha.aquaflow.model.HistoricoConsumo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HistoricoConsumoRepository extends JpaRepository<HistoricoConsumo, Long> {
    List<HistoricoConsumo> findByUsuarioId(Long usuarioId);
}
