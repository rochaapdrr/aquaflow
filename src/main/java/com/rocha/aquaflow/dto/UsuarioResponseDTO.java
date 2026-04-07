package com.rocha.aquaflow.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class UsuarioResponseDTO {
    private Long id;
    private String nome;
    private Integer metaEmMl;
    private Integer consumoAtual; // para o Front saber quanto ele já bebeu
}