package com.rocha.aquaflow.model;


import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;

    private String email;

    @JsonIgnore//Para ser ignorado ao receber um get, protegendo a senha do usuario nas requisições
    private String senha;

    private Integer metaEmMl;

    private Integer consumoAtual = 0;

    //Construtor vazio obrigatório
    public Usuario(){
    }

    public Usuario(String nome, String email, String senha){
        this.nome = nome;
        this.email = email;
        this.senha = senha;
    }


    //Getters
    public Long getId() {

        return id;
    }
    public String getNome() {

        return nome;
    }
    public String getEmail() {

        return email;
    }
    public String getSenha()
    {
        return senha;
    }
    public Integer getMetaEmMl() {
        return metaEmMl; }
    public Integer getConsumoAtual() {
        return consumoAtual;
    }

    //Setters
    public void setEmail(String email) {

        this.email = email;
    }
    public void setNome(String nome) {

        this.nome = nome;
    }
    public void setSenha(String senha) {

        this.senha = senha;
    }
    public void setMetaEmMl(Integer metaEmMl) {
        this.metaEmMl = metaEmMl; }

    public void setConsumoAtual(Integer consumoAtual) {
        this.consumoAtual = consumoAtual;
    }

    //Set id para os testes
    public void setId(long l) {
    }
}

