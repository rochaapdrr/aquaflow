package com.rocha.aquaflow.repository;

import com.rocha.aquaflow.model.HistoricoConsumo;
import jakarta.persistence.metamodel.SingularAttribute;
import org.springframework.data.jpa.domain.AbstractPersistable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.io.Serializable;
import java.util.List;

@Repository
public interface HistoricoConsumoRepository extends JpaRepository<HistoricoConsumo, Long> {

    @Query("SELECT h FROM HistoricoConsumo h WHERE h.usuario.id = :usuarioId ORDER BY h.data DESC")
    List<HistoricoConsumo> buscarPorUsuarioId(@Param("usuarioId") Long usuarioId);
}