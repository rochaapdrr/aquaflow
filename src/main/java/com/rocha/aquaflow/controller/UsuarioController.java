package com.rocha.aquaflow.controller;

import com.rocha.aquaflow.business.UsuarioService;
import com.rocha.aquaflow.model.Usuario;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/usuarios")
public class UsuarioController {
    private final UsuarioService service;

    public UsuarioController(UsuarioService service) {
        this.service = service;
    }

    // ROTA 1: CADASTRAR USUÁRIO
    @PostMapping
    public ResponseEntity<?> cadastrarUsuario(@RequestBody Usuario usuario) {
        try {
            Usuario usuarioSalvo = service.cadastrarNovoUsuario(usuario);

            // Devolve o status 201 (CRIADO) e os dados do usuário salvo
            return ResponseEntity.status(HttpStatus.CREATED).body(usuarioSalvo);

        } catch (IllegalArgumentException e) {
            // Se o e-mail já existir, devolve um erro 400 (BAD REQUEST)
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // ROTA 2: DEFINIR A META DE ÁGUA
    @PatchMapping("/{id}/meta")
    public ResponseEntity<?> definirMeta(@PathVariable Long id, @RequestBody Integer meta) {
        try {
            // Manda o gerente atualizar apenas a meta
            Usuario usuarioAtualizado = service.atualizarMeta(id, meta);
            return ResponseEntity.ok(usuarioAtualizado); // Retorna 200 (OK)

        } catch (IllegalArgumentException e) {
            // Se o usuário não existir no banco, devolve erro 400
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}

