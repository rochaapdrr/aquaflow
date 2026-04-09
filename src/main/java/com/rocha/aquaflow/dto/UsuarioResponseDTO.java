package com.rocha.aquaflow.dto;

import com.rocha.aquaflow.model.Usuario;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class UsuarioResponseDTO {
    private Long id;
    private String nome;
    private String email;
    private Integer metaEmMl;
    private Integer consumoAtual; // para o Front saber quanto ele já bebeu

    public UsuarioResponseDTO(Usuario usuario) {
        this.id = usuario.getId();
        this.nome = usuario.getNome();
        this.email = usuario.getEmail();
        this.metaEmMl = usuario.getMetaEmMl();
        this.consumoAtual = usuario.getConsumoAtual();
    }

}