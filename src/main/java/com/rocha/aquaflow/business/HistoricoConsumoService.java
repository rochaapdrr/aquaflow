package com.rocha.aquaflow.business;

import com.rocha.aquaflow.model.HistoricoConsumo;
import com.rocha.aquaflow.model.Usuario;
import com.rocha.aquaflow.repository.HistoricoConsumoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
public class HistoricoConsumoService {

    @Autowired
    private HistoricoConsumoRepository historicoConsumoRepository;

    public void salvarHistorico(Usuario usuario, Integer quantidade) {
        HistoricoConsumo historico = new HistoricoConsumo();
        historico.setUsuario(usuario);
        historico.setQuantidadeConsumida(quantidade);
        historico.setData(LocalDate.now()); // Pega a data de hoje automaticamente

        historicoConsumoRepository.save(historico);
    }

}
