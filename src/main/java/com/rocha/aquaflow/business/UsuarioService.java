package com.rocha.aquaflow.business;


import com.rocha.aquaflow.model.Usuario;
import com.rocha.aquaflow.repository.UsuarioRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UsuarioService {
    private final UsuarioRepository usuarioRepository;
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


}
