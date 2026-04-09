package com.rocha.aquaflow.business;

import com.rocha.aquaflow.model.HistoricoConsumo;
import com.rocha.aquaflow.model.Usuario;
import com.rocha.aquaflow.repository.HistoricoConsumoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

import static org.springframework.data.jpa.domain.AbstractPersistable_.id;

@RequiredArgsConstructor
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

    public List<HistoricoConsumo> buscarPorUsuario(Long id) {
        // Chame exatamente o nome que você colocou no Repository
        return historicoConsumoRepository.buscarPorUsuarioId(id);
    }

}
