package com.rocha.aquaflow.controller;

import com.rocha.aquaflow.business.HistoricoConsumoService;
import com.rocha.aquaflow.business.UsuarioService;


import com.rocha.aquaflow.dto.ConsumoAguaDTO;
import com.rocha.aquaflow.dto.LoginDTO;
import com.rocha.aquaflow.dto.UsuarioResponseDTO;
import com.rocha.aquaflow.model.HistoricoConsumo;
import com.rocha.aquaflow.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import com.rocha.aquaflow.model.Usuario;
import org.springframework.data.repository.Repository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/usuarios")
public class UsuarioController {

    private final HistoricoConsumoService historicoConsumoService;

    @Autowired
    private final UsuarioService usuarioService;

    private final UsuarioRepository usuarioRepository;

    public UsuarioController(HistoricoConsumoService historicoConsumoService, UsuarioService service, UsuarioRepository usuarioRepository) {
        this.historicoConsumoService = historicoConsumoService;
        this.usuarioService = service;
        this.usuarioRepository = usuarioRepository;
    }

    // ROTA 1: CADASTRAR USUÁRIO
    @PostMapping
    public ResponseEntity<?> cadastrarUsuario(@RequestBody Usuario usuario) {
        try {
            Usuario usuarioSalvo = usuarioService.cadastrarNovoUsuario(usuario);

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
            Usuario usuarioAtualizado = usuarioService.atualizarMeta(id, meta);
            return ResponseEntity.ok(usuarioAtualizado); // Retorna 200 (OK)

        } catch (IllegalArgumentException e) {
            // Se o usuário não existir no banco, devolve erro 400
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // ROTA 3: LISTAR USUARIOS
    @GetMapping
    public ResponseEntity<List<UsuarioResponseDTO>> listarUsuarios() {
        // 1. Busca todos os usuários no banco (Entidades)
        List<Usuario> usuariosDoBanco = usuarioRepository.findAll();

        // 2. Converte a lista de Entidades para uma lista de DTOs
        List<UsuarioResponseDTO> listaDeDTOs = usuariosDoBanco.stream()
                .map(usuario -> {
                    UsuarioResponseDTO dto = new UsuarioResponseDTO();
                    dto.setId(usuario.getId());
                    dto.setNome(usuario.getNome());

                    dto.setMetaEmMl(usuario.getMetaEmMl());
                    dto.setConsumoAtual(usuario.getConsumoAtual());

                    return dto;
                })
                .collect(Collectors.toList());

        // 3. Retorna a lista de DTOs
        return ResponseEntity.ok(listaDeDTOs);
    }

    // Buscar usuarios por ID:
    @GetMapping("/{id}")
    public ResponseEntity<UsuarioResponseDTO> buscarPorId(@PathVariable Long id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado"));

        UsuarioResponseDTO dto = new UsuarioResponseDTO();
        dto.setId(usuario.getId());
        dto.setNome(usuario.getNome());
        dto.setMetaEmMl(usuario.getMetaEmMl());
        dto.setConsumoAtual(usuario.getConsumoAtual());

        return ResponseEntity.ok(dto);
    }

    @PostMapping("/{id}/beber/{consumoEmMl}")
    public ResponseEntity<UsuarioResponseDTO> registrarConsumo(@PathVariable Long id, @PathVariable Integer consumoEmMl) {
        Usuario usuarioAtualizado = usuarioService.registrarConsumo(id, consumoEmMl);
        return ResponseEntity.ok(new UsuarioResponseDTO(usuarioAtualizado));
    }

    @PostMapping("/{id}/zerar-dia")
    public ResponseEntity<String> zerarDia(@PathVariable Long id) {
        usuarioService.zerarConsumoDiario(id);
        return ResponseEntity.ok("Consumo salvo no histórico e dia zerado com sucesso!");
    }

    @PostMapping("/login")
    public ResponseEntity<UsuarioResponseDTO> login(@RequestBody LoginDTO dados) {

        UsuarioResponseDTO response = usuarioService.realizarLogin(dados);
        return ResponseEntity.ok(response);

    }

    //Rota de mostrar o historico
    @GetMapping("/{id}/historico")
    public ResponseEntity<List<HistoricoConsumo>> buscarHistorico(@PathVariable Long id) {
        List<HistoricoConsumo> lista = historicoConsumoService.buscarPorUsuario(id);
        return ResponseEntity.ok(lista);
    }

}
