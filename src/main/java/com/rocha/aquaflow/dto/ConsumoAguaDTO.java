package com.rocha.aquaflow.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data // Gera Getters, Setters, toString, equals e hashCode automaticamente
@NoArgsConstructor // Gera o construtor vazio
@AllArgsConstructor // Gera um construtor com todos os campos

public class ConsumoAguaDTO {
    private Integer quantidadeEmMl;
}
