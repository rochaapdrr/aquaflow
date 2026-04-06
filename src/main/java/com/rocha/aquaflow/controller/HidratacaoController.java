package com.rocha.aquaflow.controller;


import com.rocha.aquaflow.business.HidratacaoService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/agua")
public class HidratacaoController {

    private final HidratacaoService service;

    public HidratacaoController(HidratacaoService service) {
        this.service = service;
    }

    @PostMapping("/meta/{quantidade}")
    public String definirMeta(@PathVariable int quantidade) {
        service.definirMeta(quantidade);
        return "Sua meta diária foi definida para: "+ quantidade +"ml!";
    }

    @PostMapping("/beber/{quantidade}")
    public String adicionarConsumo(@PathVariable int quantidade){
        service.adicionarConsumo(quantidade);
        return "Glub glub! Você bebeu " + quantidade + "ml. \nTotal consumido: "+ service.getConsumido() +"ml.";
    }

    @GetMapping("/status")
    public String verStatus() {
        return "Meta: " + service.getMetaDiaria() + "ml | " +
                "Consumido: " + service.getConsumido() + "ml | " +
                "Faltam: " + service.calcularRestante() + "ml";
    }
}
