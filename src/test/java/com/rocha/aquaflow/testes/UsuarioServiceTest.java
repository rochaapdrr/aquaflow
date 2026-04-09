package com.rocha.aquaflow.testes;

import com.rocha.aquaflow.business.HistoricoConsumoService;
import com.rocha.aquaflow.business.UsuarioService;
import com.rocha.aquaflow.model.Usuario;
import com.rocha.aquaflow.repository.UsuarioRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class UsuarioServiceTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private HistoricoConsumoService historicoConsumoService;

    @InjectMocks
    private UsuarioService usuarioService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    @DisplayName("Deve somar o consumo de água corretamente")
    void deveRegistrarConsumoComSucesso() {
        // Cenario: Usuário com 500ml de consumo atual
        Usuario usuario = new Usuario();
        usuario.setId(1L);
        usuario.setNome("Leonardo");
        usuario.setConsumoAtual(500);

        when(usuarioRepository.findById(1L)).thenReturn(Optional.of(usuario));
        when(usuarioRepository.save(any(Usuario.class))).thenReturn(usuario);

        // Ação: Beber mais 250ml
        Usuario resultado = usuarioService.registrarConsumo(1L, 250);

        // Verificação: O total deve ser 750ml
        assertEquals(750, resultado.getConsumoAtual());
        verify(usuarioRepository, times(1)).save(usuario);
        verify(historicoConsumoService, times(1)).salvarHistorico(any(), any());
    }

    @Test
    @DisplayName("Deve lançar erro ao tentar registrar água para usuário inexistente")
    void deveLancarErroUsuarioNaoEncontrado() {
        when(usuarioRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(RuntimeException.class, () -> {
            usuarioService.registrarConsumo(99L, 200);
        });
    }
}