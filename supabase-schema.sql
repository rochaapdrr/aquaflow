-- ============================================================
-- AquaFlow — Schema do Banco de Dados (Supabase/PostgreSQL)
-- Execute este script no SQL Editor do seu projeto Supabase
-- ============================================================

-- Tabela de usuários (perfil de hidratação)
CREATE TABLE IF NOT EXISTS usuarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  peso_kg NUMERIC(5,2),
  meta_diaria_ml INTEGER NOT NULL DEFAULT 2000,
  criado_em TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela principal de registros de hidratação
CREATE TABLE IF NOT EXISTS registros_hidratacao (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
  quantidade_ml INTEGER NOT NULL CHECK (quantidade_ml > 0),
  tipo TEXT DEFAULT 'agua' CHECK (tipo IN ('agua', 'suco', 'cha', 'outro')),
  registrado_em TIMESTAMPTZ DEFAULT NOW(),
  temperatura_celsius NUMERIC(4,1),
  cidade TEXT
);

-- Índice para buscas por data/usuário
CREATE INDEX IF NOT EXISTS idx_registros_usuario_data
  ON registros_hidratacao (usuario_id, registrado_em DESC);

-- View para consumo diário por usuário
CREATE OR REPLACE VIEW consumo_diario AS
SELECT
  usuario_id,
  DATE(registrado_em AT TIME ZONE 'America/Sao_Paulo') AS data,
  SUM(quantidade_ml) AS total_ml,
  COUNT(*) AS numero_registros
FROM registros_hidratacao
GROUP BY usuario_id, DATE(registrado_em AT TIME ZONE 'America/Sao_Paulo');

-- RLS (Row Level Security) — permite leitura/escrita pública para o projeto acadêmico
-- Em produção real, use autenticação do Supabase Auth
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE registros_hidratacao ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Acesso publico usuarios" ON usuarios FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Acesso publico registros" ON registros_hidratacao FOR ALL USING (true) WITH CHECK (true);

-- Dados de exemplo para teste
INSERT INTO usuarios (id, nome, peso_kg, meta_diaria_ml) VALUES
  ('00000000-0000-0000-0000-000000000001', 'Usuário Padrão', 70.0, 2000)
ON CONFLICT DO NOTHING;
