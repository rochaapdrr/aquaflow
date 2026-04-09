package com.rocha.aquaflow.controller;

import com.rocha.aquaflow.model.HistoricoConsumo;
import com.rocha.aquaflow.repository.HistoricoConsumoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;


@RestController
@RequestMapping("/historicos")
public class HistoricoConsumoController {

    @Autowired
    private HistoricoConsumoRepository historicoConsumoRepository; // Chamando o repo direto só para leitura

    // Rota que vou usar futuramente no Front-end para montar os gráficos
    @GetMapping("/usuario/{usuarioId}")
    public ResponseEntity<List<HistoricoConsumo>> buscarHistoricoDoUsuario(@PathVariable Long usuarioId) {
        List<HistoricoConsumo> historico = historicoConsumoRepository.buscarPorUsuarioId(usuarioId);
        return ResponseEntity.ok(historico);
    }
}
