package com.rocha.aquaflow.business;

import com.rocha.aquaflow.model.RegistroAgua;
import com.rocha.aquaflow.repository.RegistroAguaRepository;
import org.springframework.stereotype.Service;

@Service
public class HidratacaoService {
    private final RegistroAguaRepository repository;

    private int metaDiaria = 0;
    private int consumido = 0;

    public HidratacaoService(RegistroAguaRepository repository) {
        this.repository = repository;
    }

    public void definirMeta(int metaDiaria) {
        if (metaDiaria <= 0) {
            throw new IllegalArgumentException("A meta deve ser maior que 0!");
        }
        this.metaDiaria = metaDiaria;
    }

    public void adicionarConsumo(int quantidade) {
        if (quantidade <= 0) {
            throw new IllegalArgumentException("A quantidade deve ser maior que zero!");
        }
        this.consumido += quantidade;
        RegistroAgua novoCopo = new RegistroAgua(consumido);
        repository.save(novoCopo);
    }



    public int calcularRestante() {
        if (metaDiaria == 0) {
            return 0;
        }
        return Math.max(metaDiaria - consumido, 0);
    }

    public boolean metaAtingida() {
        if (metaDiaria == 0) {
            return false;
        }
        return consumido >= metaDiaria;
    }

    public int getConsumido() {
        return consumido;
    }

    public int getMetaDiaria() {
        return metaDiaria;
    }
}

