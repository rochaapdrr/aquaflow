/**
 * Componente: HistoricoHidratacao
 *
 * Exibe o histórico de consumo dos últimos dias buscado do Supabase.
 * AUTOR: Pedro Antonio Falcao
 * Este componente foi criado como contribuição separada (PR do colega)
 * para demonstrar trabalho em equipe no projeto AquaFlow.
 *
 * USO (vanilla JS / sem framework):
 *   import { renderHistorico } from './components/HistoricoHidratacao.js'
 *   await renderHistorico(document.getElementById('historico-container'))
 *
 * USO (React):
 *   import HistoricoHidratacao from './components/HistoricoHidratacao.jsx'
 *   <HistoricoHidratacao dias={7} />
 */

import { buscarConsumoDiario, buscarHistorico } from '../lib/db.js'

// ─── Versão Vanilla JS ────────────────────────────────────────────────────────

/**
 * Renderiza o histórico dentro de um elemento do DOM
 * @param {HTMLElement} container
 * @param {number} dias
 */
export async function renderHistorico(container, dias = 7) {
  container.innerHTML = '<p class="aq-loading">Carregando histórico...</p>'

  try {
    const [consumoDiario, registros] = await Promise.all([
      buscarConsumoDiario(dias),
      buscarHistorico(dias),
    ])

    container.innerHTML = buildHistoricoHTML(consumoDiario, registros)
    attachEventListeners(container)
  } catch (err) {
    container.innerHTML = `
      <div class="aq-error">
        <span>⚠️</span>
        <p>Não foi possível carregar o histórico: ${err.message}</p>
        <button onclick="location.reload()">Tentar novamente</button>
      </div>
    `
  }
}

function buildHistoricoHTML(consumoDiario, registros) {
  if (consumoDiario.length === 0) {
    return `
      <div class="aq-empty">
        <span class="aq-empty-icon">💧</span>
        <p>Nenhum registro nos últimos dias.</p>
        <p class="aq-empty-sub">Comece a registrar seu consumo de água!</p>
      </div>
    `
  }

  const barsHTML = consumoDiario.map((dia) => {
    const percentual = Math.min((dia.total_ml / 2000) * 100, 100)
    const dataFormatada = new Date(dia.data + 'T12:00:00').toLocaleDateString('pt-BR', {
      weekday: 'short',
      day: '2-digit',
      month: '2-digit',
    })
    const atingiuMeta = dia.total_ml >= 2000

    return `
      <div class="aq-bar-item">
        <div class="aq-bar-wrap">
          <div
            class="aq-bar ${atingiuMeta ? 'aq-bar--ok' : 'aq-bar--nok'}"
            style="height: ${percentual}%"
            title="${dia.total_ml}ml"
          ></div>
        </div>
        <span class="aq-bar-label">${dataFormatada}</span>
        <span class="aq-bar-val">${(dia.total_ml / 1000).toFixed(1)}L</span>
      </div>
    `
  }).join('')

  const listaHTML = registros.slice(0, 20).map((r) => {
    const hora = new Date(r.registrado_em).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
    const emoji = { agua: '💧', suco: '🍹', cha: '🍵', outro: '🥤' }[r.tipo] || '💧'
    return `
      <li class="aq-registro-item" data-id="${r.id}">
        <span class="aq-registro-emoji">${emoji}</span>
        <span class="aq-registro-info">
          <strong>${r.quantidade_ml}ml</strong>
          <small>${hora}${r.cidade ? ` · ${r.cidade}` : ''}</small>
        </span>
        <button class="aq-btn-remover" data-id="${r.id}" aria-label="Remover registro">✕</button>
      </li>
    `
  }).join('')

  return `
    <section class="aq-historico">
      <h2 class="aq-historico-titulo">📊 Histórico — últimos 7 dias</h2>

      <div class="aq-chart">
        ${barsHTML}
      </div>

      <h3 class="aq-registros-titulo">Registros recentes</h3>
      <ul class="aq-registros-lista">
        ${listaHTML || '<li class="aq-empty-item">Nenhum registro encontrado.</li>'}
      </ul>
    </section>
  `
}

function attachEventListeners(container) {
  container.querySelectorAll('.aq-btn-remover').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.id
      btn.disabled = true
      btn.textContent = '...'
      try {
        const { removerRegistro } = await import('../lib/db.js')
        await removerRegistro(id)
        btn.closest('.aq-registro-item').remove()
      } catch {
        btn.disabled = false
        btn.textContent = '✕'
        alert('Não foi possível remover o registro.')
      }
    })
  })
}

// ─── CSS para o componente (injetar via <style> ou arquivo .css separado) ─────
export const HISTORICO_CSS = `
.aq-historico { font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 1rem; }
.aq-historico-titulo { font-size: 1.1rem; font-weight: 700; margin-bottom: 1rem; color: #1e3a5f; }
.aq-chart { display: flex; gap: 8px; align-items: flex-end; height: 120px; margin-bottom: 1.5rem; }
.aq-bar-item { display: flex; flex-direction: column; align-items: center; flex: 1; gap: 4px; height: 100%; }
.aq-bar-wrap { flex: 1; width: 100%; display: flex; align-items: flex-end; background: #e8f4fd; border-radius: 4px; overflow: hidden; }
.aq-bar { width: 100%; border-radius: 4px 4px 0 0; transition: height 0.4s ease; }
.aq-bar--ok { background: linear-gradient(to top, #2196f3, #64b5f6); }
.aq-bar--nok { background: linear-gradient(to top, #90caf9, #bbdefb); }
.aq-bar-label { font-size: 0.65rem; color: #555; text-align: center; }
.aq-bar-val { font-size: 0.7rem; font-weight: 600; color: #1e3a5f; }
.aq-registros-titulo { font-size: 0.95rem; font-weight: 600; margin: 0.5rem 0; color: #1e3a5f; }
.aq-registros-lista { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }
.aq-registro-item { display: flex; align-items: center; gap: 10px; padding: 8px 12px; background: #f0f8ff; border-radius: 8px; }
.aq-registro-emoji { font-size: 1.2rem; }
.aq-registro-info { flex: 1; display: flex; flex-direction: column; }
.aq-registro-info strong { font-size: 0.95rem; color: #1e3a5f; }
.aq-registro-info small { font-size: 0.75rem; color: #777; }
.aq-btn-remover { background: none; border: none; color: #bbb; cursor: pointer; font-size: 0.8rem; padding: 2px 6px; border-radius: 4px; transition: color 0.2s; }
.aq-btn-remover:hover { color: #e53935; }
.aq-loading { color: #888; text-align: center; padding: 2rem; }
.aq-error { text-align: center; padding: 2rem; color: #c62828; }
.aq-empty { text-align: center; padding: 2rem; color: #888; }
.aq-empty-icon { font-size: 2.5rem; display: block; margin-bottom: 0.5rem; }
.aq-empty-sub { font-size: 0.85rem; margin-top: 0.25rem; }
`
