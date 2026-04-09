package com.rocha.aquaflow.business;

import com.rocha.aquaflow.dto.ConsumoAguaDTO;
import com.rocha.aquaflow.dto.LoginDTO;
import com.rocha.aquaflow.dto.UsuarioResponseDTO;
import com.rocha.aquaflow.model.Usuario;
import com.rocha.aquaflow.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;


@RequiredArgsConstructor
@Service
public class UsuarioService {

    @Autowired
    private final PasswordEncoder passwordEncoder;

    private final UsuarioRepository usuarioRepository;
    private final HistoricoConsumoService historicoConsumoService;



    public Usuario cadastrarNovoUsuario(Usuario novoUsuario) {
        Optional<Usuario> usuarioExistente = usuarioRepository.findByEmail(novoUsuario.getEmail());
        if (usuarioExistente.isPresent()) {
            throw new IllegalArgumentException("Este email já está cadastrado!");
        }

        System.out.println("[CADASTRO] Senha pura que veio do Postman: " + novoUsuario.getSenha());

        String senhaEncriptada = passwordEncoder.encode(novoUsuario.getSenha());

        System.out.println(" [CADASTRO] Hash gerado para salvar no Banco: " + senhaEncriptada);

        novoUsuario.setSenha(senhaEncriptada);
        return usuarioRepository.save(novoUsuario);
    }

    public Usuario atualizarMeta(Long id, Integer novaMeta) {
        // Busca o usuário. Se não achar, lança erro.
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado!"));

        usuario.setMetaEmMl(novaMeta);
        return usuarioRepository.save(usuario); // O save() do Spring entende que, como o ID já existe, ele deve dar um UPDATE no banco
    }

    @Transactional
    public Usuario registrarConsumo(Long id, Integer consumoEmMl){
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado!"));

        // 2. Pega o que ele já bebeu e soma com o novo copo d'água

        int consumoAtualizado = (usuario.getConsumoAtual() == null ? 0 : usuario.getConsumoAtual()) + consumoEmMl;
        usuario.setConsumoAtual(consumoAtualizado);
        historicoConsumoService.salvarHistorico(usuario, consumoEmMl);

        return usuarioRepository.save(usuario);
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

    public UsuarioResponseDTO realizarLogin(LoginDTO dados) {
        Usuario usuario = usuarioRepository.findByEmail(dados.email())
                .orElseThrow(() -> new RuntimeException("E-mail ou senha incorretos!"));
        System.out.println("[LOGIN] Senha pura digitada agora no Postman: " + dados.senha());
        System.out.println("[LOGIN] Senha puxada do Banco de Dados: " + usuario.getSenha());

        if (!passwordEncoder.matches(dados.senha(), usuario.getSenha())) {
            throw new RuntimeException("E-mail ou senha incorretos!");
        }

        return new UsuarioResponseDTO(usuario);
    }

}
