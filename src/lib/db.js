import { supabase } from './supabase.js'

const USUARIO_PADRAO_ID = '00000000-0000-0000-0000-000000000001'

// ─── REGISTROS DE HIDRATAÇÃO ────────────────────────────────────────────────

/**
 * Adiciona um novo registro de consumo de água
 * @param {number} quantidade_ml - Quantidade em ml
 * @param {object} extras - { tipo, temperatura_celsius, cidade }
 */
export async function adicionarRegistro(quantidade_ml, extras = {}) {
  const { data, error } = await supabase
    .from('registros_hidratacao')
    .insert([
      {
        usuario_id: USUARIO_PADRAO_ID,
        quantidade_ml,
        tipo: extras.tipo || 'agua',
        temperatura_celsius: extras.temperatura_celsius || null,
        cidade: extras.cidade || null,
      },
    ])
    .select()
    .single()

  if (error) throw new Error(`Erro ao salvar registro: ${error.message}`)
  return data
}

/**
 * Busca todos os registros de hoje
 */
export async function buscarRegistrosHoje() {
  const hoje = new Date().toISOString().split('T')[0]

  const { data, error } = await supabase
    .from('registros_hidratacao')
    .select('*')
    .eq('usuario_id', USUARIO_PADRAO_ID)
    .gte('registrado_em', `${hoje}T00:00:00`)
    .lte('registrado_em', `${hoje}T23:59:59`)
    .order('registrado_em', { ascending: false })

  if (error) throw new Error(`Erro ao buscar registros: ${error.message}`)
  return data || []
}

/**
 * Busca histórico dos últimos N dias
 * @param {number} dias - Número de dias para buscar (padrão: 7)
 */
export async function buscarHistorico(dias = 7) {
  const dataInicio = new Date()
  dataInicio.setDate(dataInicio.getDate() - dias)

  const { data, error } = await supabase
    .from('registros_hidratacao')
    .select('*')
    .eq('usuario_id', USUARIO_PADRAO_ID)
    .gte('registrado_em', dataInicio.toISOString())
    .order('registrado_em', { ascending: false })

  if (error) throw new Error(`Erro ao buscar histórico: ${error.message}`)
  return data || []
}

/**
 * Busca consumo diário agregado (via view do banco)
 * @param {number} dias
 */
export async function buscarConsumoDiario(dias = 7) {
  const dataInicio = new Date()
  dataInicio.setDate(dataInicio.getDate() - dias)

  const { data, error } = await supabase
    .from('consumo_diario')
    .select('*')
    .eq('usuario_id', USUARIO_PADRAO_ID)
    .gte('data', dataInicio.toISOString().split('T')[0])
    .order('data', { ascending: true })

  if (error) throw new Error(`Erro ao buscar consumo diário: ${error.message}`)
  return data || []
}

/**
 * Remove um registro pelo ID
 * @param {string} id - UUID do registro
 */
export async function removerRegistro(id) {
  const { error } = await supabase
    .from('registros_hidratacao')
    .delete()
    .eq('id', id)

  if (error) throw new Error(`Erro ao remover registro: ${error.message}`)
  return true
}

// ─── USUÁRIO / META ──────────────────────────────────────────────────────────

/**
 * Busca o perfil do usuário padrão
 */
export async function buscarPerfil() {
  const { data, error } = await supabase
    .from('usuarios')
    .select('*')
    .eq('id', USUARIO_PADRAO_ID)
    .single()

  if (error) throw new Error(`Erro ao buscar perfil: ${error.message}`)
  return data
}

/**
 * Atualiza a meta diária do usuário
 * @param {number} meta_diaria_ml
 */
export async function atualizarMeta(meta_diaria_ml) {
  const { data, error } = await supabase
    .from('usuarios')
    .update({ meta_diaria_ml })
    .eq('id', USUARIO_PADRAO_ID)
    .select()
    .single()

  if (error) throw new Error(`Erro ao atualizar meta: ${error.message}`)
  return data
}

/**
 * Calcula o total consumido hoje em ml
 */
export async function totalHoje() {
  const registros = await buscarRegistrosHoje()
  return registros.reduce((acc, r) => acc + r.quantidade_ml, 0)
}
