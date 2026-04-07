package com.rocha.aquaflow.model;

import jakarta.persistence.*; // Se for Spring Boot mais antigo, pode ser javax.persistence.*
import lombok.Data;
import java.time.LocalDate;


@Data
@Entity
public class HistoricoConsumo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name ="usuario_id")
    private Usuario usuario;

    private Integer quantidadeConsumida;

    private LocalDate data;
}
