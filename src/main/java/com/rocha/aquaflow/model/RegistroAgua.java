package com.rocha.aquaflow.model;

import jakarta.persistence.*;
import org.springframework.cglib.core.Local;

import java.time.LocalDate;
import java.time.LocalDateTime;


@Entity
public class RegistroAgua {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int quantidadeMl;

    private LocalDateTime dataHora;

    //Relacionamento com usuario e FOREIGN KEY usuario_id
    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;

    public RegistroAgua(){

    }

    public RegistroAgua(int quantidadeMl){
        this.quantidadeMl = quantidadeMl;
        this.dataHora = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public int getQuantidadeMl() {
        return quantidadeMl;
    }

    public LocalDateTime getDataHora() {
        return dataHora;
    }
}
