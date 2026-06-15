import { describe, it, expect, vi, beforeEach } from 'vitest'
import { JSDOM } from 'jsdom'

// Mock do db.js
vi.mock('../lib/db.js', () => ({
  buscarConsumoDiario: vi.fn(),
  buscarHistorico: vi.fn(),
  removerRegistro: vi.fn(),
}))

import { buscarConsumoDiario, buscarHistorico } from '../lib/db.js'
import { renderHistorico } from '../components/HistoricoHidratacao.js'

function criarContainer() {
  const dom = new JSDOM('<!DOCTYPE html><div id="container"></div>')
  return dom.window.document.getElementById('container')
}

const consumoDiarioFake = [
  { data: '2025-01-01', total_ml: 2500, numero_registros: 5 },
  { data: '2025-01-02', total_ml: 1200, numero_registros: 3 },
  { data: '2025-01-03', total_ml: 2000, numero_registros: 4 },
]

const registrosFake = [
  { id: 'r1', quantidade_ml: 500, tipo: 'agua', registrado_em: '2025-01-03T10:00:00Z', cidade: 'Brasília' },
  { id: 'r2', quantidade_ml: 300, tipo: 'cha', registrado_em: '2025-01-03T08:00:00Z', cidade: null },
  { id: 'r3', quantidade_ml: 200, tipo: 'suco', registrado_em: '2025-01-02T15:00:00Z', cidade: 'SP' },
]

beforeEach(() => {
  vi.clearAllMocks()
})

describe('renderHistorico', () => {
  it('exibe mensagem de carregamento inicialmente', async () => {
    buscarConsumoDiario.mockResolvedValue([])
    buscarHistorico.mockResolvedValue([])
    const container = criarContainer()
    const promise = renderHistorico(container)
    expect(container.innerHTML).toContain('Carregando')
    await promise
  })

  it('renderiza gráfico de barras quando há dados', async () => {
    buscarConsumoDiario.mockResolvedValue(consumoDiarioFake)
    buscarHistorico.mockResolvedValue(registrosFake)
    const container = criarContainer()
    await renderHistorico(container)
    expect(container.querySelector('.aq-chart')).toBeTruthy()
    expect(container.querySelectorAll('.aq-bar-item').length).toBe(3)
  })

  it('marca corretamente barras que atingiram a meta', async () => {
    buscarConsumoDiario.mockResolvedValue(consumoDiarioFake)
    buscarHistorico.mockResolvedValue(registrosFake)
    const container = criarContainer()
    await renderHistorico(container)
    const barsOk = container.querySelectorAll('.aq-bar--ok')
    const barsNok = container.querySelectorAll('.aq-bar--nok')
    // 2500ml e 2000ml ≥ meta (ok), 1200ml < meta (nok)
    expect(barsOk.length).toBe(2)
    expect(barsNok.length).toBe(1)
  })

  it('renderiza lista de registros recentes', async () => {
    buscarConsumoDiario.mockResolvedValue(consumoDiarioFake)
    buscarHistorico.mockResolvedValue(registrosFake)
    const container = criarContainer()
    await renderHistorico(container)
    const items = container.querySelectorAll('.aq-registro-item')
    expect(items.length).toBe(3)
  })

  it('exibe emojis corretos por tipo', async () => {
    buscarConsumoDiario.mockResolvedValue(consumoDiarioFake)
    buscarHistorico.mockResolvedValue(registrosFake)
    const container = criarContainer()
    await renderHistorico(container)
    const emojis = container.querySelectorAll('.aq-registro-emoji')
    expect(emojis[0].textContent).toBe('💧') // agua
    expect(emojis[1].textContent).toBe('🍵') // cha
    expect(emojis[2].textContent).toBe('🍹') // suco
  })

  it('exibe mensagem de vazio quando não há dados', async () => {
    buscarConsumoDiario.mockResolvedValue([])
    buscarHistorico.mockResolvedValue([])
    const container = criarContainer()
    await renderHistorico(container)
    expect(container.querySelector('.aq-empty')).toBeTruthy()
    expect(container.innerHTML).toContain('Nenhum registro')
  })

  it('exibe mensagem de erro quando a requisição falha', async () => {
    buscarConsumoDiario.mockRejectedValue(new Error('timeout de rede'))
    buscarHistorico.mockRejectedValue(new Error('timeout de rede'))
    const container = criarContainer()
    await renderHistorico(container)
    expect(container.querySelector('.aq-error')).toBeTruthy()
    expect(container.innerHTML).toContain('timeout de rede')
  })

  it('exibe cidade quando disponível', async () => {
    buscarConsumoDiario.mockResolvedValue(consumoDiarioFake)
    buscarHistorico.mockResolvedValue(registrosFake)
    const container = criarContainer()
    await renderHistorico(container)
    expect(container.innerHTML).toContain('Brasília')
  })
})
