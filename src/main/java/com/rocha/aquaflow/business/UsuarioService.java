package com.rocha.aquaflow.business;


import com.rocha.aquaflow.dto.ConsumoAguaDTO;
import com.rocha.aquaflow.dto.UsuarioResponseDTO;
import com.rocha.aquaflow.model.Usuario;
import com.rocha.aquaflow.repository.UsuarioRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

import static org.springframework.data.jpa.domain.AbstractPersistable_.id;

@Service
public class UsuarioService {

    @Autowired
    private final UsuarioRepository usuarioRepository;

    @Autowired
    private HistoricoConsumoService historicoConsumoService;

    private final PasswordEncoder passwordEncoder;

    public UsuarioService(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Usuario cadastrarNovoUsuario(Usuario novoUsuario) {
        Optional<Usuario> usuarioExistente = usuarioRepository.findByEmail(novoUsuario.getEmail());
        if (usuarioExistente.isPresent()) {
            throw new IllegalArgumentException("Este email já está cadastrado!");
        }

        // Regra 2: Criptografar a senha usando o BCrypt
        String senhaEncriptada = passwordEncoder.encode(novoUsuario.getSenha());
        novoUsuario.setSenha(senhaEncriptada); // Trocamos a senha original pela protegida

        return usuarioRepository.save(novoUsuario);
    }

    public Usuario atualizarMeta(Long id, Integer novaMeta) {
        // Busca o usuário. Se não achar, lança erro.
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado!"));

        usuario.setMetaEmMl(novaMeta);
        return usuarioRepository.save(usuario); // O save() do Spring entende que, como o ID já existe, ele deve dar um UPDATE no banco
    }

    public UsuarioResponseDTO registrarConsumo(Long id, ConsumoAguaDTO consumoAguaDTO){
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado!"));

        // 2. Pega o que ele já bebeu e soma com o novo copo d'água
        int novoConsumo = usuario.getConsumoAtual() + consumoAguaDTO.getQuantidadeEmMl();
        usuario.setConsumoAtual(novoConsumo);

        // 3. Salva a atualização no banco de dados
        usuario = usuarioRepository.save(usuario);

        // 4. Converte a Entidade salva para o DTO de resposta
        UsuarioResponseDTO response = new UsuarioResponseDTO();
        response.setId(usuario.getId());
        response.setNome(usuario.getNome());
        response.setMetaEmMl(usuario.getMetaEmMl());
        response.setConsumoAtual(usuario.getConsumoAtual());

        return response;
    }

    @Transactional
    public void zerarConsumoDiario(Long id) {
        //Procura usuario por id
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(()->new RuntimeException("Usuário não encontrado!"));
        //Historico Consumo salva os dados de hoje
        historicoConsumoService.salvarHistorico(usuario, usuario.getConsumoAtual());
        //Zera o consumo atual do usuario e salva no repositorio Usuario
        usuario.setConsumoAtual(0);
        usuarioRepository.save(usuario);
    }
}
