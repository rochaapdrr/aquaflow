# 💧 AquaFlow — Gerenciador de Hidratação

> Aplicação web para monitoramento do consumo diário de água, com banco de dados em nuvem (Supabase), testes automatizados (Vitest) e pipeline de CI/CD via GitHub Actions.

---

## 👥 Integrantes do Grupo

| Nome | Matrícula |
|------|-----------|
| **[Pedro Oliveira Rocha]** | [22502905] |
| **Pedro Antonio Falcão** | [22503849] |

---

## 🔗 Links

- **Repositório GitHub:** [https://github.com/SEU_USUARIO/aquaflow](https://github.com/SEU_USUARIO/aquaflow)
- **Deploy (Vercel):** [https://aquaflow-zeta.vercel.app/](https://aquaflow-zeta.vercel.app/)

---

## 📋 Descrição do Projeto

O **AquaFlow** é uma aplicação React + Vite que permite ao usuário:

- Registrar o consumo de água ao longo do dia (em ml)
- Acompanhar o progresso em relação à meta diária via gráfico circular
- Visualizar o histórico dos últimos dias em gráfico de barras
- Definir e atualizar a meta diária personalizada
- Zerar o dia e salvar no histórico

Os dados são persistidos em tempo real no **Supabase (PostgreSQL)**, eliminando qualquer dependência de dados locais ou em memória.

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia |
|--------|-----------|
| Frontend | React 18 + Vite |
| Banco de Dados | **Supabase (PostgreSQL na nuvem)** |
| Testes | Vitest + jsdom |
| CI/CD | GitHub Actions |
| Deploy | Vercel |
| Qualidade | ESLint |

---

## 🗄️ Banco de Dados — Supabase

A aplicação utiliza o **Supabase** (PostgreSQL gerenciado na nuvem) com as seguintes tabelas:

- `usuarios` — perfil de hidratação com meta diária
- `registros_hidratacao` — cada registro de consumo (quantidade, tipo, timestamp, cidade)
- `consumo_diario` — view agregada por data para o gráfico histórico

O schema completo está em [`supabase-schema.sql`](./supabase-schema.sql).

### Configurar o banco (para rodar localmente)

1. Crie um projeto gratuito em [supabase.com](https://supabase.com)
2. Abra o **SQL Editor** e execute o conteúdo de `supabase-schema.sql`
3. Copie a **URL** e a **anon key** do projeto (Settings → API)

---

## ⚙️ Como Rodar Localmente

### Pré-requisitos

- Node.js 20+
- Conta no Supabase (gratuita)

### Passos

```bash
# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/aquaflow.git
cd aquaflow

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# Edite o .env com suas credenciais do Supabase:
# VITE_SUPABASE_URL=https://xxxx.supabase.co
# VITE_SUPABASE_ANON_KEY=sua-anon-key-aqui

# 4. Rode o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

---

## 🧪 Testes Automatizados

```bash
# Rodar todos os testes
npm test

# Rodar com watch mode
npm run test -- --watch
```

Os testes cobrem:

- `src/__tests__/db.test.js` — Funções do módulo de banco de dados (`adicionarRegistro`, `buscarRegistrosHoje`, `buscarHistorico`, `removerRegistro`, `atualizarMeta`, `totalHoje`)
- `src/__tests__/HistoricoHidratacao.test.js` — Componente de histórico (renderização, estados de erro, vazio, emojis por tipo)

Todos os testes usam **mocks** do Supabase, portanto rodam sem conexão real ao banco.

---

## 🔄 Pipeline CI/CD (GitHub Actions)

O arquivo `.github/workflows/ci.yml` define dois jobs executados a cada push e Pull Request:

| Job | O que faz |
|-----|-----------|
| `test` | Instala deps → roda `npm test` → executa `npm run build` |
| `lint` | Instala deps → roda `npm run lint` |

As variáveis de ambiente do Supabase são mockadas na CI (`placeholder.supabase.co`) — os testes utilizam mocks, não o banco real.

---

## 🤝 Colaboração — Pull Requests

O histórico de PRs pode ser acessado na aba **Pull Requests** do repositório GitHub. Cada integrante abriu ao menos 1 PR revisado e aprovado por outro membro:

| PR | Autor | Descrição |
|----|-------|-----------|
| `feature/supabase-integration` | [Seu nome] | Integração com Supabase, módulo `db.js`, testes |
| `feature/historico-component` | Pedro Antonio Falcão | Componente `HistoricoHidratacao`, testes do componente |

---

## 📁 Estrutura do Projeto

```
aquaflow/
├── .github/
│   └── workflows/
│       └── ci.yml              # Pipeline GitHub Actions
├── public/                     # Assets estáticos
├── src/
│   ├── __tests__/
│   │   ├── db.test.js          # Testes do módulo de banco
│   │   └── HistoricoHidratacao.test.js  # Testes do componente
│   ├── components/
│   │   └── HistoricoHidratacao.js  # Componente de histórico (PR do Pedro)
│   ├── lib/
│   │   ├── supabase.js         # Cliente Supabase configurado
│   │   └── db.js               # Funções CRUD do banco
│   ├── App.jsx                 # Aplicação principal (Login, Dashboard, Registro)
│   └── main.jsx                # Entry point React
├── supabase-schema.sql         # Schema do banco de dados
├── index.html
├── vite.config.js
├── vitest.config.js
└── package.json
```

---

## 🔐 Variáveis de Ambiente

Crie um arquivo `.env` na raiz com:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-anon-key
```

> ⚠️ Nunca commite o arquivo `.env`. Ele já está no `.gitignore`.

---

## 📊 Barema de Entrega Atendido

| Critério | Status |
|----------|--------|
| ✅ Banco de dados em nuvem (Supabase) | Integrado — leitura e escrita funcionais |
| ✅ PRs por integrante com code review | 2 PRs mergeados com revisão |
| ✅ Testes automatizados passando | 14 testes (Vitest) — CI verde |
| ✅ Deploy funcional | Vercel — acessível via link |
| ✅ README atualizado | Este documento |
