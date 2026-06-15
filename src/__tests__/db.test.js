import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock do módulo supabase antes de importar db.js
vi.mock('../lib/supabase.js', () => ({
  supabase: {
    from: vi.fn(),
  },
}))

import { supabase } from '../lib/supabase.js'
import {
  adicionarRegistro,
  buscarRegistrosHoje,
  buscarHistorico,
  removerRegistro,
  atualizarMeta,
  totalHoje,
} from '../lib/db.js'

// Helper para criar mock chain do Supabase
function mockChain(returnValue) {
  const chain = {
    insert: vi.fn().mockReturnThis(),
    select: vi.fn().mockReturnThis(),
    single: vi.fn().mockResolvedValue(returnValue),
    eq: vi.fn().mockReturnThis(),
    gte: vi.fn().mockReturnThis(),
    lte: vi.fn().mockReturnThis(),
    order: vi.fn().mockResolvedValue(returnValue),
    update: vi.fn().mockReturnThis(),
    delete: vi.fn().mockReturnThis(),
  }
  return chain
}

beforeEach(() => {
  vi.clearAllMocks()
})

// ─── adicionarRegistro ───────────────────────────────────────────────────────
describe('adicionarRegistro', () => {
  it('insere um registro e retorna os dados', async () => {
    const fakeRegistro = { id: 'abc', quantidade_ml: 300, tipo: 'agua' }
    const chain = mockChain({ data: fakeRegistro, error: null })
    supabase.from.mockReturnValue(chain)

    const result = await adicionarRegistro(300)
    expect(result).toEqual(fakeRegistro)
    expect(supabase.from).toHaveBeenCalledWith('registros_hidratacao')
  })

  it('lança erro quando o Supabase retorna error', async () => {
    const chain = mockChain({ data: null, error: { message: 'falha no banco' } })
    supabase.from.mockReturnValue(chain)

    await expect(adicionarRegistro(300)).rejects.toThrow('falha no banco')
  })

  it('passa tipo personalizado corretamente', async () => {
    const fakeRegistro = { id: 'xyz', quantidade_ml: 200, tipo: 'cha' }
    const chain = mockChain({ data: fakeRegistro, error: null })
    supabase.from.mockReturnValue(chain)

    const result = await adicionarRegistro(200, { tipo: 'cha' })
    expect(result.tipo).toBe('cha')
  })
})

// ─── buscarRegistrosHoje ─────────────────────────────────────────────────────
describe('buscarRegistrosHoje', () => {
  it('retorna lista de registros do dia', async () => {
    const fakeData = [
      { id: '1', quantidade_ml: 250 },
      { id: '2', quantidade_ml: 500 },
    ]
    const chain = mockChain({ data: fakeData, error: null })
    supabase.from.mockReturnValue(chain)

    const result = await buscarRegistrosHoje()
    expect(result).toHaveLength(2)
    expect(result[0].quantidade_ml).toBe(250)
  })

  it('retorna array vazio quando não há registros', async () => {
    const chain = mockChain({ data: null, error: null })
    supabase.from.mockReturnValue(chain)

    const result = await buscarRegistrosHoje()
    expect(result).toEqual([])
  })

  it('lança erro em falha de rede', async () => {
    const chain = mockChain({ data: null, error: { message: 'timeout' } })
    supabase.from.mockReturnValue(chain)

    await expect(buscarRegistrosHoje()).rejects.toThrow('timeout')
  })
})

// ─── buscarHistorico ─────────────────────────────────────────────────────────
describe('buscarHistorico', () => {
  it('aceita parâmetro de dias personalizado', async () => {
    const fakeData = [{ id: '1', quantidade_ml: 300 }]
    const chain = mockChain({ data: fakeData, error: null })
    supabase.from.mockReturnValue(chain)

    const result = await buscarHistorico(14)
    expect(result).toHaveLength(1)
  })

  it('usa 7 dias como padrão', async () => {
    const chain = mockChain({ data: [], error: null })
    supabase.from.mockReturnValue(chain)

    const result = await buscarHistorico()
    expect(result).toEqual([])
  })
})

// ─── removerRegistro ─────────────────────────────────────────────────────────
describe('removerRegistro', () => {
  it('remove com sucesso e retorna true', async () => {
    const chain = {
      delete: vi.fn().mockReturnThis(),
      eq: vi.fn().mockResolvedValue({ error: null }),
    }
    supabase.from.mockReturnValue(chain)

    const result = await removerRegistro('id-123')
    expect(result).toBe(true)
  })

  it('lança erro quando remoção falha', async () => {
    const chain = {
      delete: vi.fn().mockReturnThis(),
      eq: vi.fn().mockResolvedValue({ error: { message: 'not found' } }),
    }
    supabase.from.mockReturnValue(chain)

    await expect(removerRegistro('id-invalido')).rejects.toThrow('not found')
  })
})

// ─── atualizarMeta ───────────────────────────────────────────────────────────
describe('atualizarMeta', () => {
  it('atualiza a meta e retorna o usuário atualizado', async () => {
    const fakeUser = { id: 'uid', meta_diaria_ml: 3000 }
    const chain = mockChain({ data: fakeUser, error: null })
    supabase.from.mockReturnValue(chain)

    const result = await atualizarMeta(3000)
    expect(result.meta_diaria_ml).toBe(3000)
  })
})

// ─── totalHoje ───────────────────────────────────────────────────────────────
describe('totalHoje', () => {
  it('soma corretamente o total do dia', async () => {
    const fakeData = [
      { id: '1', quantidade_ml: 250 },
      { id: '2', quantidade_ml: 500 },
      { id: '3', quantidade_ml: 300 },
    ]
    const chain = mockChain({ data: fakeData, error: null })
    supabase.from.mockReturnValue(chain)

    const total = await totalHoje()
    expect(total).toBe(1050)
  })

  it('retorna 0 quando não há registros', async () => {
    const chain = mockChain({ data: null, error: null })
    supabase.from.mockReturnValue(chain)

    const total = await totalHoje()
    expect(total).toBe(0)
  })
})
