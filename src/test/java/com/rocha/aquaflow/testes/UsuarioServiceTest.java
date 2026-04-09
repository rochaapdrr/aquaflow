/*
package com.rocha.aquaflow.testes;

import com.rocha.aquaflow.business.HistoricoConsumoService;
import com.rocha.aquaflow.business.UsuarioService;
import com.rocha.aquaflow.dto.ConsumoAguaDTO;
import com.rocha.aquaflow.dto.UsuarioResponseDTO;
import com.rocha.aquaflow.model.Usuario;
import com.rocha.aquaflow.repository.UsuarioRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class) // Isso aqui já faz o trabalho do openMocks!
class UsuarioServiceTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private HistoricoConsumoService historicoConsumoService;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UsuarioService usuarioService;


    @Test
    @DisplayName("Deve somar a quantidade de água ao consumo atual do usuário")
    void deveSomarAguaCorretamente() {
        Usuario usuario = new Usuario();
        usuario.setId(1L);
        usuario.setConsumoAtual(100);

        ConsumoAguaDTO consumoAguaDTO = new ConsumoAguaDTO();
        consumoDTO.setQuantidadeEmMl(250);

        // Treinando o mock para qualquer ID
        when(usuarioRepository.findById(anyLong())).thenReturn(Optional.of(usuario));
        when(usuarioRepository.save(any(Usuario.class))).thenReturn(usuario);

        UsuarioResponseDTO resultado = usuarioService.registrarConsumo(1L, consumoDTO);

        assertEquals(350, resultado.getConsumoAtual());
        verify(usuarioRepository, times(1)).save(usuario);
    }

    @Test
    @DisplayName("Deve salvar no histórico e zerar o consumo do usuário")
    void deveZerarConsumoESalvarNoHistorico() {
        Usuario usuario = new Usuario();
        usuario.setId(1L);
        usuario.setConsumoAtual(2000);

        // Treinando o mock para qualquer ID
        when(usuarioRepository.findById(anyLong())).thenReturn(Optional.of(usuario));

        usuarioService.zerarConsumoDiario(1L);

        assertEquals(0, usuario.getConsumoAtual());
        verify(historicoConsumoService, times(1)).salvarHistorico(usuario, 2000);
        verify(usuarioRepository, times(1)).save(usuario);
    }

    @Test
    @DisplayName("Deve lançar exceção quando o usuário não existir ao registrar consumo")
    void deveLancarExcecaoQuandoUsuarioNaoEncontrado() {
        // Arrange
        when(usuarioRepository.findById(anyLong())).thenReturn(Optional.empty());
        ConsumoAguaDTO dto = new ConsumoAguaDTO();

        // Act & Assert
        RuntimeException exception = org.junit.jupiter.api.Assertions.assertThrows(
                RuntimeException.class,
                () -> usuarioService.registrarConsumo(99L, dto)
        );

        assertEquals("Usuário não encontrado!", exception.getMessage());
    }

}
*/
